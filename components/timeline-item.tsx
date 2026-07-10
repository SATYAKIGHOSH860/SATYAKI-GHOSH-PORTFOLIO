interface TimelineItemProps {
  title: string;
  subtitle: string;
  period: string;
  detail?: string;
  isLast?: boolean;
}

/** Education/experience row (§8): teal ringed dot, hairline connector, period
    caption, degree/role, institution, optional mono detail (CGPA). */
export function TimelineItem({ title, subtitle, period, detail, isLast = false }: TimelineItemProps) {
  return (
    <div className="grid grid-cols-[24px_1fr] gap-x-4">
      <div className="flex flex-col items-center">
        <span
          aria-hidden="true"
          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary shadow-[0_0_0_4px_#CCFBF1]"
        ></span>
        {!isLast ? <span aria-hidden="true" className="mt-2 w-px grow bg-hairline"></span> : null}
      </div>
      <div className={`flex flex-col gap-1.5 ${isLast ? "" : "pb-8"}`}>
        <span className="text-caption font-medium uppercase tracking-[0.08em] text-ink-mute">{period}</span>
        <h3 className="text-heading-md font-semibold text-ink">{title}</h3>
        <span className="text-body-md text-ink-secondary">{subtitle}</span>
        {detail ? <span className="mt-0.5 font-mono text-[13px] text-ink-mute">{detail}</span> : null}
      </div>
    </div>
  );
}
