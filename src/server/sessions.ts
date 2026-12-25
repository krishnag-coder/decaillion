import { BLITZ_PROMPTS, DECA_PROMPTS, getPrompt } from "@/data/decaPrompts";
import { getConcept, REVERSE_CONCEPTS } from "@/data/reverseConcepts";
import type { GameSession, Player, Round } from "@/generated/prisma/client";
import type { Cluster } from "@/lib/clusters";
import { dailyPromptIds, shuffle, utcDate } from "@/lib/daily";
import type { BlitzEntry, Mode, RoundLog, RoundView, SessionView, Track } from "@/lib/dto";
import {
  BLITZ_SECONDS, DAILY_ROUNDS, GRACE_MS, MAX_ATTEMPTS, REVERSE_ROUNDS, REVERSE_SECONDS, ROUND_SECONDS, type TierId,
} from "@/lib/scoring";
import { db } from "./db";
import { GameError } from "./http";

export interface NewGame {
  mode: Mode;
  cluster?: Cluster | undefined;
  track?: Track | undefined;
  timed?: boolean | undefined;
  promptId?: string | undefined;
}

export type SessionWithRounds = GameSession & { rounds: Round[] };

const byIndex = { rounds: { orderBy: { index: "asc" } } } as const;

/** What a round is about: a prompt, or an answer to write a clue for. */
export function subjectOf(session: Pick<GameSession, "mode">, subjectId: string) {
  if (session.mode === "reverse") {
    const concept = getConcept(subjectId);
    return { text: concept.answer, cluster: concept.cluster, definition: concept.definition };
  }
  const prompt = getPrompt(subjectId);
  return { text: prompt.text, cluster: prompt.cluster, definition: undefined };
}

const secondsFor = (mode: string): number =>
  mode === "blitz" ? BLITZ_SECONDS : mode === "reverse" ? REVERSE_SECONDS : ROUND_SECONDS;

/** Shuffle, then put subjects this player saw recently at the back. */
async function freshFirst<T extends { id: string }>(playerId: string, pool: T[], mode: string): Promise<T[]> {
  const recent = await db.round.findMany({
    where: { session: { playerId, mode } },
    orderBy: { session: { createdAt: "desc" } },
    take: Math.floor(pool.length * 0.6),
    select: { subjectId: true },
  });
  const seen = new Set(recent.map((round) => round.subjectId));
  const mixed = shuffle(pool, Math.random);
  return [...mixed.filter((item) => !seen.has(item.id)), ...mixed.filter((item) => seen.has(item.id))];
}

function gauntletPool(cluster: Cluster, track: Track) {
  const pack = DECA_PROMPTS.filter((prompt) => prompt.cluster === cluster);
  return track === "hs" ? { must: [], fill: pack.filter((p) => p.level === "core") } : {
    must: pack.filter((p) => p.level === "advanced"),
    fill: pack.filter((p) => p.level === "core"),
  };
}

async function pickSubjects(playerId: string, game: NewGame, date: string): Promise<string[]> {
  switch (game.mode) {
    case "daily":
      return dailyPromptIds(date, DECA_PROMPTS);
    case "blitz": {
      if (game.promptId) {
        if (!BLITZ_PROMPTS.some((prompt) => prompt.id === game.promptId)) throw new GameError(400, "That is not a Rapid-Fire prompt.");
        return [game.promptId];
      }
      return (await freshFirst(playerId, BLITZ_PROMPTS, "blitz")).slice(0, 1).map((prompt) => prompt.id);
    }
    case "reverse":
      return (await freshFirst(playerId, REVERSE_CONCEPTS, "reverse")).slice(0, REVERSE_ROUNDS).map((concept) => concept.id);
    case "gauntlet": {
      if (!game.cluster) throw new GameError(400, "Choose a cluster first.");
      const { must, fill } = gauntletPool(game.cluster, game.track ?? "hs");
      const rest = await freshFirst(playerId, fill, "gauntlet");
      return shuffle([...must, ...rest].slice(0, DAILY_ROUNDS), Math.random).map((prompt) => prompt.id);
    }
    case "study":
      return [await nextStudyPrompt(playerId, game.cluster)];
  }
}

export async function nextStudyPrompt(playerId: string, cluster: Cluster | null | undefined): Promise<string> {
  const pool = cluster ? DECA_PROMPTS.filter((prompt) => prompt.cluster === cluster) : DECA_PROMPTS;
  return (await freshFirst(playerId, pool, "study"))[0]!.id;
}

