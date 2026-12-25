import type { Metadata } from "next";
import { Reverse } from "@/components/modes/Reverse";

export const metadata: Metadata = { title: "Un-DECAillion" };

export default function Page() {
  return <Reverse />;
}
