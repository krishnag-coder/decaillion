import type { TierId } from "./scoring";

export interface BadgeContext {
  mode: string;
  score: number;
  tiers: TierId[];
  bestCombo: number;
  families: number;
  answers: number;
  clusters: string[];
  cluster: string | null;
  dailyStreak: number;
  totalGames: number;
  clustersCleared: number;
}

export interface Badge {
  id: string;
  name: string;
  how: string;
  icon: "Gem" | "Crown" | "Flame" | "Trophy" | "Zap" | "Shuffle" | "Layers" | "Medal" | "Target" | "Compass" | "Repeat" | "Handshake" | "Shield" | "Star";
  /** Absent for badges granted by the party engine. */
  earned?: (c: BadgeContext) => boolean;
}

const count = (tiers: TierId[], ...wanted: TierId[]) => tiers.filter((tier) => wanted.includes(tier)).length;

export const BADGES: Badge[] = [
  { id: "first-dive", name: "First Dive", how: "Finish any game", icon: "Compass", earned: () => true },
  { id: "one-in-a-decaillion", name: "One in a DECAillion", how: "Land a 100-point answer", icon: "Crown", earned: (c) => c.tiers.includes("DECAILLION") },
  { id: "glass-winner", name: "Glass Winner", how: "Score 700 or more in one game", icon: "Trophy", earned: (c) => c.score >= 700 && c.mode !== "study" },
  { id: "icdc-qualifier", name: "ICDC Qualifier", how: "Score 500 or more in the Daily Dive", icon: "Medal", earned: (c) => c.mode === "daily" && c.score >= 500 },
  { id: "flawless", name: "Clean Sheet", how: "Finish a 7-round game with no misses", icon: "Shield", earned: (c) => (c.mode === "daily" || c.mode === "gauntlet") && !c.tiers.includes("MISS") },
  { id: "hot-streak", name: "On a Roll", how: "Chain 4 Regional-or-better answers", icon: "Flame", earned: (c) => c.bestCombo >= 4 },
  { id: "double-crown", name: "Double Crown", how: "Two DECAillion answers in one game", icon: "Gem", earned: (c) => count(c.tiers, "DECAILLION") >= 2 },
  { id: "week-streak", name: "Seven-Day Diver", how: "Play the Daily Dive 7 days in a row", icon: "Repeat", earned: (c) => c.dailyStreak >= 7 },
  { id: "month-streak", name: "DECA Month", how: "Play the Daily Dive 30 days in a row", icon: "Star", earned: (c) => c.dailyStreak >= 30 },
  { id: "rapid-fire", name: "Rapid Fire", how: "Lock 12 answers in one Boardroom round", icon: "Zap", earned: (c) => c.mode === "blitz" && c.answers >= 12 },
  { id: "portfolio", name: "Diversified Portfolio", how: "Hit 6 sub-categories in one Boardroom round", icon: "Layers", earned: (c) => c.mode === "blitz" && c.families >= 6 },
  { id: "reverse-roleplay", name: "Role Reversal", how: "Score 250 or more in Un-DECAillion", icon: "Shuffle", earned: (c) => c.mode === "reverse" && c.score >= 250 },
  { id: "all-clusters", name: "All-Cluster", how: "Finish a Gauntlet in all 7 clusters", icon: "Target", earned: (c) => c.clustersCleared >= 7 },
  { id: "glass-party", name: "Glass Party", how: "Win a room against at least one other player", icon: "Handshake" },
];
