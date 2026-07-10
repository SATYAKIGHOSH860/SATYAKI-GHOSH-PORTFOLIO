import type { ReactNode } from "react";

/** Teal-tint pill for skill names — the sanctioned fully-rounded exception. */
export function SkillPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full bg-primary-soft px-[18px] py-[9px] text-sm font-medium text-ink">
      {children}
    </span>
  );
}

/** Neutral hairline badge (4px radius) for project tech tags — never teal. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-sm border border-hairline bg-canvas-soft px-2.5 py-1 text-caption font-medium text-ink-mute">
      {children}
    </span>
  );
}
