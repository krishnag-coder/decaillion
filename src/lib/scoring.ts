/** Every scoring number in the game. Pure and safe on both client and server. */

export const TIER_IDS = ["MISS", "COMMON", "ASSOCIATE", "REGIONAL", "STATE", "ICDC", "DECAILLION"] as const;
export type TierId = (typeof TIER_IDS)[number];

export interface Tier {
  id: TierId;
  label: string;
  points: number;
  /** Lowest live share that still counts as this tier. */
  minShare: number;
  emoji: string;
  color: string;
}

export const TIERS: Record<TierId, Tier> = {
  MISS: { id: "MISS", label: "Miss", points: 0, minShare: 1, emoji: "⬛", color: "#64748B" },
  COMMON: { id: "COMMON", label: "Textbook", points: 10, minShare: 0.15, emoji: "⬜", color: "#CBD5E1" },
  ASSOCIATE: { id: "ASSOCIATE", label: "Associate", points: 20, minShare: 0.08, emoji: "🟦", color: "#5B9BE6" },
  REGIONAL: { id: "REGIONAL", label: "Regional Finalist", points: 40, minShare: 0.04, emoji: "🟩", color: "#34D399" },
  STATE: { id: "STATE", label: "State Champion", points: 65, minShare: 0.015, emoji: "🟨", color: "#FACC4B" },
  ICDC: { id: "ICDC", label: "ICDC Finalist", points: 85, minShare: 0.005, emoji: "💎", color: "#22D3EE" },
  DECAILLION: { id: "DECAILLION", label: "One in a DECAillion", points: 100, minShare: 0, emoji: "👑", color: "#FF9F45" },
};

const HIT_TIERS = TIER_IDS.slice(1).map((id) => TIERS[id]);

export function tierForShare(share: number): Tier {
  return HIT_TIERS.find((tier) => share >= tier.minShare) ?? TIERS.DECAILLION;
}

/* ---------- Live rarity ---------- */

/** How many plays the seeded weight is worth. Higher means slower drift. */
export const RARITY_PRIOR = 400;

export function liveShare(weight: number, count: number, plays: number): number {
  return Math.min(1, (RARITY_PRIOR * weight + count) / (RARITY_PRIOR + Math.max(plays, count)));
}

/* ---------- Timers ---------- */

export const ROUND_SECONDS = 20;
export const BLITZ_SECONDS = 45;
export const REVERSE_SECONDS = 45;
export const DAILY_ROUNDS = 7;
export const REVERSE_ROUNDS = 5;
export const MAX_ATTEMPTS = 3;
/** Network allowance added to every server-side deadline check. */
export const GRACE_MS = 1200;

/* ---------- Combos ---------- */

/** Consecutive answers at Regional Finalist or better. */
export const nextCombo = (combo: number, tier: TierId): number => (TIERS[tier].points >= 40 ? combo + 1 : 0);

/** +10, +15, +20, then +25 for each further answer in the streak. */
export const comboBonus = (combo: number): number => (combo < 2 ? 0 : Math.min(25, 5 * combo));

/* ---------- Boardroom Rapid-Fire ---------- */

/** First answer in a sub-category earns 1.5x; each repeat of that sub-category earns less. */
export const FAMILY_MULTIPLIERS = [1.5, 1, 0.75, 0.5] as const;
export const FAMILY_FLOOR = 0.25;

export const familyMultiplier = (alreadyInFamily: number): number =>
  FAMILY_MULTIPLIERS[alreadyInFamily] ?? FAMILY_FLOOR;

export const blitzPoints = (tier: TierId, alreadyInFamily: number): { multiplier: number; points: number } => {
  const multiplier = familyMultiplier(alreadyInFamily);
  return { multiplier, points: Math.round(TIERS[tier].points * multiplier) };
};

/* ---------- Glass Party ---------- */

export interface CollisionInput {
  id: string;
  key: string | null;
  base: number;
}

