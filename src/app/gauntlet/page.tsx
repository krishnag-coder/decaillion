import type { Metadata } from "next";
import { Gauntlet } from "@/components/modes/Gauntlet";

export const metadata: Metadata = { title: "Cluster Gauntlet" };

export default function Page() {
  return <Gauntlet />;
}
