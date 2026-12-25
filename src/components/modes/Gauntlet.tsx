"use client";

import { useState } from "react";
import type { Track } from "@/lib/dto";
import { RoundGame } from "../game/RoundGame";
import { Choice } from "../ui/Choice";
import { ModeIntro } from "../ui/ModeIntro";
import { ClusterPicker, type ClusterChoice } from "./ClusterPicker";

export function Gauntlet() {
  const [cluster, setCluster] = useState<ClusterChoice>("MK");
  const [track, setTrack] = useState<Track>("hs");
  return (
    <RoundGame
      mode="gauntlet"
      setup={(start, busy) => (
        <ModeIntro
          title="Cluster Gauntlet" busy={busy} action="Enter the gauntlet"
          lead="Seven rounds that never leave your event's cluster."
          onStart={() => cluster !== "ALL" && start({ mode: "gauntlet", cluster, track })}
          rules={[
            ["Same scoring as the Daily", "20 seconds, three tries, streak bonuses and all."],
            ["High school track", "Core prompts at the level of district and state exams."],
            ["Collegiate track", "Always includes the cluster's advanced prompts."],
            ["Clear all seven", "Finish every cluster to unlock the All-Cluster badge."],
          ]}
        >
          <Choice
            legend="Track" value={track} onChange={setTrack} className="grid-cols-2"
            options={[{ value: "hs", label: "High school" }, { value: "collegiate", label: "Collegiate" }]}
          />
          <ClusterPicker value={cluster} onChange={setCluster} />
        </ModeIntro>
      )}
    />
  );
}
