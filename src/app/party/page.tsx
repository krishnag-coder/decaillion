import type { Metadata } from "next";
import { PartyHome } from "@/components/party/PartyHome";

export const metadata: Metadata = { title: "Glass Party" };

export default function Page() {
  return <PartyHome />;
}
