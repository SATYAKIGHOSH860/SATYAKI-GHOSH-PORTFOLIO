import Image from "next/image";
import type { ProjectEntry } from "@/lib/types";
import { Icon } from "./icon";
import { Tag } from "./pills";

/** Project card (§8): 16:9 screenshot slot → title → description → tech tags →
    "View Project →" + GitHub icon. Flat hairline card; shadow on hover only.
    Empty `screenshot` renders a clean labeled placeholder with identical
    layout/aspect-ratio — replace by dropping a file in /public/projects and
    setting the frontmatter path; no code changes. */
export function ProjectCard({ project }: { project: ProjectEntry }) {
  const { title, description, tags = [], screenshot, liveUrl, githubUrl } = project;
  const projectHref = liveUrl || githubUrl;
  const linkLabel = liveUrl ? "View Project" : "View Code";

  return (
    <article className="flex flex-col rounded-lg border border-hairline bg-canvas p-4 transition-shadow hover:shadow-card-hover">
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-md border border-hairline bg-canvas-soft">
        {screenshot ? (
          <Image
            src={screenshot}
            alt={`${title} screenshot`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-mono text-code text-ink-faint">
              <span className="text-primary">[</span> screenshot <span className="text-primary">]</span>
            </span>
            <span className="text-caption text-ink-faint">replace via content file</span>
          </div>
        )}
      </div>

      <div className="flex grow flex-col gap-3 px-2 pb-2 pt-5">
        <h3 className="text-card-title font-semibold text-ink">{title}</h3>
        <p className="text-body-sm text-ink-secondary [text-wrap:pretty]">{description}</p>
        {tags.length ? (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        ) : null}
        {projectHref || githubUrl ? (
          <div className="mt-auto flex items-center justify-between pt-2">
            {projectHref ? (
              <a
                href={projectHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-deep hover:text-primary"
              >
                {linkLabel} <Icon name="arrow-right" size={15} />
              </a>
            ) : (
              <span></span>
            )}
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} on GitHub`}
                className="p-1 text-ink-mute hover:text-ink"
              >
                <Icon name="github" size={18} />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
