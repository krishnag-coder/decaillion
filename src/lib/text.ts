/** Text normalization shared by the dataset builder, validator and clue judge. */

const LEADING = /^(?:the|a|an|your|my|our|some)\s+(?=\S)/;
const IE_WORDS = new Set(["movies", "cookies", "brownies", "selfies", "smoothies", "calories", "hoodies", "rookies", "ties", "pies"]);
const KEEP_S = new Set(["us", "gas", "bus", "sms", "sales", "news", "ics", "aws", "ups", "cvs", "dress", "mas", "texas", "kansas", "arkansas"]);

/** Reduce a plural word to a stable singular-ish form. Both sides use it, so it only has to be consistent. */
export function singular(word: string): string {
  if (word === "sales") return "sale";
  if (word.length < 4 || KEEP_S.has(word) || !word.endsWith("s")) return word;
  if (/(ss|us|is)$/.test(word)) return word;
  if (IE_WORDS.has(word)) return word.slice(0, -1);
  if (word.endsWith("ies")) return word.length > 4 ? `${word.slice(0, -3)}y` : word.slice(0, -1);
  if (/(sses|shes|ches|xes|zzes|uses)$/.test(word) && !/(causes|houses|clauses|warehouses|spouses|purchases)$/.test(word)) {
    return word.slice(0, -2);
  }
  return word.slice(0, -1);
}

/** Lowercase, strip accents and punctuation, unify symbols, singularize, drop a leading article. */
export function normalize(input: string): string {
  const cleaned = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/(\w)\+/g, "$1 plus ")
    .replace(/%/g, " percent ")
    .replace(/['’‘`´.®™©]/g, "")
    .replace(/(\w)\((\w)\)/g, "$1$2")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(LEADING, "");
  return cleaned.split(" ").filter(Boolean).map(singular).join(" ");
}

/** Normalized text without spaces, so "e-commerce", "e commerce" and "ecommerce" agree. */
export const compact = (input: string): string => normalize(input).replace(/ /g, "");

/** Optimal string alignment distance (Levenshtein plus adjacent swaps), abandoned above `limit`. */
export function editDistance(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let beforeLast: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let value = Math.min(last[j]! + 1, row[j - 1]! + 1, last[j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        value = Math.min(value, beforeLast[j - 2]! + 1);
      }
      row.push(value);
      best = Math.min(best, value);
    }
    if (best > limit) return limit + 1;
    beforeLast = last;
    last = row;
  }
  return last[b.length]!;
}
