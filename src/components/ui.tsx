import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon } from "./icons";
import { Reveal } from "./reveal";

/*
 * Primer Brand Button (medium): min-height 48px, radius 8px, label 16px/550.
 * On the dark canvas: primary = white bg + black text; accent = #08872b;
 * secondary = transparent with a translucent white border.
 */

type Variant = "primary" | "accent" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-brand-md min-h-12 px-7 py-1.5 type-ui fw-medium-brand cursor-pointer select-none appearance-none no-underline transition-colors duration-100 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-canvas border border-fg hover:bg-fg-muted hover:border-fg-muted active:shadow-[inset_0_1px_0_0_#a4aea6]",
  accent:
    "bg-green-emphasis text-white border border-green-emphasis hover:bg-[#0fbf3e] hover:border-[#0d6731] active:bg-green-emphasis",
  secondary:
    "bg-transparent text-fg border border-[#ffffff29] hover:border-[#ffffff52] active:border-[#ffffff52]",
  ghost: "bg-transparent text-fg border border-transparent hover:bg-[#ffffff0d]",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  external,
  ...rest
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = buttonClass(variant, className);
  if (external || href.startsWith("http") || href.startsWith("#")) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

/**
 * Centered section heading used across the homepage
 * (`.lp-SectionIntro`): an h2 plus optional description, revealed on scroll.
 */
export function SectionIntro({
  heading,
  description,
  className = "",
}: {
  heading: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto max-w-3xl pb-16 text-center md:pb-20 ${className}`.trim()}
    >
      <Reveal as="h2" className="type-h2 mx-auto max-w-[32ch] text-fg">
        {heading}
      </Reveal>
      {description ? (
        <Reveal delay={100}>
          <p className="mx-auto mt-4 max-w-[58ch] type-body text-fg-muted [color:#ffffffd9]">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/**
 * Primer Brand Link: accent color with an animated underline that scales in
 * from the left on hover, plus an optional trailing arrow.
 */
export function CtaLink({
  href,
  children,
  className = "",
  arrow = true,
  external,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
  external?: boolean;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const label = <span className="relative">{children}</span>;
  const arrowEl = arrow ? (
    <ArrowRightIcon className="relative shrink-0" size={16} />
  ) : null;
  const cls =
    "group relative inline-flex items-center gap-1.5 text-link no-underline cursor-pointer".concat(
      className ? ` ${className}` : "",
    );
  const content = (
    <>
      <span
        className="absolute left-0 bottom-[-0.15em] h-px w-[calc(100%-24px)] border-b border-current origin-left scale-x-0 transition-transform duration-100 ease-in-out group-hover:scale-x-100 group-active:scale-x-100"
        aria-hidden="true"
      />
      {label}
      {arrowEl}
    </>
  );
  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}
