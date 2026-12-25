"use client";

import { Flame, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { rankFor } from "@/lib/scoring";
import { isMuted, onMuteChange, setMuted } from "@/lib/sound";
import { useProfile } from "./Providers";
import { Gem } from "./ui/Gem";

export function Header() {
  const { profile } = useProfile();
  const muted = useSyncExternalStore(onMuteChange, isMuted, () => false);
  const rank = profile ? rankFor(profile.xp) : null;
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
      <Link href="/" className="display flex items-center gap-2.5 text-lg sm:text-xl">
        <Gem className="h-5 w-6" />
        DECAILLION
      </Link>
      <div className="flex items-center gap-1 sm:gap-3">
        {profile && rank && (
          <Link href="/profile" className="flex min-h-11 items-center gap-3 rounded px-2 text-sm hover:bg-ice/5">
            <span className="flex items-center gap-1" title="Daily streak">
              <Flame aria-hidden="true" className={`size-4 ${profile.dailyStreak ? "text-gold" : "text-mist"}`} />
              <span className="numeral">{profile.dailyStreak}</span>
              <span className="sr-only">day streak</span>
            </span>
            <span className="hidden sm:inline">{rank.label}</span>
            <span className="sm:hidden">Profile</span>
          </Link>
        )}
        <button
          type="button" aria-pressed={muted} aria-label="Mute sound" onClick={() => setMuted(!muted)}
          className="grid size-11 place-items-center rounded hover:bg-ice/5"
        >
          {muted ? <VolumeX aria-hidden="true" className="size-5 text-mist" /> : <Volume2 aria-hidden="true" className="size-5" />}
        </button>
      </div>
    </header>
  );
}
