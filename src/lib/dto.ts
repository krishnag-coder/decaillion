import type { Cluster } from "./clusters";
import type { TierId } from "./scoring";

/** Shapes exchanged between the API and the client. */

export const MODES = ["daily", "blitz", "reverse", "gauntlet", "study"] as const;
export type Mode = (typeof MODES)[number];
export type Track = "hs" | "collegiate";

export interface Profile {
  name: string;
  xp: number;
  dailyStreak: number;
  bestStreak: number;
  gamesPlayed: number;
  badges: string[];
  mastery: { cluster: Cluster; average: number; rounds: number }[];
  daily: { date: string; status: "new" | "active" | "complete"; sessionId: string | null; score: number };
}

export interface RoundLog {
  index: number;
  cluster: Cluster;
  prompt: string;
  status: "pending" | "active" | "hit" | "miss";
  tier: TierId;
  answer: string | null;
  definition: string | null;
  share: number | null;
  points: number;
  bonus: number;
}

export interface SessionView {
  id: string;
  mode: Mode;
  cluster: Cluster | null;
  track: Track | null;
  timed: boolean;
  dailyDate: string | null;
  status: "active" | "complete";
  /** Null in study mode, which has no fixed length. */
  totalRounds: number | null;
  /** Index of the next open round. */
  roundIndex: number;
  score: number;
  combo: number;
  log: RoundLog[];
}

export interface RoundView {
  index: number;
  cluster: Cluster;
  /** The prompt, or the target answer in Un-DECAillion. */
  text: string;
  definition?: string;
  seconds: number;
  /** Epoch ms on the server clock; null when untimed. */
  deadline: number | null;
  now: number;
  attemptsLeft: number;
}

export interface AnswerExample {
  text: string;
  definition: string;
  share: number;
  tier: TierId;
}

export type AnswerResult =
  | { status: "retry"; message: string; attemptsLeft: number }
  | {
      status: "closed";
      round: RoundLog;
      /** Set when a typo or alias was accepted as a different spelling. */
      matchedAs: string | null;
      late: boolean;
      score: number;
      combo: number;
      isLast: boolean;
      examples: { common: AnswerExample | null; rare: AnswerExample | null };
    };

export interface BlitzEntry {
  text: string;
  family: string;
  tier: TierId;
  multiplier: number;
  points: number;
}

export type BlitzResult =
  | { status: "locked"; entry: BlitzEntry; score: number }
  | { status: "duplicate" | "invalid"; message: string }
  | { status: "over" };

export interface Scorecard {
  id: string;
  mode: Mode;
  cluster: Cluster | null;
  dailyDate: string | null;
  score: number;
  bestCombo: number;
  percentile: { value: number; realScores: number };
  xp: { earned: number; before: number; after: number };
  dailyStreak: number;
  newBadges: string[];
  rounds: RoundLog[];
  entries: BlitzEntry[];
  mastery: { cluster: Cluster; average: number; rounds: number }[];
}

export interface Review {
  prompt: string;
  yourAnswer: string | null;
  common: AnswerExample[];
  rare: AnswerExample[];
}

export type RoomKind = "online" | "projector" | "pass";
export type RoomPhase = "lobby" | "ready" | "answer" | "reveal" | "finished";

export interface RoomView {
  code: string;
  kind: RoomKind;
  phase: RoomPhase;
  cluster: Cluster | null;
  seconds: number;
  roundIndex: number;
  totalRounds: number;
  isHost: boolean;
  meId: string | null;
  now: number;
  endsAt: number | null;
  turnId: string | null;
  prompt: { text: string; cluster: Cluster } | null;
  players: { id: string; name: string; score: number; done: boolean; here: boolean }[];
  mine: { locked: boolean; attemptsLeft: number } | null;
  answers: { playerId: string; text: string | null; tier: TierId; share: number | null; base: number; points: number; collided: boolean }[];
  examples: { common: AnswerExample | null; rare: AnswerExample | null } | null;
}

export interface LeaderboardRow {
  rank: number;
  name: string;
  score: number;
  isYou: boolean;
}
