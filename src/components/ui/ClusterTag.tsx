import { CLUSTERS, type Cluster } from "@/lib/clusters";

export function ClusterTag({ cluster }: { cluster: Cluster }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-mist">
      <span aria-hidden="true" className="size-2.5 rotate-45" style={{ background: CLUSTERS[cluster].color }} />
      {CLUSTERS[cluster].name}
    </span>
  );
}
