import type { ReactNode } from "react";

/** Flat hairline card for the About bio (§8). */
export function AboutCard({ paragraphs }: { paragraphs: string | string[] }) {
  const items = Array.isArray(paragraphs) ? paragraphs : [paragraphs];
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-hairline bg-canvas p-8">
      {items.map((text, i) => (
        <p key={i} className="text-body-md text-ink-secondary [text-wrap:pretty]">
          {text}
        </p>
      ))}
    </div>
  );
}

/** Availability card — teal ringed dot + caption + general statement (§8).
    Copy must stay general; never name unconfirmed applications. */
export function StatusCard({ text, label = "Current status" }: { text: ReactNode; label?: string }) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-hairline bg-canvas px-6 py-5">
      <span
        aria-hidden="true"
        className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_0_4px_#CCFBF1]"
      ></span>
      <div className="flex flex-col gap-1">
        <span className="text-caption font-medium uppercase tracking-[0.08em] text-ink-mute">{label}</span>
        <p className="text-body-md text-ink">{text}</p>
      </div>
    </div>
  );
}
