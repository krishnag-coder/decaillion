"use client";

import { CLUSTER_IDS, CLUSTERS, type Cluster } from "@/lib/clusters";
import { Choice } from "../ui/Choice";

export type ClusterChoice = Cluster | "ALL";

const name = (id: Cluster) => (
  <span className="flex items-center gap-2.5">
    <span aria-hidden="true" className="size-2.5 shrink-0 rotate-45" style={{ background: CLUSTERS[id].color }} />
    {CLUSTERS[id].name}
  </span>
);

export function ClusterPicker({ value, onChange, allowAll }: { value: ClusterChoice; onChange: (value: ClusterChoice) => void; allowAll?: boolean }) {
  const options = CLUSTER_IDS.map((id) => ({ value: id as ClusterChoice, label: name(id), hint: CLUSTERS[id].blurb }));
  return (
    <Choice
      legend="Cluster" value={value} onChange={onChange} className="sm:grid-cols-2"
      options={allowAll ? [{ value: "ALL", label: "All clusters", hint: "A mix of everything" }, ...options] : options}
    />
  );
}
