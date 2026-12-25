import { CLUSTERS } from "@/lib/clusters";
import type { Profile } from "@/lib/dto";

/** Average points per answer in each cluster, out of 100. One hue: length carries the value. */
export function MasteryBars({ mastery, title, note }: { mastery: Profile["mastery"]; title: string; note: string }) {
  return (
    <section>
      <h3 className="font-bold">{title}</h3>
      <p className="text-sm text-mist">{note}</p>
      <ul className="mt-4 space-y-3">
        {mastery.map(({ cluster, average, rounds }) => (
          <li key={cluster} className="grid grid-cols-[8.5rem_1fr_2.25rem] items-center gap-3 text-sm" title={`${rounds} ${rounds === 1 ? "answer" : "answers"}`}>
            <span className={rounds ? "" : "text-mist"}>{CLUSTERS[cluster].short}</span>
            <span className="h-3 rounded-r bg-ridge/70">
              <span className="block h-full rounded-r bg-cyan" style={{ width: `${average}%` }} />
            </span>
            <span className="numeral text-right">{rounds ? average : "–"}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
