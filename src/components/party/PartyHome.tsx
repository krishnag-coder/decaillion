"use client";

import { Plus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { api, messageOf } from "@/lib/api";
import type { RoomKind } from "@/lib/dto";
import { ClusterPicker, type ClusterChoice } from "../modes/ClusterPicker";
import { useProfile } from "../Providers";
import { Button } from "../ui/Button";
import { Choice } from "../ui/Choice";
import { Notice } from "../ui/Notice";

const KINDS: { value: RoomKind; label: string; hint: string }[] = [
  { value: "online", label: "Duel or group", hint: "Everyone plays on their own device, you included" },
  { value: "projector", label: "Classroom projector", hint: "This screen hosts. Players join from phones" },
  { value: "pass", label: "Pass & Play", hint: "One device, handed around the table" },
];

export function PartyHome() {
  const router = useRouter();
  const { profile } = useProfile();
  const [code, setCode] = useState("");
  const [kind, setKind] = useState<RoomKind>("online");
  const [name, setName] = useState<string | null>(null);
  const [names, setNames] = useState(["", ""]);
  const [rounds, setRounds] = useState("5");
  const [seconds, setSeconds] = useState("20");
  const [cluster, setCluster] = useState<ClusterChoice>("ALL");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function create(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const room = await api<{ code: string }>("/api/rooms", {
        kind,
        rounds: Number(rounds),
        seconds: Number(seconds),
        ...(kind === "online" ? { hostName: name ?? profile?.name } : {}),
        ...(cluster === "ALL" ? {} : { cluster }),
        names: kind === "pass" ? names.map((entry) => entry.trim()).filter(Boolean) : [],
      });
      router.push(`/party/${room.code}`);
    } catch (caught) {
      setError(messageOf(caught));
      setBusy(false);
    }
  }

  return (
    <div className="pt-4 lg:pt-10">
      <h1 className="display text-4xl sm:text-6xl">Glass Party</h1>
      <p className="mt-4 max-w-prose text-lg text-mist">
        Same prompt, same clock. If two players give the same answer, both lose half their points for the round.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <form onSubmit={create} className="space-y-8">
          <h2 className="text-2xl font-bold">Create a room</h2>
          <Choice legend="How are you playing?" value={kind} onChange={setKind} options={KINDS} className="sm:grid-cols-3" />

          {kind === "online" && (
            <div className="max-w-sm">
              <label htmlFor="host-name" className="mb-2 block font-semibold">Your name</label>
              <input id="host-name" value={name ?? profile?.name ?? ""} onChange={(event) => setName(event.target.value)} maxLength={20} className="field" />
            </div>
          )}
          {kind === "pass" && <SeatList names={names} onChange={setNames} />}

          <div className="grid gap-6 sm:grid-cols-2">
            <Choice legend="Rounds" value={rounds} onChange={setRounds} className="grid-cols-3" options={["3", "5", "7"].map((value) => ({ value, label: value }))} />
            <Choice legend="Seconds per round" value={seconds} onChange={setSeconds} className="grid-cols-3" options={["20", "30", "45"].map((value) => ({ value, label: value }))} />
          </div>
          <ClusterPicker value={cluster} onChange={setCluster} allowAll />
          {error && <Notice message={error} />}
          <Button type="submit" disabled={busy} className="text-lg">Create room</Button>
        </form>

        <form
          className="panel order-first h-fit p-6 lg:order-none"
          onSubmit={(event) => {
            event.preventDefault();
            if (code.length === 5) router.push(`/party/${code}`);
          }}
        >
          <h2 className="text-2xl font-bold">Join a room</h2>
          <label htmlFor="code" className="mt-3 mb-2 block text-mist">Enter the 5-character code</label>
          <input
            id="code" value={code} onChange={(event) => setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5))}
            autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="K7RWX" className="field numeral text-center text-3xl tracking-[0.2em]!"
          />
          <Button type="submit" look="royal" disabled={code.length !== 5} className="mt-4 w-full">Join</Button>
        </form>
      </div>
    </div>
  );
}

function SeatList({ names, onChange }: { names: string[]; onChange: (names: string[]) => void }) {
  return (
    <fieldset className="max-w-sm">
      <legend className="mb-2 font-semibold">Players, in turn order</legend>
      <div className="space-y-2">
        {names.map((name, index) => (
          <div key={index} className="flex gap-2">
            <input
              value={name} aria-label={`Player ${index + 1}`} placeholder={`Player ${index + 1}`} maxLength={20} className="field"
              onChange={(event) => onChange(names.map((old, i) => (i === index ? event.target.value : old)))}
            />
            {names.length > 2 && (
              <button type="button" aria-label={`Remove player ${index + 1}`} onClick={() => onChange(names.filter((_, i) => i !== index))} className="grid size-12 shrink-0 place-items-center rounded hover:bg-ice/5">
                <X aria-hidden="true" className="size-5" />
              </button>
            )}
          </div>
        ))}
      </div>
      {names.length < 10 && (
        <Button look="quiet" className="mt-3" onClick={() => onChange([...names, ""])}><Plus aria-hidden="true" className="size-4" /> Add player</Button>
      )}
    </fieldset>
  );
}
