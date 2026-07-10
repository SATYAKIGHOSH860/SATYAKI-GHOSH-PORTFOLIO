interface BrandMarkProps {
  label: string;
  onDark?: boolean;
  href?: string;
}

/** Wordmark lockup: 10px teal accent square + name in type. No logo exists —
    never substitute a drawn mark (readme: ICONOGRAPHY). */
export function BrandMark({ label, onDark = false, href = "#top" }: BrandMarkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2.5 text-lg font-bold tracking-tight ${
        onDark ? "text-white" : "text-ink"
      }`}
    >
      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-primary"></span>
      {label}
    </a>
  );
}
