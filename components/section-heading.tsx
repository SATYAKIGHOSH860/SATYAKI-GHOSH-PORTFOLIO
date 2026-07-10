import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  onDark?: boolean;
  align?: "left" | "center";
}

/** Section opener (§8): teal [ ] bracket motif around an uppercase eyebrow,
    then the display-lg headline and optional lede. */
export function SectionHeading({ eyebrow, title, lede, onDark = false, align = "left" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={`mb-12 flex flex-col gap-4 ${centered ? "items-center text-center" : "items-start text-left"}`}
    >
      <div className="flex items-baseline gap-2 font-mono text-[13px]">
        <span aria-hidden="true" className="text-primary">
          [
        </span>
        <span
          className={`font-sans text-caption font-medium uppercase tracking-[0.08em] ${
            onDark ? "text-on-dark-mute" : "text-ink-mute"
          }`}
        >
          {eyebrow}
        </span>
        <span aria-hidden="true" className="text-primary">
          ]
        </span>
      </div>
      <h2
        className={`text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] [text-wrap:balance] sm:text-[34px] lg:text-display-lg ${
          onDark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lede ? (
        <p className={`max-w-[640px] text-body-lg ${onDark ? "text-on-dark-mute" : "text-ink-mute"}`}>
          {lede}
        </p>
      ) : null}
    </div>
  );
}