export async function createSession(player: Player, game: NewGame): Promise<SessionWithRounds> {
  const date = utcDate();
  const dailyKey = game.mode === "daily" ? `${player.id}:${date}` : null;
  if (dailyKey) {
    const existing = await db.gameSession.findUnique({ where: { dailyKey }, include: byIndex });
    if (existing) return existing;
  }
  const subjects = await pickSubjects(player.id, game, date);
  try {
    return await db.gameSession.create({
      data: {
        playerId: player.id,
        mode: game.mode,
        cluster: game.cluster ?? null,
        track: game.mode === "gauntlet" ? (game.track ?? "hs") : null,
        timed: game.mode === "study" ? (game.timed ?? true) : true,
        dailyDate: dailyKey ? date : null,
        dailyKey,
        rounds: {
          create: subjects.map((subjectId, index) => ({
            index,
            subjectId,
            cluster: subjectOf({ mode: game.mode }, subjectId).cluster,
          })),
        },
      },
      include: byIndex,
    });
  } catch (error) {
    // Two tabs opened today's dive at once: the unique dailyKey lets one win.
    const winner = dailyKey && (await db.gameSession.findUnique({ where: { dailyKey }, include: byIndex }));
    if (winner) return winner;
    throw error;
  }
}

export async function loadSession(playerId: string, id: string): Promise<SessionWithRounds> {
  const session = await db.gameSession.findFirst({ where: { id, playerId }, include: byIndex });
  if (!session) throw new GameError(404, "That game was not found.");
  return session;
}

export const isClosed = (round: Pick<Round, "status">): boolean => round.status === "hit" || round.status === "miss";
export const isExpired = (round: Pick<Round, "deadline">, now: number): boolean =>
  round.deadline !== null && now > round.deadline.getTime() + GRACE_MS;

export function logOf(session: SessionWithRounds, round: Round): RoundLog {
  // Unopened prompts stay hidden so nobody can read ahead.
  const revealed = round.status !== "pending";
  return {
    index: round.index,
    cluster: round.cluster as Cluster,
    prompt: revealed ? subjectOf(session, round.subjectId).text : "",
    status: round.status as RoundLog["status"],
    tier: (round.tier ?? "MISS") as TierId,
    answer: round.answerText,
    definition: round.definition,
    share: round.share,
    points: round.points,
    bonus: round.bonus,
  };
}

export function sessionView(session: SessionWithRounds): SessionView {
  const open = session.rounds.findIndex((round) => !isClosed(round));
  return {
    id: session.id,
    mode: session.mode as Mode,
    cluster: session.cluster as Cluster | null,
    track: session.track as Track | null,
    timed: session.timed,
    dailyDate: session.dailyDate,
    status: session.status as SessionView["status"],
    totalRounds: session.mode === "study" ? null : session.rounds.length,
    roundIndex: open === -1 ? session.rounds.length : open,
    score: session.score,
    combo: session.combo,
    log: session.rounds.map((round) => logOf(session, round)),
  };
}

/** Start the clock on the next open round, or rejoin it if it is already running. */
export async function startRound(playerId: string, sessionId: string): Promise<RoundView> {
  const session = await loadSession(playerId, sessionId);
  if (session.status !== "active") throw new GameError(409, "This game is finished.");
  let round = session.rounds.find((r) => !isClosed(r));
  if (!round && session.mode === "study") {
    const subjectId = await nextStudyPrompt(playerId, session.cluster as Cluster | null);
    round = await db.round.create({
      data: { sessionId, index: session.rounds.length, subjectId, cluster: getPrompt(subjectId).cluster },
    });
  }
  if (!round) throw new GameError(409, "Every round is already played.");

  const seconds = secondsFor(session.mode);
  if (round.status === "pending") {
    const startedAt = new Date();
    await db.round.updateMany({
      where: { id: round.id, status: "pending" },
      data: {
        status: "active",
        startedAt,
        deadline: session.timed ? new Date(startedAt.getTime() + seconds * 1000) : null,
      },
    });
    round = await db.round.findUniqueOrThrow({ where: { id: round.id } });
  }
  const subject = subjectOf(session, round.subjectId);
  return {
    index: round.index,
    cluster: subject.cluster,
    text: subject.text,
    ...(subject.definition ? { definition: subject.definition } : {}),
    seconds,
    deadline: round.deadline?.getTime() ?? null,
    now: Date.now(),
    attemptsLeft: MAX_ATTEMPTS - round.attempts,
  };
}

export async function entriesOf(session: SessionWithRounds): Promise<BlitzEntry[]> {
  const roundId = session.rounds[0]?.id;
  if (session.mode !== "blitz" || !roundId) return [];
  const rows = await db.entry.findMany({ where: { roundId }, orderBy: { id: "asc" } });
  return rows.map(({ text, family, tier, multiplier, points }) => ({ text, family, tier: tier as TierId, multiplier, points }));
}
