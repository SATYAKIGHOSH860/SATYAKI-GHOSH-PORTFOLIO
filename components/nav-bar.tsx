"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "./brand-mark";
import { ButtonLink } from "./button-link";
import { Icon } from "./icon";

export interface NavLink {
  label: string;
  href: string;
}

interface NavBarProps {
  brand: string;
  links: NavLink[];
  resumeUrl: string;
}

/** Sticky light nav (§8): wordmark left, section anchors center, teal Resume
    button right. Hairline border always; soft shadow once scrolled; hamburger
    below md (768px). Scroll-spy highlights the section in view. */
export function NavBar({ brand, links, resumeUrl }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    links.forEach((link) => {
      const el = document.getElementById(link.href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [links]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-hairline bg-canvas transition-shadow ${
        scrolled ? "shadow-nav-scrolled" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between gap-6 px-4 sm:px-6">
        <BrandMark label={brand} />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors hover:text-ink ${
                active === link.href
                  ? "text-ink shadow-[inset_0_-2px_0_#14B8A6]"
                  : "text-ink-secondary"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <ButtonLink href={resumeUrl} size="sm" download>
              Resume
            </ButtonLink>
          </div>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ink md:hidden"
          >
            <Icon name={open ? "x" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Primary"
          className="flex flex-col gap-1 border-t border-hairline bg-canvas px-4 pb-6 pt-3 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-md px-2 py-3.5 text-base font-medium text-ink-secondary hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <ButtonLink href={resumeUrl} download className="w-full">
              Resume
            </ButtonLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
