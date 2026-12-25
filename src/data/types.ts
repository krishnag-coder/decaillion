export const CLUSTER_IDS = ["MK", "FN", "HT", "BM", "EN", "PFL", "DECA"] as const;
export type Cluster = (typeof CLUSTER_IDS)[number];

/** core = high school exam level; advanced = collegiate-level depth. */
export type Level = "core" | "advanced";

export interface AnswerDef {
  /** Stable id within the prompt (compact normalized text). */
  key: string;
  text: string;
  aliases: string[];
  definition: string;
  /** Prior share of players expected to give this answer, 0.45 → 0.001. */
  weight: number;
  /** Sub-category, used for blitz diversity. */
  family?: string;
}

/** Accepts answers outside the list when they are built from known parts. */
export interface DynamicRule {
  /** Final word(s) of the answer, e.g. "pricing". Empty means each modifier is a whole answer. */
  heads: string[];
  /** Allowed words before the head, or whole answers when there is no head. */
  modifiers: string[];
  weight: number;
  family?: string;
  definition: string;
}

export interface PromptDef {
  id: string;
  cluster: Cluster;
  text: string;
  level: Level;
  /** Usable in Boardroom Rapid-Fire; every answer then has a family. */
  blitz: boolean;
  /** Clue phrases that describe this category, for Un-DECAillion. */
  clue: string;
  /** Generic words a player may leave out, e.g. "pricing". */
  optional: string[];
  dynamic: DynamicRule[];
  answers: AnswerDef[];
}
