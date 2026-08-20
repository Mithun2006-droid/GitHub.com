"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  AutomateVisual,
  CodeVisual,
  CollaborateVisual,
  PlanVisual,
  SecureVisual,
} from "./carousel-visuals";
import { PlayIcon } from "./icons";

const SLIDES = [
  {
    id: "code",
    label: "Code",
    description:
      "Write, test, and fix code quickly with GitHub Copilot, from simple boilerplate to complex features.",
    alt: "A code editor using GitHub Copilot Chat, where the user requests Copilot to refactor duplicated logic and extract it into a reusable function.",
    Visual: CodeVisual,
  },
  {
    id: "plan",
    label: "Plan",
    description:
      "Organize everything from high-level roadmaps to everyday tasks, right next to your code.",
    alt: "A project management dashboard showing tasks grouped under project phase categories in a table layout with sub-issue progress bars.",
    Visual: PlanVisual,
  },
  {
    id: "collaborate",
    label: "Collaborate",
    description:
      "From planning and discussion to code review, GitHub keeps your team’s conversation and context next to your code.",
    alt: "A pull request conversation where a reviewer and Copilot suggest changes and all checks pass.",
    Visual: CollaborateVisual,
  },
  {
    id: "automate",
    label: "Automate",
    description:
      "Automate any workflow with GitHub Actions — build, test, and deploy on every push.",
    alt: "A GitHub Actions workflow run graph with build, test, scan, and deploy jobs connected sequentially.",
    Visual: AutomateVisual,
  },
  {
    id: "secure",
    label: "Secure",
    description:
      "Leverage tooling to detect, review, and fix vulnerabilities before they reach production.",
    alt: "A code scanning alert where Copilot Autofix identifies vulnerable code and suggests a secure change.",
    Visual: SecureVisual,
  },
];

const AUTOPLAY_MS = 7000;

/**
 * The homepage feature carousel (`.lp-HeroCarousel`): a framed visual that
 * crossfades between product stories, with a pill-shaped tablist (Code /
 * Plan / Collaborate / Automate / Secure), autoplay + pause control, and
 * breadcrumb dots on small screens.
 */
export function FeaturesCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const select = useCallback((index: number) => {
    setActive(index);
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const timer = window.setTimeout(
      () => setActive((a) => (a + 1) % SLIDES.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, playing, reducedMotion]);

  useEffect(() => {
    const el = buttonRefs.current[active];
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    el.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [active]);

  // Re-measure the selection pill when the viewport or webfont metrics change.
  useEffect(() => {
    const measure = () => {
      const el = buttonRefs.current[active];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  function tabsKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const delta =
      e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -Infinity : e.key === "End" ? Infinity : 0;
    if (delta === 0) return;
    e.preventDefault();
    const next =
      delta === -Infinity
        ? 0
        : delta === Infinity
          ? SLIDES.length - 1
          : (active + delta + SLIDES.length) % SLIDES.length;
    select(next);
    buttonRefs.current[next]?.focus();
  }

  return (
    <div className="relative mx-auto w-full max-w-[1246px] lg:px-8">
      <h2 className="visually-hidden">GitHub features</h2>
      {/* Frame */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-x-4 -top-6 bottom-0 rounded-full blur-[42px]"
          style={{
            background:
              "radial-gradient(141.53% 114.68% at 87.46% 55.27%, #9a7cff 0%, rgba(14,10,162,0) 65%)",
            opacity: 0.55,
          }}
        />
        <div
          className="relative overflow-hidden rounded-t-brand-lg border border-b-0 sm:rounded-t-brand-xl"
          style={{ borderColor: "#8c93fb", background: "#ffffff26" }}
          role="group"
          aria-roledescription="carousel"
          aria-label="GitHub features"
        >
          <div className="aspect-[357/390] w-full md:aspect-[1206/684]">
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                role="tabpanel"
                id={`feature-panel-${slide.id}`}
                aria-labelledby={`feature-tab-${slide.id}`}
                aria-label={slide.alt}
                aria-hidden={index !== active}
                className="absolute inset-0 p-2 transition-opacity duration-500 ease-brand-in-out sm:p-3 md:p-5"
                style={{
                  opacity: index === active ? 1 : 0,
                  transform: index === active ? "none" : "translateY(1.5%)",
                  pointerEvents: index === active ? "auto" : "none",
                  background: "#0d1117cc",
                }}
              >
                <slide.Visual />
              </div>
            ))}
          </div>
          {/* Play / pause */}
          <div className="absolute bottom-4 right-4 z-10 flex justify-end md:bottom-5 md:right-6 lg:right-10">
            <button
              type="button"
              className="group/pause flex size-11 cursor-pointer items-center justify-center rounded-full text-fg"
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((p) => !p)}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#ffffff2e] transition-colors group-hover/pause:bg-[#ffffff59] group-focus/pause:bg-[#ffffff59]"
              />
              {playing ? (
                <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" className="relative" aria-hidden="true">
                  <path d="M5.75 3h2.5a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5A.75.75 0 0 1 5 16.25V3.75A.75.75 0 0 1 5.75 3Zm6 0h2.5a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1-.75-.75V3.75a.75.75 0 0 1 .75-.75Z" />
                </svg>
              ) : (
                <PlayIcon size={16} className="relative" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="relative px-6 pt-8 md:pt-8">
        {/* breadcrumbs (mobile) */}
        <ul
          className="mx-auto mb-6 flex list-none justify-center gap-1 p-0 md:hidden"
          aria-hidden="true"
        >
          {SLIDES.map((slide, i) => (
            <li
              key={slide.id}
              className={`h-2 rounded-full transition-all duration-200 ${
                i === active ? "w-5 bg-[#d9d9d9]" : "w-2 bg-[#404651]"
              }`}
            />
          ))}
        </ul>

        <div
          ref={listRef}
          role="tablist"
          aria-label="GitHub features"
          aria-controls="heroCarouselDescription"
          onKeyDown={tabsKeyDown}
          className="relative mx-auto flex w-fit min-w-0 max-w-full items-center overflow-x-auto rounded-full border border-edge-strong bg-canvas p-2 scrollbar-none"
        >
          {/* animated selection pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border transition-[left,width] duration-[600ms] ease-brand-in-out"
            style={{
              left: indicator.left,
              width: indicator.width,
              bottom: 8,
              top: 8,
              borderColor: "#ffffff99",
              background:
                "linear-gradient(#ffffff1f 0%, #9999991f 100%)",
            }}
          />
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              ref={(el) => {
                buttonRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`feature-tab-${slide.id}`}
              aria-selected={i === active}
              aria-controls={`feature-panel-${slide.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => {
                select(i);
              }}
              className={`relative z-10 h-10 min-w-[104px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 type-ui fw-medium-brand md:min-w-[130px] ${
                i === active ? "text-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {slide.label}
            </button>
          ))}
        </div>

        <p
          id="heroCarouselDescription"
          aria-live="polite"
          className="mx-auto mt-6 w-full max-w-2xl min-h-[4.5em] text-center type-ui text-fg-muted md:w-4/6 lg:w-1/2"
        >
          {SLIDES[active].description}
        </p>
      </div>
    </div>
  );
}
