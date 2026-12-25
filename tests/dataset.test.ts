import { describe, expect, it } from "vitest";
import { BLITZ_PROMPTS, DECA_PROMPTS } from "@/data/decaPrompts";
import { REVERSE_CONCEPTS } from "@/data/reverseConcepts";
import { CLUSTER_IDS } from "@/data/types";
import { compact } from "@/lib/text";

describe("prompt dataset", () => {
  it("has 80+ unique prompts covering every cluster", () => {
    expect(DECA_PROMPTS.length).toBeGreaterThanOrEqual(80);
    expect(new Set(DECA_PROMPTS.map((p) => p.id)).size).toBe(DECA_PROMPTS.length);
    expect(new Set(DECA_PROMPTS.map((p) => p.text)).size).toBe(DECA_PROMPTS.length);
    for (const cluster of CLUSTER_IDS) {
      const pack = DECA_PROMPTS.filter((p) => p.cluster === cluster);
      expect(pack.filter((p) => p.level === "core").length, cluster).toBeGreaterThanOrEqual(7);
      expect(pack.some((p) => p.level === "advanced"), cluster).toBe(true);
    }
    expect(BLITZ_PROMPTS.length).toBeGreaterThanOrEqual(12);
  });

  it.each(DECA_PROMPTS.map((p) => [p.id, p] as const))("%s meets the answer contract", (_, prompt) => {
    expect(prompt.answers.length).toBeGreaterThanOrEqual(30);
    expect(prompt.answers.length).toBeLessThanOrEqual(60);
    const owner = new Map<string, string>();
    for (const answer of prompt.answers) {
      expect(answer.weight).toBeLessThanOrEqual(0.45);
      expect(answer.weight).toBeGreaterThanOrEqual(0.001);
      expect(answer.definition, answer.text).not.toBe("");
      if (prompt.blitz) expect(answer.family, answer.text).toBeTruthy();
      for (const spelling of [answer.text, ...answer.aliases]) {
        const key = compact(spelling);
        expect(key, spelling).not.toBe("");
        expect(owner.get(key) ?? answer.text, `"${spelling}" is claimed twice`).toBe(answer.text);
        owner.set(key, answer.text);
      }
    }
    if (prompt.blitz) for (const rule of prompt.dynamic) expect(rule.family).toBeTruthy();
  });

  it("gives every reverse concept a rare category to aim for", () => {
    expect(REVERSE_CONCEPTS.length).toBeGreaterThanOrEqual(40);
    for (const concept of REVERSE_CONCEPTS) {
      expect(concept.definition, concept.answer).not.toBe("");
      expect(Math.min(...concept.facets.map((f) => f.weight)), concept.answer).toBeLessThan(0.08);
    }
  });
});
