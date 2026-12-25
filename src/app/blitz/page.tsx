import type { Metadata } from "next";
import { BlitzGame } from "@/components/game/BlitzGame";

export const metadata: Metadata = { title: "Boardroom Rapid-Fire" };

export default function Page() {
  return <BlitzGame />;
}
