import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "secondary-dark" | "ghost";
type Size = "md" | "sm";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-deep border border-transparent",
  secondary: "bg-canvas text-ink border border-hairline-strong hover:bg-canvas-soft",
  "secondary-dark": "bg-transparent text-white border border-white/20 hover:bg-surface-dark-elevated",
  ghost: "bg-transparent text-ink-secondary border border-transparent hover:bg-canvas-soft hover:text-ink",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "h-11 px-5", /* 44px touch target */
  sm: "h-[38px] px-4",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  download?: boolean | string;
  external?: boolean;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  className?: string;
  ariaLabel?: string;
}

/** The system's flat CTA — teal `primary` is the ONE filled button per screen.
    Renders an anchor; all portfolio CTAs are links (§8). 8px radius, never pill. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  download,
  external,
  icon,
  iconPosition = "end",
  className = "",
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-button-md font-semibold transition-colors ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {iconPosition === "start" ? icon : null}
      <span>{children}</span>
      {iconPosition === "end" ? icon : null}
    </a>
  );
}
