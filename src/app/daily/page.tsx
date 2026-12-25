import type { Metadata } from "next";
import { Daily } from "@/components/modes/Daily";

export const metadata: Metadata = { title: "Daily Diamond Dive" };

export default function Page() {
  return <Daily />;
}
