/** Generic brilliant-cut gem. Our own drawing; not DECA's logo. */
export function Gem({ className, color }: { className?: string | undefined; color?: string | undefined }) {
  const base = color ?? "#00529B";
  return (
    <svg viewBox="0 0 24 22" className={className} aria-hidden="true">
      <path d="M5 1h14l5 7-12 13L0 8z" fill={base} />
      <path d="M5 1l3 7H0zM19 1l-3 7h8z" fill="#fff" opacity=".35" />
      <path d="M8 8h8l-4 13z" fill="#fff" opacity=".28" />
      <path d="M5 1h14l-3 7H8z" fill="#fff" opacity=".7" />
    </svg>
  );
}
