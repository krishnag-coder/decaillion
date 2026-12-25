"use client";

import { useState } from "react";
import { messageOf } from "@/lib/api";
import { useProfile } from "../Providers";
import { Button } from "../ui/Button";

export function JoinForm({ code, onJoin }: { code: string; onJoin: (name: string) => Promise<void> }) {
  const { profile } = useProfile();
  const [name, setName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="mx-auto max-w-md pt-10"
      onSubmit={async (event) => {
        event.preventDefault();
        setBusy(true);
        try {
          await onJoin(name ?? profile?.name ?? "");
        } catch (caught) {
          setError(messageOf(caught));
          setBusy(false);
        }
      }}
    >
      <h1 className="display text-4xl">Join room {code}</h1>
      <label htmlFor="join-name" className="mt-8 mb-2 block font-semibold">Your name</label>
      <input id="join-name" value={name ?? profile?.name ?? ""} onChange={(event) => setName(event.target.value)} maxLength={20} autoComplete="nickname" className="field text-lg" />
      <p role="alert" className="mt-2 min-h-6 text-sm text-coral">{error}</p>
      <Button type="submit" disabled={busy} className="mt-2 w-full">Join the party</Button>
    </form>
  );
}
