"use client";

import { useState } from "react";
import { api, messageOf } from "@/lib/api";
import type { Profile } from "@/lib/dto";
import { useProfile } from "./Providers";
import { Button } from "./ui/Button";

export function NameForm({ initial }: { initial: string }) {
  const { setProfile } = useProfile();
  const [name, setName] = useState(initial);
  const [status, setStatus] = useState<string | null>(null);
  return (
    <form
      className="max-w-md"
      onSubmit={async (event) => {
        event.preventDefault();
        try {
          setProfile(await api<Profile>("/api/me", { name }, "PATCH"));
          setStatus("Saved.");
        } catch (error) {
          setStatus(messageOf(error));
        }
      }}
    >
      <label htmlFor="name" className="font-semibold">Display name</label>
      <div className="mt-2 flex gap-3">
        <input id="name" value={name} onChange={(event) => setName(event.target.value)} maxLength={20} autoComplete="nickname" className="field" />
        <Button type="submit" look="royal">Save</Button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-mist">{status ?? "Shown on the leaderboard and in rooms. A nickname is fine."}</p>
    </form>
  );
}
