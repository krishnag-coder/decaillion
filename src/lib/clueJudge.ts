import type { PromptDef } from "@/data/types";
import { normalize } from "./text";

export interface Facet {
  /** Category this clue describes, shown back to the player. */
  label: string;
  /** Word groups joined by "&"; alternatives inside a group split by "|". Each word matches by prefix. */
  match: string;
  /** Estimated share of players who would answer this category with the target. */
  weight: number;
}

export interface ReverseConcept {
  id: string;
  answer: string;
  cluster: PromptDef["cluster"];
  definition: string;
  /** Word stems that give the answer away. */
  leaks: string[];
  facets: Facet[];
}

export type ClueVerdict =
  | { ok: true; label: string; weight: number }
  | { ok: false; reason: "short" | "leak" | "vague" | "unrelated"; message: string };

const VAGUE = new Set(
  "name business deca term word thing concept idea answer category something anything stuff example a an the of in for to that is are type kind any used by use marketing finance".split(" ").map(normalize),
);

/** Every group must appear; a multi-word alternative must appear as consecutive word prefixes. */
export function matchesPattern(clueWords: string[], pattern: string): boolean {
  return pattern.split("&").every((group) =>
    group.split("|").some((alternative) => {
      const stems = alternative.trim().split(" ").filter(Boolean);
      if (stems.length === 0) return false;
      return clueWords.some((_, start) => stems.every((stem, i) => clueWords[start + i]?.startsWith(stem)));
    }),
  );
}

/** Rule-based judge: the clue must describe a real category containing the answer without naming it. */
export function judgeClue(concept: ReverseConcept, clue: string): ClueVerdict {
  const words = normalize(clue.slice(0, 200)).split(" ").filter(Boolean);
  if (words.length < 2) return { ok: false, reason: "short", message: "Write a category of at least two words." };
  if (concept.leaks.some((leak) => matchesPattern(words, leak))) {
    return { ok: false, reason: "leak", message: "Your clue gives the answer away. Describe it without its own words." };
  }

  const hits = concept.facets.filter((facet) => matchesPattern(words, facet.match));
  const best = hits.sort((a, b) => a.weight - b.weight)[0];
  if (best) return { ok: true, label: best.label, weight: best.weight };

  if (words.every((word) => VAGUE.has(word))) {
    return { ok: false, reason: "vague", message: "Too vague to judge. Say what kind of category it is." };
  }
  return { ok: false, reason: "unrelated", message: `The judge can't tie that category to “${concept.answer}”.` };
}
