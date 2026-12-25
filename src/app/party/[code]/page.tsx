import os from "node:os";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Room } from "@/components/party/Room";

export const metadata: Metadata = { title: "Glass Party room" };

/** This machine's Wi-Fi or Ethernet address, so phones can join a room hosted on localhost. */
function lanAddress(): string | null {
  const addresses = Object.values(os.networkInterfaces())
    .flatMap((nets) => nets ?? [])
    .filter((net) => net.family === "IPv4" && !net.internal && !net.address.startsWith("169.254."))
    .map((net) => net.address);
  return addresses.find((address) => address.startsWith("192.168.")) ?? addresses.find((address) => address.startsWith("10.")) ?? addresses[0] ?? null;
}

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  await connection();
  const { code } = await params;
  return <Room code={code.toUpperCase()} lan={lanAddress()} />;
}
