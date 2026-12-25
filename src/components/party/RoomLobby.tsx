"use client";

import { Check, Copy } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { CLUSTERS } from "@/lib/clusters";
import type { RoomView } from "@/lib/dto";
import { copyText } from "@/lib/share";
import { Button } from "../ui/Button";
import type { RoomCommand } from "./useRoom";

const noSubscribe = () => () => {};

export function RoomLobby({ room, lan, busy, message, act }: {
  room: RoomView; lan: string | null; busy: boolean; message: string | null; act: (command: RoomCommand) => Promise<void>;
}) {
  const [copied, setCopied] = useState(false);
  const origin = useSyncExternalStore(noSubscribe, () => window.location.origin, () => "");
  // Other devices cannot open "localhost", so show this computer's network address.
  const base = lan ? origin.replace(/\/\/(localhost|127\.0\.0\.1)/, `//${lan}`) : origin;
  const link = `${base}/party/${room.code}`;
  const needed = room.kind === "projector" ? 1 : 2;
  const missing = needed - room.players.length;

  return (
    <div className="grid gap-12 pt-4 lg:grid-cols-[1.2fr_1fr] lg:pt-10">
      <div>
        {room.kind === "pass" ? (
          <h1 className="display text-4xl sm:text-6xl">Pass & Play</h1>
        ) : (
          <>
            <h1 className="font-semibold text-mist">Room code</h1>
            <p className="numeral mt-1 text-7xl tracking-[0.08em]! sm:text-9xl" data-testid="room-code">{room.code}</p>
            <p className="mt-5 text-lg">Join at <span className="font-semibold break-all">{link}</span></p>
            {room.kind === "projector" && <p className="mt-1 text-sm text-mist">Phones need to be on the same Wi-Fi as this computer.</p>}
            <Button
              look="quiet" className="mt-4"
              onClick={async () => {
                setCopied(await copyText(link));
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />} {copied ? "Copied" : "Copy link"}
            </Button>
          </>
        )}
        <p className="mt-8 text-mist">
          {room.totalRounds} rounds, {room.seconds} seconds each, {room.cluster ? CLUSTERS[room.cluster].name : "all clusters"}
        </p>
        {room.isHost ? (
          <>
            <Button className="mt-6 text-lg" disabled={busy || missing > 0} onClick={() => void act({ type: "start" })}>
              {missing > 0 ? `Waiting for ${missing} more` : "Start the game"}
            </Button>
            <p role="status" className="mt-3 text-sm text-coral">{message}</p>
          </>
        ) : (
          <p className="mt-6 text-lg font-semibold">You&apos;re in. The host starts the game.</p>
        )}
      </div>
      <section>
        <h2 className="text-xl font-bold">Players ({room.players.length})</h2>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2" data-testid="players">
          {room.players.map((player) => (
            <li key={player.id} className={`border-b border-ice/10 py-2.5 text-lg ${player.here ? "" : "text-mist"}`}>
              {player.name}{player.id === room.meId && " (you)"}{!player.here && " (away)"}
            </li>
          ))}
        </ul>
        {room.players.length === 0 && <p className="text-mist">Nobody yet. Names appear here as people join.</p>}
      </section>
    </div>
  );
}
