"use client";

import { ArrowRight, BookOpen, Layers, Shuffle, Users, Zap, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { LeaderboardRow } from "@/lib/dto";
import { DAILY_ROUNDS, TIER_IDS, TIERS } from "@/lib/scoring";
import { DescentMeter } from "./game/DescentMeter";
import { useProfile } from "./Providers";
import { ButtonLink } from "./ui/Button";
import { Gem } from "./ui/Gem";
import { Notice } from "./ui/Notice";

const MODES: { href: string; name: string; text: string; icon: LucideIcon }[] = [
  { href: "/blitz", name: "Boardroom Rapid-Fire", text: "45 seconds, one broad prompt, as many answers as you can stack", icon: Zap },
  { href: "/reverse", name: "Un-DECAillion", text: "You get the answer. Write the prompt that makes it rare", icon: Shuffle },
  { href: "/gauntlet", name: "Cluster Gauntlet", text: "Seven rounds in one cluster, high school or collegiate", icon: Layers },
  { href: "/party", name: "Glass Party", text: "Duel a friend, or put the whole chapter on the projector", icon: Users },
  { href: "/study", name: "Endless Study Dive", text: "No limit, optional clock, definitions after every question", icon: BookOpen },
];

export function Home() {
  const { profile, error, refresh } = useProfile();
  const daily = profile?.daily;
  const action = daily?.status === "complete" ? "See today's scorecard" : daily?.status === "active" ? "Resume today's dive" : "Start today's dive";

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_15rem] lg:gap-20">
      <div>
        <section className="pt-4 sm:pt-10">
          <h1 className="display text-5xl sm:text-7xl">Any right answer scores. Rare ones win glass.</h1>
          <p className="mt-6 max-w-xl text-lg text-[#c4d6ec]">
            Seven DECA prompts a day, the same for everyone. You have 20 seconds each to find an answer nobody else will think of.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <ButtonLink href="/daily" className="text-lg">{action} <ArrowRight aria-hidden="true" className="size-5" /></ButtonLink>
            {daily?.status === "complete" && <p className="text-mist"><span className="numeral text-xl text-ice">{daily.score}</span> points today</p>}
          </div>
          {error && <div className="mt-6"><Notice message={error} onRetry={() => void refresh()} /></div>}
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-bold">More ways to dive</h2>
          <ul className="mt-4 border-t border-ice/12">
            {MODES.map(({ href, name, text, icon: Icon }) => (
              <li key={href} className="border-b border-ice/12">
                <Link href={href} className="group flex items-center gap-5 py-4 transition-colors hover:bg-royal/25 sm:px-3">
                  <Icon aria-hidden="true" className="size-6 shrink-0 text-cyan" />
                  <span className="flex-1">
                    <span className="text-lg font-bold">{name}</span>
                    <span className="block text-mist">{text}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-mist transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <Tiers />
          <Leaderboard />
        </div>
      </div>
      <DescentMeter score={daily?.score ?? 0} className="hidden lg:block" />
    </div>
  );
}

function Tiers() {
  return (
    <section>
      <h2 className="text-xl font-bold">What an answer is worth</h2>
      <p className="mt-1 text-sm text-mist">Set by the share of players who give it. Shares start as our estimates and shift with every real answer.</p>
      <ul className="mt-4 space-y-2.5">
        {TIER_IDS.filter((id) => id !== "MISS").map((id) => (
          <li key={id} className="flex items-center gap-3">
            <Gem className="h-4.5 w-5" color={TIERS[id].color} />
            <span className="flex-1">{TIERS[id].label}</span>
            <span className="numeral">{TIERS[id].points}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Leaderboard() {
  const [rows, setRows] = useState<LeaderboardRow[] | null>(null);
  useEffect(() => {
    api<LeaderboardRow[]>("/api/leaderboard").then(setRows, () => setRows([]));
  }, []);
  return (
    <section>
      <h2 className="text-xl font-bold">Today&apos;s deepest dives</h2>
      <p className="mt-1 text-sm text-mist">Everyone who finished all {DAILY_ROUNDS} prompts on this server</p>
      {rows?.length === 0 && <p className="mt-4">Nobody has finished today&apos;s dive yet. The top spot is open.</p>}
      <ol className="mt-4 space-y-2.5">
        {rows?.slice(0, 8).map((row, index) => (
          <li key={index} className={`flex gap-3 ${row.isYou ? "font-bold" : ""}`}>
            <span className="numeral w-6 text-mist">{row.rank}</span>
            <span className="min-w-0 flex-1 truncate">{row.name}{row.isYou && " (you)"}</span>
            <span className="numeral">{row.score}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
