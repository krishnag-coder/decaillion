"use client";

import { useId, type ReactNode } from "react";

interface Option<T extends string> {
  value: T;
  label: ReactNode;
  hint?: ReactNode;
}

/** Radio group drawn as tiles, with native keyboard behavior. */
export function Choice<T extends string>({ legend, options, value, onChange, className = "" }: {
  legend: string; options: Option<T>[]; value: T; onChange: (value: T) => void; className?: string;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className={`grid gap-2 ${className}`}>
        {options.map((option) => (
          <label
            key={option.value}
            className="panel flex cursor-pointer flex-col justify-center px-4 py-3 transition-colors hover:border-ice/40 has-checked:border-cyan has-checked:bg-royal/45 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan"
          >
            <input
              type="radio" name={name} value={option.value} checked={value === option.value}
              onChange={() => onChange(option.value)} className="sr-only"
            />
            <span className="font-semibold">{option.label}</span>
            {option.hint && <span className="text-sm text-mist">{option.hint}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Toggle({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-6 py-2">
      <span>
        <span className="font-semibold">{label}</span>
        {hint && <span className="block text-sm text-mist">{hint}</span>}
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={(event) => onChange(event.target.checked)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-7 w-12 shrink-0 rounded-full bg-ridge transition-colors after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-ice after:transition-transform peer-checked:bg-royal-lit peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan"
      />
    </label>
  );
}
