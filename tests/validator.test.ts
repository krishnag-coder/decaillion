import { describe, expect, it } from "vitest";
import { DECA_PROMPTS } from "@/data/decaPrompts";
import { editDistance, normalize } from "@/lib/text";
import { createValidator } from "@/lib/validator";

const validator = createValidator(DECA_PROMPTS);
const answer = (promptId: string, input: string) => {
  const result = validator.validate(promptId, input);
  return result.ok ? result.text : null;
};

describe("normalize", () => {
  it.each([
    ["The Marketing Mix", "marketing mix"],
    ["  COUPONS!! ", "coupon"],
    ["Quinceañera", "quinceanera"],
    ["401(k)", "401k"],
    ["McDonald's", "mcdonald"],
    ["Profit & Loss", "profit and loss"],
    ["strategies", "strategy"],
    ["business", "business"],
    ["analysis", "analysis"],
  ])("%s → %s", (input, expected) => {
    const actual = normalize(input);
    // "McDonald's" loses its apostrophe, then its plural-looking s.
    expect(actual).toBe(expected);
  });
});

describe("editDistance", () => {
  it("counts swaps as one edit and stops at the limit", () => {
    expect(editDistance("pricing", "pircing", 2)).toBe(1);
    expect(editDistance("abc", "xyzxyz", 2)).toBe(3);
  });
});

describe("validator accepts", () => {
  it.each([
    ["mk-kpis", "ROI", "Return on investment"],
    ["mk-kpis", "return on investment", "Return on investment"],
    ["bm-frameworks", "4Ps", "Marketing mix"],
    ["bm-frameworks", "The 4 P's", "Marketing mix"],
    ["en-business-models", "B2B", "Business to business"],
    ["en-business-models", "Business-to-Business", "Business to business"],
    ["mk-pricing-strategies", "penetration", "Penetration pricing"],
    ["mk-pricing-strategies", "a loss leader", "Loss leader pricing"],
    ["mk-sales-promotion", "offering coupons", "Coupons"],
    ["fn-ratios", "p/e", "Price-to-earnings ratio"],
    ["fn-ratios", "inventory turn over", "Inventory turnover"],
    ["dc-events", "pmk", "Principles of Marketing"],
    ["dc-host-cities", "st louis", "St. Louis"],
    ["ht-restaurants", "mcdonalds", "McDonald's"],
    ["ht-restaurants", "chick fil a", "Chick-fil-A"],
    ["fn-institutions", "Geico", "GEICO"],
  ])("%s: %s", (promptId, input, expected) => expect(answer(promptId, input)).toBe(expected));

  it.each([
    ["mk-pricing-strategies", "penetraton pricing", "Penetration pricing"],
    ["mk-pricing-strategies", "phsycological pricing", "Psychological pricing"],
    ["bm-leadership", "transformatonal leadership", "Transformational leadership"],
    ["en-entrepreneurs", "Mark Zuckerburg", "Mark Zuckerberg"],
    ["bm-fortune-500", "Berkshire Hatheway", "Berkshire Hathaway"],
    ["dc-associations", "Massachusets", "Massachusetts"],
    ["ht-hotel-brands", "Marriot", "Marriott"],
  ])("typo in %s: %s", (promptId, input, expected) => expect(answer(promptId, input)).toBe(expected));

  it("answers outside the list that a rule recognizes", () => {
    const result = validator.validate("mk-pricing-strategies", "student pricing");
    expect(result).toMatchObject({ ok: true, kind: "dynamic", family: "Adjustment" });
    expect(answer("bm-fortune-500", "general mills")).toBe("General Mills");
  });
});

describe("validator rejects", () => {
  it.each([
    ["mk-pricing-strategies", "pizza pricing"],
    ["mk-pricing-strategies", "pricing strategy"],
    ["mk-pricing-strategies", "banana"],
    ["fn-cost-revenue-terms", "price"],
    ["fn-economic-indicators", "reflation"],
    ["bm-fortune-500", "applebees"],
    ["dc-associations", "Georgetown"],
    ["dc-associations", "xx"],
    ["fn-regulation", "SED"],
    ["pfl-retirement-estate", "402(k)"],
    ["mk-kpis", ""],
    ["mk-kpis", "!!!"],
  ])("%s: %s", (promptId, input) => expect(answer(promptId, input)).toBeNull());

  it("never corrects one real term into another", () => {
    expect(answer("fn-cost-revenue-terms", "fixed cost")).toBe("Fixed cost");
    expect(answer("fn-cost-revenue-terms", "mixed cost")).toBe("Mixed cost");
    expect(answer("fn-cost-revenue-terms", "implicit cost")).toBe("Implicit cost");
    expect(answer("fn-cost-revenue-terms", "explicit cost")).toBe("Explicit cost");
    expect(answer("fn-risk", "systematic risk")).toBe("Systematic risk");
    expect(answer("fn-risk", "unsystematic risk")).toBe("Unsystematic risk");
    expect(answer("dc-associations", "North Dakota")).toBe("North Dakota");
    expect(answer("dc-associations", "South Dakota")).toBe("South Dakota");
  });
});

it("accepts every listed answer and alias as the right answer", () => {
  const wrong: string[] = [];
  for (const prompt of DECA_PROMPTS) {
    for (const entry of prompt.answers) {
      for (const spelling of [entry.text, ...entry.aliases]) {
        const result = validator.validate(prompt.id, spelling);
        if (!result.ok || result.key !== entry.key) wrong.push(`${prompt.id}: "${spelling}" → ${result.ok ? result.text : result.reason}, expected ${entry.text}`);
      }
    }
  }
  expect(wrong).toEqual([]);
});
