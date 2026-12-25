import type { AnswerDef, DynamicRule, PromptDef } from "@/data/types";
import { editDistance, normalize } from "./text";

export type MatchKind = "exact" | "loose" | "dynamic" | "typo";

export interface ValidMatch {
  ok: true;
  kind: MatchKind;
  key: string;
  text: string;
  definition: string;
  weight: number;
  family?: string;
}

/** Keys with this prefix come from rules, not the curated table. */
export const isDynamicKey = (key: string): boolean => key.startsWith("dyn:");

export interface InvalidMatch {
  ok: false;
  reason: "empty" | "restates" | "unknown";
}

export type MatchResult = ValidMatch | InvalidMatch;

const STOPWORDS = new Set(["of", "for", "and", "the", "a", "an", "in", "on", "to", "with", "by"]);

/** Verbs players put in front of a noun answer: "offering coupons" → "coupons". */
const FILLER = new Set(
  "use using offer offering have having get getting give giving make making do doing be being provide providing".split(" "),
);

/** Common business words that must never be "corrected" into a different term. */
const GUARD_WORDS =
  "micro macro direct indirect fixed mixed variable gross net long short term internal external formal informal hard soft debit credit asset liability equity income outcome profit prophet product production price prize sale sole stock stack bond band loan lean rent rant tax fax cash cache cost coat vertical horizontal primary secondary current constant public private push pull fact fast market marker brand bland sell cell buy lease least employee employer lessor lessee mortgagor mortgagee payer payee reflation disinflation hyperinflation deflation inflation";

const NEGATING = ["in", "un", "non", "dis", "im", "ir", "il", "anti", "de", "mis", "under", "over", "sub", "pre", "post", "re"];

interface CompiledPrompt {
  prompt: PromptDef;
  exact: Map<string, AnswerDef>;
  /** Word-order and optional-word tolerant index; ambiguous keys are dropped. */
  loose: Map<string, AnswerDef>;
  /** Every accepted spelling, for typo search. */
  spellings: { spaced: string; joined: string; answer: AnswerDef }[];
  optional: Set<string>;
  restates: Set<string>;
}

const join = (text: string) => text.replace(/ /g, "");

function spellingsOf(answer: AnswerDef): string[] {
  const raw = [answer.text, ...answer.aliases];
  // "Return on Investment (ROI)" is accepted with and without the parenthetical.
  const expanded = raw.flatMap((text) => {
    const bare = text.replace(/\s\([^)]*\)/g, "");
    return bare === text ? [text] : [text, bare];
  });
  return [...new Set(expanded.map(normalize).filter(Boolean))];
}

function looseKey(spaced: string, optional: Set<string>): string {
  const words = spaced.split(" ").filter((word) => !STOPWORDS.has(word));
  const core = words.filter((word) => !optional.has(word));
  return [...(core.length ? core : words)].sort().join(" ");
}

/** Rules without a head are open lists: each entry is a complete answer. */
const openAnswers = (prompt: PromptDef): AnswerDef[] =>
  prompt.dynamic
    .filter((rule) => rule.heads.length === 0)
    .flatMap((rule) =>
      rule.modifiers.map((text) => ({
        key: `dyn:${join(normalize(text))}`,
        text,
        aliases: [],
        definition: rule.definition,
        weight: rule.weight,
        ...(rule.family ? { family: rule.family } : {}),
      })),
    );

function compile(prompt: PromptDef): CompiledPrompt {
  const optional = new Set(prompt.optional.map(normalize));
  const exact = new Map<string, AnswerDef>();
  const loose = new Map<string, AnswerDef>();
  const ambiguous = new Set<string>();
  const spellings: CompiledPrompt["spellings"] = [];

  for (const answer of [...prompt.answers, ...openAnswers(prompt)]) {
    for (const spaced of spellingsOf(answer)) {
      const joined = join(spaced);
      // Curated rows come first, so an open-list duplicate never shadows them.
      if (exact.has(joined)) continue;
      exact.set(joined, answer);
      spellings.push({ spaced, joined, answer });
      const key = looseKey(spaced, optional);
      const owner = loose.get(key);
      if (owner && owner !== answer) ambiguous.add(key);
      else loose.set(key, answer);
    }
  }
  for (const key of ambiguous) loose.delete(key);

  const restates = new Set([prompt.text, prompt.text.replace(/^name (an?|the|something) /i, "")].map((t) => join(normalize(t))));
  return { prompt, exact, loose, spellings, optional, restates };
}

