import type { Cluster } from "@/data/types";

/** YYYY-MM-DD in UTC. */
export const utcDate = (at: Date = new Date()): string => at.toISOString().slice(0, 10);

export const dayNumber = (date: string): number => Math.floor(Date.parse(`${date}T00:00:00Z`) / 86_400_000);

/** Puzzle number shown to players. Day 1 is 2026-12-24. */
export const dailyNumber = (date: string): number => dayNumber(date) - dayNumber("2026-12-23");

export function previousDate(date: string): string {
  return utcDate(new Date(Date.parse(`${date}T00:00:00Z`) - 86_400_000));
}

/** Deterministic PRNG (mulberry32) seeded from a string (FNV-1a). */
export function seededRandom(seed: string): () => number {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/**
 * One prompt per cluster, in a date-seeded order. Each cluster walks a seeded
 * permutation of its prompts, so nothing repeats until that cluster is used up.
 */
export function dailyPromptIds(date: string, prompts: { id: string; cluster: Cluster }[]): string[] {
  const day = dayNumber(date);
  const byCluster = new Map<Cluster, string[]>();
  for (const { id, cluster } of prompts) byCluster.set(cluster, [...(byCluster.get(cluster) ?? []), id]);

  const picks = [...byCluster.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([cluster, ids]) => {
      const cycle = Math.floor(day / ids.length);
      const order = shuffle([...ids].sort(), seededRandom(`${cluster}:${cycle}`));
      return order[day % ids.length]!;
    });
  return shuffle(picks, seededRandom(`order:${date}`));
}
