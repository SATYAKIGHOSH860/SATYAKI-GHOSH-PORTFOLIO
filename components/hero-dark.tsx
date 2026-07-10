import { ButtonLink } from "./button-link";
import { Icon } from "./icon";

const FALLBACK_LINES = ["$ python train.py", "Epoch 50/50 · training complete", "✓ model saved"];

function lineTone(line: string): string {
  if (line.startsWith("✓") || line.startsWith("→")) return "text-primary";
  if (line.startsWith("$")) return "text-white/90";
  return "text-on-dark-mute";
}

/** Dark terminal accent panel — the monospace touch that signals technical
    identity (§2). Lines come from profile.json `terminal`. */
export function CodePanel({ title, lines }: { title: string; lines?: string[] }) {
  const rendered = lines && lines.length ? lines : FALLBACK_LINES;
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-surface-dark-elevated">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden="true" className="h-2 w-2 rounded-full bg-white/15"></span>
        ))}
        <span className="ml-2 font-mono text-xs text-white/45">{title}</span>
      </div>
      <pre className="overflow-x-auto px-4 py-5 font-mono text-code">
        {rendered.map((line, i) => (
          <div key={i} className={lineTone(line)}>
            {line.startsWith("$") ? (
              <>
                <span className="text-primary">$</span>
                {line.slice(1)}
              </>
            ) : (
              line
            )}
          </div>
        ))}
      </pre>
    </div>
  );
}

interface HeroDarkProps {
  name: string;
  tagline: string;
  intro: string;
  resumeUrl: string;
  terminal?: string[];
}

/** Dark hero bookend (§8): 56→40→32px name, teal tagline line, intro, one
    filled CTA + one hairline CTA, terminal accent. Body sections stay light. */
export function HeroDark({ name, tagline, intro, resumeUrl, terminal }: HeroDarkProps) {
  return (
    <section data-screen-label="Hero" className="bg-surface-dark py-16 text-white md:py-24">
      <div className="mx-auto grid max-w-container items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[40px] lg:text-display-xl">
            {name}
            <span className="mt-2 block text-[0.72em] text-primary [text-wrap:balance]">{tagline}</span>
          </h1>
          <p className="max-w-[540px] text-body-lg text-on-dark-mute [text-wrap:pretty]">{intro}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#projects">View Projects</ButtonLink>
            <ButtonLink
              href={resumeUrl}
              variant="secondary-dark"
              download
              icon={<Icon name="download" size={16} />}
            >
              Download Résumé
            </ButtonLink>
          </div>
        </div>
        <CodePanel title="satyaki@ml ~ train" lines={terminal} />
      </div>
    </section>
  );
}
