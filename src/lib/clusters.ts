/** Cluster metadata, safe for client components. */
export const CLUSTER_IDS = ["MK", "FN", "HT", "BM", "EN", "PFL", "DECA"] as const;
export type Cluster = (typeof CLUSTER_IDS)[number];

export interface ClusterInfo {
  id: Cluster;
  name: string;
  short: string;
  color: string;
  blurb: string;
}

export const CLUSTERS: Record<Cluster, ClusterInfo> = {
  MK: { id: "MK", name: "Marketing", short: "Marketing", color: "#F4707A", blurb: "Pricing, promotion, branding, selling and research" },
  FN: { id: "FN", name: "Finance", short: "Finance", color: "#3DD68C", blurb: "Ratios, statements, investing, risk and regulation" },
  HT: { id: "HT", name: "Hospitality & Tourism", short: "Hospitality", color: "#5AA9FF", blurb: "Hotels, restaurants, travel and events" },
  BM: { id: "BM", name: "Business Management & Administration", short: "Management", color: "#F5C84B", blurb: "Leadership, operations, HR and business law" },
  EN: { id: "EN", name: "Entrepreneurship", short: "Entrepreneurship", color: "#B79CFF", blurb: "Funding, plans, founders and growth" },
  PFL: { id: "PFL", name: "Personal Financial Literacy", short: "Personal Finance", color: "#35D3C3", blurb: "Budgets, credit, insurance, taxes and saving" },
  DECA: { id: "DECA", name: "DECA History, Bylaws & ICDC", short: "DECA Trivia", color: "#4CC9F0", blurb: "Events, host cities, chapters and history" },
};
