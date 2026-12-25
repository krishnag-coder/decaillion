import { cookies } from "next/headers";
import type { Player } from "@/generated/prisma/client";
import { BADGES, type BadgeContext } from "@/lib/badges";
import { CLUSTER_IDS, type Cluster } from "@/lib/clusters";
import { PLAYER_COOKIE } from "@/lib/cookie";
import { previousDate, utcDate } from "@/lib/daily";
import type { Profile } from "@/lib/dto";
import { db, type Tx } from "./db";
import { GameError } from "./http";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The cookie id is a secret: never return it to clients or show it to other players. */
export async function currentPlayer(): Promise<Player> {
  const id = (await cookies()).get(PLAYER_COOKIE)?.value;
  if (!id || !UUID.test(id)) throw new GameError(401, "Turn on cookies and reload to play.");
  return db.player.upsert({ where: { id }, update: {}, create: { id } });
}

export function displayName(player: Pick<Player, "id" | "name">): string {
  return player.name || `Diver ${parseInt(player.id.slice(0, 4), 16) % 9000 + 1000}`;
}

/** A streak only shows while it can still be extended. */
export function liveStreak(player: Pick<Player, "dailyStreak" | "lastDailyDate">, today = utcDate()): number {
  return player.lastDailyDate === today || player.lastDailyDate === previousDate(today) ? player.dailyStreak : 0;
}

export async function masteryOf(playerId: string): Promise<Profile["mastery"]> {
  const groups = await db.round.groupBy({
    by: ["cluster"],
    where: { status: { in: ["hit", "miss"] }, session: { playerId, mode: { in: ["daily", "gauntlet", "study"] } } },
    _avg: { points: true },
    _count: { _all: true },
  });
  return CLUSTER_IDS.map((cluster: Cluster) => {
    const group = groups.find((g) => g.cluster === cluster);
    return { cluster, average: Math.round(group?._avg.points ?? 0), rounds: group?._count._all ?? 0 };
  });
}

export async function profileOf(player: Player): Promise<Profile> {
  const date = utcDate();
  const [badges, gamesPlayed, mastery, daily] = await Promise.all([
    db.playerBadge.findMany({ where: { playerId: player.id }, orderBy: { unlockedAt: "asc" } }),
    db.gameSession.count({ where: { playerId: player.id, status: "complete" } }),
    masteryOf(player.id),
    db.gameSession.findUnique({ where: { dailyKey: `${player.id}:${date}` } }),
  ]);
  return {
    name: displayName(player),
    xp: player.xp,
    dailyStreak: liveStreak(player, date),
    bestStreak: player.bestStreak,
    gamesPlayed,
    badges: badges.map((badge) => badge.badgeId),
    mastery,
    daily: {
      date,
      status: !daily ? "new" : daily.status === "complete" ? "complete" : "active",
      sessionId: daily?.id ?? null,
      score: daily?.score ?? 0,
    },
  };
}

/** Unlock everything newly earned and return the new badge ids. */
export async function grantBadges(tx: Tx, playerId: string, earned: string[]): Promise<string[]> {
  const owned = new Set((await tx.playerBadge.findMany({ where: { playerId } })).map((badge) => badge.badgeId));
  const fresh = earned.filter((id) => !owned.has(id));
  if (fresh.length) await tx.playerBadge.createMany({ data: fresh.map((badgeId) => ({ playerId, badgeId })) });
  return fresh;
}

export const badgesEarnedBy = (context: BadgeContext): string[] =>
  BADGES.filter((badge) => badge.earned?.(context)).map((badge) => badge.id);
