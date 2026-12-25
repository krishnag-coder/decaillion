import type { ReactNode } from "react";
import { Button } from "./Button";

interface ModeIntroProps {
  title: string;
  lead: string;
  rules: [term: string, detail: string][];
  action: string;
  busy: boolean;
  onStart: () => void;
  children?: ReactNode;
}

export function ModeIntro({ title, lead, rules, action, busy, onStart, children }: ModeIntroProps) {
  return (
    <div className="grid gap-10 pt-4 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pt-10">
      <div>
        <h1 className="display text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-prose text-lg text-mist">{lead}</p>
        {children && <div className="mt-8 space-y-7">{children}</div>}
        <Button onClick={onStart} disabled={busy} className="mt-9 text-lg">{action}</Button>
      </div>
      <dl className="panel h-fit divide-y divide-ice/10 px-6">
        {rules.map(([term, detail]) => (
          <div key={term} className="py-4">
            <dt className="font-bold">{term}</dt>
            <dd className="mt-0.5 text-mist">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
