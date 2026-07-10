import type { CertificateEntry } from "@/lib/types";
import { Icon } from "./icon";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "YYYY-MM" → "Mar 2026"; anything else passes through; empty stays empty. */
function formatDate(value?: string): string {
  if (!value) return "";
  const match = /^(\d{4})-(\d{2})/.exec(value);
  if (!match) return value;
  return `${MONTHS[parseInt(match[2], 10) - 1]} ${match[1]}`;
}

/** Compact certificate card (§8): issuer-initial block, name, org, optional
    date + "View Credential →". Empty fields are hidden — never invented. */
export function CertificateCard({ certificate }: { certificate: CertificateEntry }) {
  const { title, issuer, date, credentialUrl } = certificate;
  const initial = (issuer || title || "?").trim().charAt(0).toUpperCase();
  const formatted = formatDate(date);

  return (
    <article className="flex items-start gap-4 rounded-lg border border-hairline bg-canvas p-6 transition-shadow hover:shadow-card-hover">
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-soft font-mono text-lg font-medium text-primary-deep"
      >
        {initial}
      </span>
      <div className="flex min-w-0 flex-col gap-1.5">
        <h3 className="text-card-title font-semibold text-ink [text-wrap:balance]">{title}</h3>
        <span className="text-body-sm text-ink-mute">
          {issuer}
          {formatted ? <span className="text-ink-faint"> · {formatted}</span> : null}
        </span>
        {credentialUrl ? (
          <a
            href={credentialUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-primary-deep hover:text-primary"
          >
            View Credential <Icon name="arrow-up-right" size={13} />
          </a>
        ) : null}
      </div>
    </article>
  );
}