/** Players who gave the same normalized answer have that round's points cut in half. */
export function applyCollisions<T extends CollisionInput>(answers: T[]): (T & { points: number; collided: boolean })[] {
  const seen = new Map<string, number>();
  for (const { key } of answers) if (key) seen.set(key, (seen.get(key) ?? 0) + 1);
  return answers.map((answer) => {
    const collided = answer.key !== null && (seen.get(answer.key) ?? 0) > 1;
    return { ...answer, collided, points: collided ? Math.floor(answer.base / 2) : answer.base };
  });
}

/* ---------- Diamond Descent ---------- */

export const GLASS_SCORE = 700;

export const STAGES = [
  { at: 0, label: "Chapter", short: "Chapter" },
  { at: 100, label: "District", short: "District" },
  { at: 225, label: "Regional", short: "Regional" },
  { at: 375, label: "State (SCDC)", short: "SCDC" },
  { at: 500, label: "ICDC Qualifier", short: "ICDC" },
  { at: 600, label: "ICDC Finalist", short: "Finalist" },
  { at: GLASS_SCORE, label: "ICDC Glass", short: "Glass" },
] as const;

export type Stage = (typeof STAGES)[number];

export const stageFor = (score: number): Stage => [...STAGES].reverse().find((stage) => score >= stage.at) ?? STAGES[0];
export const nextStage = (score: number): Stage | undefined => STAGES.find((stage) => stage.at > score);

/** 0–1 depth down the shaft. Stages are evenly spaced so early progress is visible. */
export function descentDepth(score: number): number {
  const index = STAGES.findIndex((stage) => stage.at > score);
  if (index === -1) return 1;
  const from = STAGES[index - 1]!.at;
  const to = STAGES[index]!.at;
  return (index - 1 + (score - from) / (to - from)) / (STAGES.length - 1);
}

/* ---------- XP and ranks ---------- */

export const RANKS = [
  { at: 0, label: "Chapter Member" },
  { at: 500, label: "Chapter VP" },
  { at: 2000, label: "District Winner" },
  { at: 5000, label: "State Officer" },
  { at: 12000, label: "ICDC Glass Champion" },
] as const;

export function rankFor(xp: number) {
  const index = RANKS.findLastIndex((rank) => xp >= rank.at);
  const current = RANKS[index]!;
  const next = RANKS[index + 1];
  return {
    level: index + 1,
    label: current.label,
    next: next ? { label: next.label, at: next.at } : null,
    progress: next ? (xp - current.at) / (next.at - current.at) : 1,
  };
}

export function xpFor(input: { mode: string; score: number; streak: number }): number {
  if (input.mode === "study") return Math.round(input.score * 0.25);
  const dailyBonus = input.mode === "daily" ? 100 + Math.min(input.streak, 10) * 10 : 25;
  return input.score + (input.score > 0 || input.mode === "daily" ? dailyBonus : 0);
}

/* ---------- Percentile ---------- */

/** Expected score spread per mode, used until enough real scores exist. */
const BENCHMARKS: Record<string, { mean: number; spread: number }> = {
  daily: { mean: 260, spread: 75 },
  gauntlet: { mean: 260, spread: 75 },
  blitz: { mean: 300, spread: 95 },
  reverse: { mean: 190, spread: 60 },
};
const BENCHMARK_WEIGHT = 30;

/** Blend of a modeled benchmark and real completed scores; real scores dominate as they accumulate. */
export function percentileFor(mode: string, score: number, below: number, total: number): number {
  const { mean, spread } = BENCHMARKS[mode] ?? BENCHMARKS.daily!;
  const benchmark = 1 / (1 + Math.exp(-(score - mean) / spread));
  const blended = (BENCHMARK_WEIGHT * benchmark + below) / (BENCHMARK_WEIGHT + total);
  return Math.max(1, Math.min(99, Math.round(blended * 100)));
}