export interface Validator {
  validate(promptId: string, input: string): MatchResult;
}

/** Compile the dataset once; validation is then a pure lookup. */
export function createValidator(prompts: PromptDef[]): Validator {
  const compiled = new Map(prompts.map((prompt) => [prompt.id, compile(prompt)]));

  const vocabulary = new Set(GUARD_WORDS.split(" ").map(normalize));
  for (const { spellings } of compiled.values()) {
    for (const { spaced } of spellings) for (const word of spaced.split(" ")) if (word.length > 2) vocabulary.add(word);
  }

  return {
    validate(promptId, input) {
      const entry = compiled.get(promptId);
      if (!entry) throw new Error(`Unknown prompt: ${promptId}`);
      const full = normalize(input.slice(0, 120));
      if (!full) return { ok: false, reason: "empty" };
      if (entry.restates.has(join(full))) return { ok: false, reason: "restates" };

      for (const spaced of inputVariants(full)) {
        const direct = entry.exact.get(join(spaced));
        if (direct) return matched(direct, "exact");
        const loose = entry.loose.get(looseKey(spaced, entry.optional));
        if (loose) return matched(loose, "loose");
      }
      const dynamic = matchDynamic(entry.prompt.dynamic, full);
      if (dynamic) return dynamic;
      for (const spaced of inputVariants(full)) {
        const typo = matchTypo(entry, spaced, vocabulary);
        if (typo) return matched(typo, "typo");
      }
      return { ok: false, reason: "unknown" };
    },
  };
}

function inputVariants(full: string): string[] {
  const words = full.split(" ");
  let start = 0;
  while (start < words.length - 1 && FILLER.has(words[start]!)) start++;
  return start === 0 ? [full] : [full, normalize(words.slice(start).join(" "))];
}

const matched = (answer: AnswerDef, kind: MatchKind): ValidMatch => ({
  ok: true,
  kind,
  key: answer.key,
  text: answer.text,
  definition: answer.definition,
  weight: answer.weight,
  ...(answer.family ? { family: answer.family } : {}),
});

function matchDynamic(rules: DynamicRule[], full: string): ValidMatch | null {
  for (const rule of rules) {
    for (const head of rule.heads.map(normalize)) {
      if (!full.endsWith(` ${head}`)) continue;
      const modifier = join(full.slice(0, -head.length - 1));
      if (!rule.modifiers.some((allowed) => join(normalize(allowed)) === modifier)) continue;
      const text = full.charAt(0).toUpperCase() + full.slice(1);
      return {
        ok: true,
        kind: "dynamic",
        key: `dyn:${join(full)}`,
        text,
        definition: rule.definition,
        weight: rule.weight,
        ...(rule.family ? { family: rule.family } : {}),
      };
    }
  }
  return null;
}

/** Typos allowed for a term of this length. Short words get none. */
const typoLimit = (length: number): number => (length < 5 ? 0 : length < 9 ? 1 : 2);

const digitsOf = (text: string) => text.replace(/\D/g, "");

function matchTypo(entry: CompiledPrompt, spaced: string, vocabulary: Set<string>): AnswerDef | null {
  const joined = join(spaced);
  let best: { distance: number; answer: AnswerDef } | null = null;
  let tied = false;

  for (const candidate of entry.spellings) {
    const limit = typoLimit(Math.min(joined.length, candidate.joined.length));
    if (limit === 0 || digitsOf(joined) !== digitsOf(candidate.joined)) continue;
    const distance = editDistance(joined, candidate.joined, limit);
    if (distance > limit || isDifferentTerm(spaced, candidate.spaced, vocabulary)) continue;
    if (!best || distance < best.distance) {
      best = { distance, answer: candidate.answer };
      tied = false;
    } else if (distance === best.distance && candidate.answer !== best.answer) {
      tied = true;
    }
  }
  return best && !tied ? best.answer : null;
}

/** True when the inputs differ by a real word or a negating prefix rather than a misspelling. */
function isDifferentTerm(input: string, candidate: string, vocabulary: Set<string>): boolean {
  const inputWords = input.split(" ");
  const candidateWords = candidate.split(" ");
  const extra = inputWords.filter((word) => !candidateWords.includes(word));
  const missing = candidateWords.filter((word) => !inputWords.includes(word));
  if (extra.some((word) => vocabulary.has(word))) return true;
  return extra.some((a) =>
    missing.some((b) => NEGATING.some((prefix) => a === prefix + b || b === prefix + a)),
  );
}
