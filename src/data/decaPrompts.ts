import { DECA_CULTURE } from "./prompts/deca";
import { ENTREPRENEURSHIP } from "./prompts/entrepreneurship";
import { FINANCE } from "./prompts/finance";
import { FINANCIAL_LITERACY } from "./prompts/finlit";
import { HOSPITALITY } from "./prompts/hospitality";
import { MANAGEMENT } from "./prompts/management";
import { MARKETING } from "./prompts/marketing";
import type { Cluster, PromptDef } from "./types";

/** The full dataset. Server-side only: never import from a client component. */
export const DECA_PROMPTS: PromptDef[] = [
  ...MARKETING,
  ...FINANCE,
  ...HOSPITALITY,
  ...MANAGEMENT,
  ...ENTREPRENEURSHIP,
  ...FINANCIAL_LITERACY,
  ...DECA_CULTURE,
];

const byId = new Map(DECA_PROMPTS.map((prompt) => [prompt.id, prompt]));

export function getPrompt(id: string): PromptDef {
  const prompt = byId.get(id);
  if (!prompt) throw new Error(`Unknown prompt: ${id}`);
  return prompt;
}

export const promptsIn = (cluster: Cluster): PromptDef[] => DECA_PROMPTS.filter((p) => p.cluster === cluster);
export const BLITZ_PROMPTS = DECA_PROMPTS.filter((prompt) => prompt.blitz);
