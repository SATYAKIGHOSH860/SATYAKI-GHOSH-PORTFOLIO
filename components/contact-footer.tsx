import type { Profile } from "@/lib/types";
import { BrandMark } from "./brand-mark";
import { ButtonLink } from "./button-link";
import { Icon, type IconName } from "./icon";
import { SectionHeading } from "./section-heading";
import type { NavLink } from "./nav-bar";

interface SocialLink {
  type: IconName;
  href: string;
  label: string;
}

/** Builds the social row from whatever links exist in profile.json. */
export function socialLinks(profile: Profile): SocialLink[] {
  return [
    profile.github ? { type: "github" as const, href: profile.github, label: "GitHub" } : null,
    profile.linkedin ? { type: "linkedin" as const, href: profile.linkedin, label: "LinkedIn" } : null,
    profile.hackerrank ? { type: "code" as const, href: profile.hackerrank, label: "HackerRank" } : null,
  ].filter((s): s is SocialLink => s !== null);
}

/** 44px hairline icon circle used on dark bands. */
function SocialIconLink({ type, href, label }: SocialLink) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-on-dark-mute transition-colors hover:border-white/40 hover:text-white"
    >
      <Icon name={type} size={19} />
    </a>
  );
}

/** Dark contact band (§8): bracket eyebrow, headline, teal email button,
    social icon circles. The page's closing CTA before the footer. */
export function ContactCta({ profile }: { profile: Profile }) {
  const socials = socialLinks(profile);
  return (
    <section id="contact" data-screen-label="Contact" className="scroll-mt-16 bg-surface-dark py-16 text-white md:py-24">
      <div className="mx-auto flex max-w-container flex-col items-center gap-6 px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something data-driven."
          lede={profile.status}
          onDark
          align="center"
        />
        {profile.email ? (
          <ButtonLink href={`mailto:${profile.email}`} icon={<Icon name="mail" size={16} />} iconPosition="start">
            {profile.email}
          </ButtonLink>
        ) : null}
        {socials.length ? (
          <div className="flex justify-center gap-3">
            {socials.map((s) => (
              <SocialIconLink key={s.label} {...s} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Dark footer bookend (§8): brand, quick links, socials, hairline copyright row. */
export function FooterDark({ profile, links }: { profile: Profile; links: NavLink[] }) {
  const socials = socialLinks(profile);
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-surface-dark pb-8 pt-12 text-white">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-8 pb-8">
          <div className="flex flex-col gap-3">
            <BrandMark label={profile.brand || profile.name} onDark />
            <span className="max-w-[300px] text-body-sm text-on-dark-mute">{profile.tagline}</span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-body-sm text-on-dark-mute transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          {socials.length ? (
            <div className="flex gap-3">
              {socials.map((s) => (
                <SocialIconLink key={s.label} {...s} />
              ))}
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6">
          <span className="text-caption text-white/50">
            © {year} {profile.name}. All rights reserved.
          </span>
          <span className="font-mono text-xs text-white/35">
            <span className="text-primary">[</span> content-driven · edit /content to update{" "}
            <span className="text-primary">]</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
