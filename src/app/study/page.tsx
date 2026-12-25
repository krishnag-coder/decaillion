import type { Metadata } from "next";
import { Study } from "@/components/modes/Study";

export const metadata: Metadata = { title: "Endless Study Dive" };

export default function Page() {
  return <Study />;
}
