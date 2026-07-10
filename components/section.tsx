import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  band?: boolean;
  children: ReactNode;
}

/** Light section wrapper: 1200px container, 96→64→40px vertical padding,
    optional canvas-soft band with hairline top/bottom. scroll-mt offsets the
    sticky 64px nav for anchor jumps. */
export function Section({ id, label, band = false, children }: SectionProps) {
  return (
    <section
      id={id}
      data-screen-label={label}
      className={`scroll-mt-16 py-10 md:py-16 lg:py-24 ${
        band ? "border-y border-hairline bg-canvas-soft" : "bg-canvas"
      }`}
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">{children}</div>
    </section>
  );
}
