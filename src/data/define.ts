import { compact } from "@/lib/text";
import type { AnswerDef, Cluster, DynamicRule, Level, PromptDef } from "./types";

/** Weight band per tier header, [most common, rarest]. Must stay inside the bands in lib/scoring.ts. */
const BANDS: Record<string, [number, number]> = {
  C: [0.45, 0.16],
  A: [0.14, 0.085],
  R: [0.075, 0.042],
  S: [0.038, 0.016],
  I: [0.014, 0.0055],
  D: [0.0045, 0.001],
};

interface PromptMeta {
  id: string;
  cluster: Cluster;
  text: string;
  level?: Level;
  blitz?: boolean;
  clue: string;
  optional?: string;
  dynamic?: DynamicRule[];
}

const splitList = (value: string | undefined, separator: string): string[] =>
  (value ?? "").split(separator).map((part) => part.trim()).filter(Boolean);

/** Build a prompt from its compact answer table. The format is documented in CLAUDE.md. */
export function definePrompt(meta: PromptMeta, table: string): PromptDef {
  const tiers: { band: string; rows: string[][] }[] = [];
  for (const line of table.split("\n").map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith("#")) {
      tiers.push({ band: line.slice(1), rows: [] });
      continue;
    }
    const tier = tiers.at(-1);
    if (!tier) throw new Error(`${meta.id}: answer before any tier header`);
    tier.rows.push(line.split("|").map((cell) => cell.trim()));
  }

  const answers: AnswerDef[] = tiers.flatMap(({ band, rows }) => {
    const range = BANDS[band];
    if (!range) throw new Error(`${meta.id}: unknown tier "${band}"`);
    const [high, low] = range;
    return rows.map(([text = "", aliases, definition = "", family], i) => {
      const position = rows.length === 1 ? 0.5 : i / (rows.length - 1);
      return {
        key: compact(text),
        text,
        aliases: splitList(aliases, ";"),
        definition,
        weight: Number((high * (low / high) ** position).toPrecision(3)),
        ...(family ? { family } : {}),
      };
    });
  });

  return {
    id: meta.id,
    cluster: meta.cluster,
    text: meta.text,
    level: meta.level ?? "core",
    blitz: meta.blitz ?? false,
    clue: meta.clue,
    optional: splitList(meta.optional, ","),
    dynamic: meta.dynamic ?? [],
    answers,
  };
}

/** Shorthand for a dynamic rule: comma-separated heads and modifiers. */
export function rule(heads: string, modifiers: string, definition: string, family?: string, weight = 0.008): DynamicRule {
  return {
    heads: splitList(heads, ","),
    modifiers: splitList(modifiers, ","),
    definition,
    weight,
    ...(family ? { family } : {}),
  };
}

/** Open list: valid answers beyond the curated table, so rare real names are never rejected. */
export function names(list: string, definition: string, family?: string, weight = 0.006): DynamicRule {
  return { heads: [], modifiers: splitList(list, ","), definition, weight, ...(family ? { family } : {}) };
}
