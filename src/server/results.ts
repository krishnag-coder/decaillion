import type { Player } from "@/generated/prisma/client";
import { CLUSTER_IDS, type Cluster } from "@/lib/clusters";
import { previousDate } from "@/lib/daily";
import type { LeaderboardRow, Mode, Review, Scorecard } from "@/lib/dto";
import { percentileFor, xpFor, type TierId } from "@/lib/scoring";
import { db } from "./db";
import { GameError } from "./http";
import { badgesEarnedBy, displayName, grantBadges } from "./player";
import { countPlay, rankedAnswers } from "./rarity";
import { entriesOf, isClosed, loadSession, logOf, subjectOf, type SessionWithRounds } from "./sessions";

/** Close the game, award XP, streak and badges once, and return the scorecard. Safe to call again. */
export async function finishSession(player: Player, sessionId: string): Promise<Scorecard> {
  const session = await loadSession(player.id, sessionId);
  if (session.status === "active") await complete(session);
  return scorecardOf(await loadSession(player.id, sessionId));
}

async function complete(session: SessionWithRounds): Promise<void> {
  const open = session.rounds.filter((round) => !isClosed(round));
  if (open.length > 0 && session.mode !== "blitz" && session.mode !== "study") {
    throw new GameError(409, "Finish every round first.");
  }
  if (session.mode === "blitz" && session.rounds[0]?.status === "pending") throw new GameError(409, "The round has not started.");
  const entries = await entriesOf(session);

  await db.$transaction(async (tx) => {
    const { count } = await tx.gameSession.updateMany({
      where: { id: session.id, status: "active" },
      data: { status: "complete", completedAt: new Date() },
    });
    if (count === 0) return;

    const blitzRound = session.mode === "blitz" ? session.rounds[0] : undefined;
    if (blitzRound) {
      await tx.round.update({ where: { id: blitzRound.id }, data: { status: entries.length ? "hit" : "miss", closedAt: new Date() } });
      await countPlay(tx, blitzRound.subjectId);
    } else if (open.length > 0) {
      // Leaving study mode mid-question does not count as a miss.
      await tx.round.deleteMany({ where: { sessionId: session.id, status: { in: ["pending", "active"] } } });
    }

    const player = await tx.player.findUniqueOrThrow({ where: { id: session.playerId } });
    const { score } = await tx.gameSession.findUniqueOrThrow({ where: { id: session.id } });
    const streak = nextStreak(player, session.dailyDate);
    const answered = blitzRound ? entries.length : session.rounds.filter(isClosed).length;
    const xpEarned = answered === 0 ? 0 : xpFor({ mode: session.mode, score, streak });

    const [totalGames, cleared] = await Promise.all([
      tx.gameSession.count({ where: { playerId: player.id, status: "complete" } }),
      tx.gameSession.findMany({
        where: { playerId: player.id, status: "complete", mode: "gauntlet" }, distinct: ["cluster"], select: { cluster: true },
      }),
    ]);
    const newBadges = answered === 0 ? [] : await grantBadges(tx, player.id, badgesEarnedBy({
      mode: session.mode,
      score,
      tiers: blitzRound ? entries.map((entry) => entry.tier) : session.rounds.filter(isClosed).map((r) => (r.tier ?? "MISS") as TierId),
      bestCombo: session.bestCombo,
      families: new Set(entries.map((entry) => entry.family)).size,
      answers: entries.length,
      clusters: [...new Set(session.rounds.map((round) => round.cluster))],
      cluster: session.cluster,
      dailyStreak: streak,
      totalGames,
      clustersCleared: cleared.length,
    }));

    await tx.player.update({
      where: { id: player.id },
      data: {
        xp: { increment: xpEarned },
        ...(session.dailyDate
          ? { dailyStreak: streak, bestStreak: Math.max(player.bestStreak, streak), lastDailyDate: laterDate(player.lastDailyDate, session.dailyDate) }
          : {}),
      },
    });
    await tx.gameSession.update({
      where: { id: session.id },
      data: { xpEarned, newBadges: JSON.stringify(newBadges) },
    });
  });
}

const laterDate = (a: string | null, b: string): string => (a && a > b ? a : b);

function nextStreak(player: Pick<Player, "dailyStreak" | "lastDailyDate">, date: string | null): number {
  if (!date || (player.lastDailyDate && player.lastDailyDate >= date)) return player.dailyStreak;
  return player.lastDailyDate === previousDate(date) ? player.dailyStreak + 1 : 1;
}

async function scorecardOf(session: SessionWithRounds): Promise<Scorecard> {
  // Compare like with like: the same daily, or the same mode.
  const field = {
    mode: session.mode,
    status: "complete",
    id: { not: session.id },
    ...(session.dailyDate ? { dailyDate: session.dailyDate } : {}),
  };
  const [total, below, entries, player] = await Promise.all([
    db.gameSession.count({ where: field }),
    db.gameSession.count({ where: { ...field, score: { lt: session.score } } }),
    entriesOf(session),
    db.player.findUniqueOrThrow({ where: { id: session.playerId } }),
  ]);
  const closed = session.rounds.filter(isClosed);
  const mastery = CLUSTER_IDS.flatMap((cluster: Cluster) => {
    const rounds = closed.filter((round) => round.cluster === cluster);
    if (rounds.length === 0 || session.mode === "blitz") return [];
    return [{ cluster, rounds: rounds.length, average: Math.round(rounds.reduce((sum, r) => sum + r.points, 0) / rounds.length) }];
  });
  return {
    id: session.id,
    mode: session.mode as Mode,
    cluster: session.cluster as Cluster | null,
    dailyDate: session.dailyDate,
    score: session.score,
    bestCombo: session.bestCombo,
    percentile: { value: percentileFor(session.mode, session.score, below, total), realScores: total },
    xp: { earned: session.xpEarned, before: Math.max(0, player.xp - session.xpEarned), after: player.xp },
    dailyStreak: player.dailyStreak,
    newBadges: JSON.parse(session.newBadges) as string[],
    rounds: closed.map((round) => logOf(session, round)),
    entries,
    mastery,
  };
}

/** Study Review: the five most common answers against the five rarest, with definitions. */
export async function reviewRound(playerId: string, sessionId: string, index: number): Promise<Review> {
  const session = await loadSession(playerId, sessionId);
  const round = session.rounds[index];
  if (!round || !isClosed(round)) throw new GameError(409, "Answer this round before reviewing it.");
  if (session.mode === "reverse") throw new GameError(400, "Un-DECAillion rounds have no answer list.");
  const ranked = await rankedAnswers(round.subjectId);
  return {
    prompt: subjectOf(session, round.subjectId).text,
    yourAnswer: round.answerText,
    common: ranked.slice(0, 5),
    rare: ranked.slice(-5).reverse(),
  };
}

export async function leaderboard(playerId: string, date: string): Promise<LeaderboardRow[]> {
  const sessions = await db.gameSession.findMany({
    where: { dailyDate: date, status: "complete" },
    orderBy: [{ score: "desc" }, { completedAt: "asc" }],
    take: 25,
    include: { player: { select: { id: true, name: true } } },
  });
  return sessions.map((session) => ({
    rank: sessions.findIndex((other) => other.score === session.score) + 1,
    name: displayName(session.player),
    score: session.score,
    isYou: session.playerId === playerId,
  }));
}
