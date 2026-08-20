import type { CSSProperties, ReactNode } from "react";

/**
 * Lightweight DOM/SVG primitives that stand in for the product screenshots on
 * the live homepage. They use GitHub UI's classic dark palette (#0d1117 / #161b22
 * / #30363d) so the mocks read as GitHub product UI against the pure-black page.
 */

export const UI_BORDER = "#30363d";
export const UI_BG = "#0d1117";
export const UI_BG_2 = "#161b22";
export const UI_TEXT = "#f0f6fc";
export const UI_MUTED = "#9198a1";

export function MockWindow({
  title,
  children,
  className = "",
  bodyClassName = "",
  style,
  tab = false,
}: {
  title?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  style?: CSSProperties;
  tab?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-brand-lg border text-left ${className}`}
      style={{ borderColor: UI_BORDER, background: UI_BG, ...style }}
    >
      <div
        className="flex items-center gap-2 border-b px-3 py-2"
        style={{ borderColor: UI_BORDER, background: UI_BG_2 }}
      >
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="block size-2.5 rounded-full" style={{ background: "#3fb950" }} />
          <i className="block size-2.5 rounded-full" style={{ background: "#d29922" }} />
          <i className="block size-2.5 rounded-full" style={{ background: "#f85149" }} />
        </span>
        {title ? (
          <span
            className={`type-meta truncate ${tab ? "px-2" : ""}`}
            style={{ color: UI_MUTED }}
          >
            {title}
          </span>
        ) : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

export function Bar({
  w,
  h = 6,
  color = "#3d444d",
  className = "",
  radius = 3,
}: {
  w: number | string;
  h?: number;
  color?: string;
  className?: string;
  radius?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 ${className}`}
      style={{ width: w, height: h, borderRadius: radius, background: color }}
    />
  );
}

/** A syntax-colored code line: gutter number + colored token bars. */
export function CodeLine({
  tokens,
  indent = 0,
}: {
  tokens: { w: number | string; c: string }[];
  indent?: number;
}) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap px-3">
      <span
        aria-hidden="true"
        className="w-4 shrink-0 text-right font-mono text-[10px] leading-5"
        style={{ color: "#484f58" }}
      >
        ·
      </span>
      <span className="flex gap-1.5 overflow-hidden" style={{ paddingLeft: indent * 12 }}>
        {tokens.map((t, i) => (
          <Bar key={i} w={t.w} h={7} color={t.c} radius={2} />
        ))}
      </span>
    </div>
  );
}

export const CODE_COLORS = {
  keyword: "#ff7b72",
  func: "#d2a8ff",
  string: "#a5d6ff",
  comment: "#8b949e",
  plain: "#c9d1d9",
  green: "#7ee787",
  orange: "#ffa657",
};

export function Avatar({
  label,
  color = "#1f6feb",
  size = 20,
}: {
  label: string;
  color?: string;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{
        width: size,
        height: size,
        background: color,
        color: "#fff",
        fontSize: size * 0.45,
        lineHeight: 1,
      }}
    >
      {label}
    </span>
  );
}

export function StatusDot({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-2 shrink-0 rounded-full"
      style={{ background: color }}
    />
  );
}

/** Glowing nebula used behind section-hero visuals (lp-SectionHero-glow). */
export function Glow({
  className = "",
  color = "rgba(166,101,249,0.35)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute blur-[60px] ${className}`}
      style={{ background: `radial-gradient(closest-side, ${color}, transparent 70%)` }}
    />
  );
}
