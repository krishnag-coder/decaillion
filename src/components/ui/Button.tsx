import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const STYLES = {
  primary: "cut bg-cyan text-abyss font-bold hover:bg-[#3cd0ee] disabled:bg-ridge disabled:text-mist",
  royal: "cut bg-royal text-white font-semibold hover:bg-royal-lit disabled:bg-ridge disabled:text-mist",
  quiet: "rounded border border-ice/25 text-ice font-medium hover:border-ice/60 hover:bg-ice/5 disabled:opacity-50",
} as const;

type Look = keyof typeof STYLES;
const classes = (look: Look, extra = "") =>
  `inline-flex min-h-11 items-center justify-center gap-2 px-6 py-2.5 transition-colors disabled:cursor-not-allowed ${STYLES[look]} ${extra}`;

export function Button({ look = "primary", className, ...props }: ComponentProps<"button"> & { look?: Look }) {
  return <button type="button" {...props} className={classes(look, className)} />;
}

export function ButtonLink({ look = "primary", className, href, children }: { look?: Look; className?: string; href: string; children: ReactNode }) {
  return <Link href={href} className={classes(look, className)}>{children}</Link>;
}
