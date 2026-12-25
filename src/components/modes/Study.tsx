"use client";

import { useState } from "react";
import { RoundGame } from "../game/RoundGame";
import { Toggle } from "../ui/Choice";
import { ModeIntro } from "../ui/ModeIntro";
import { ClusterPicker, type ClusterChoice } from "./ClusterPicker";

export function Study() {
  const [cluster, setCluster] = useState<ClusterChoice>("ALL");
  const [timed, setTimed] = useState(false);
  return (
    <RoundGame
      mode="study"
      setup={(start, busy) => (
        <ModeIntro
          title="Endless Study Dive" busy={busy} action="Start studying"
          lead="Prompts keep coming until you end the session. Use it to prepare for District, SCDC and ICDC exams."
          onStart={() => start({ mode: "study", timed, ...(cluster === "ALL" ? {} : { cluster }) })}
          rules={[
            ["Study review", "After each answer, compare the five most common answers with five rare ones, all with definitions."],
            ["New first", "Prompts you haven't seen lately come up first."],
            ["Lower XP", "Study earns a quarter of normal XP and no streak bonuses."],
          ]}
        >
          <Toggle label="20-second clock" hint="Practice under exam-style pressure" checked={timed} onChange={setTimed} />
          <ClusterPicker value={cluster} onChange={setCluster} allowAll />
        </ModeIntro>
      )}
    />
  );
}
