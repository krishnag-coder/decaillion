"use client";

import { BADGES } from "@/lib/badges";
import { RANKS, rankFor } from "@/lib/scoring";
import { NameForm } from "./NameForm";
import { useProfile } from "./Providers";
import { BadgeTile } from "./score/BadgeTile";
import { MasteryBars } from "./score/MasteryBars";
import { RankBar } from "./score/RankBar";
import { Notice } from "./ui/Notice";

export function ProfileView() {
  const { profile, error, refresh } = useProfile();
  if (error) return <Notice message={error} onRetry={() => void refresh()} />;
  if (!profile) return <p className="pt-10 text-mist">Loading your profile…</p>;
  const rank = rankFor(profile.xp);
  const stats: [string, number][] = [
    ["XP", profile.xp], ["Day streak", profile.dailyStreak], ["Best streak", profile.bestStreak], ["Games finished", profile.gamesPlayed],
  ];
  return (
    <div className="space-y-14 pt-4 lg:pt-8">
      <section>
        <h1 className="display text-4xl break-words sm:text-6xl">{profile.name}</h1>
        <dl className="mt-6 flex flex-wrap gap-x-12 gap-y-4">
          {stats.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-mist">{label}</dt>
              <dd className="numeral text-3xl">{value.toLocaleString("en-US")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="grid gap-14 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-xl font-bold">Rank</h2>
          <RankBar before={profile.xp} after={profile.xp} />
          <ol className="mt-6 space-y-2">
            {RANKS.map((entry, index) => (
              <li key={entry.at} aria-current={index + 1 === rank.level ? "step" : undefined} className={`flex justify-between ${index + 1 === rank.level ? "font-bold" : index + 1 < rank.level ? "" : "text-mist"}`}>
                <span>{index + 1}. {entry.label}</span>
                <span className="numeral">{entry.at.toLocaleString("en-US")} XP</span>
              </li>
            ))}
          </ol>
        </section>
        <MasteryBars mastery={profile.mastery} title="Cluster mastery" note="Average points per answer across Daily, Gauntlet and Study, out of 100" />
      </div>
      <section>
        <h2 className="text-xl font-bold">Badges</h2>
        <p className="mt-1 text-sm text-mist">{profile.badges.length} of {BADGES.length} unlocked</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BADGES.map((badge) => <BadgeTile key={badge.id} badge={badge} unlocked={profile.badges.includes(badge.id)} />)}
        </ul>
      </section>
      <NameForm initial={profile.name} />
    </div>
  );
}
