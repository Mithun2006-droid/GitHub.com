"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon } from "./icons";
import { Reveal } from "./reveal";
import { SectionIntro } from "./ui";

type StoryCard = {
  name: string;
  label: string;
  description: string;
  linkLabel: string;
  href: string;
  tone: string;
};

const tabs: { id: string; label: string; cards: StoryCard[] }[] = [
  {
    id: "industry",
    label: "By industry",
    cards: [
      {
        name: "Figma",
        label: "Technology",
        description: "Figma streamlines development and strengthens security",
        linkLabel: "Read customer story",
        href: "https://github.com/customer-stories/figma",
        tone: "#ff7b72",
      },
      {
        name: "Mercedes-Benz",
        label: "Automotive",
        description:
          "Mercedes-Benz standardizes source code and automates onboarding",
        linkLabel: "Read customer story",
        href: "https://github.com/customer-stories/mercedes-benz",
        tone: "#58a6ff",
      },
      {
        name: "Mercado Libre",
        label: "Financial services",
        description: "Mercado Libre cuts coding time by 50%",
        linkLabel: "Read customer story",
        href: "https://github.com/customer-stories/mercado-libre",
        tone: "#7ee787",
      },
    ],
  },
  {
    id: "size",
    label: "By size",
    cards: [
      {
        name: "Enterprises",
        label: "Organizations of any size",
        description:
          "The AI-powered developer platform where large organizations build, secure, and ship software at scale",
        linkLabel: "Explore enterprises",
        href: "https://github.com/enterprise",
        tone: "#a371f7",
      },
      {
        name: "Small and medium teams",
        label: "Teams up to 100 developers",
        description:
          "Collaborate on code, automate deployments, and manage work alongside your repositories",
        linkLabel: "Explore teams",
        href: "https://github.com/team",
        tone: "#58a6ff",
      },
      {
        name: "Startups",
        label: "Early-stage companies",
        description:
          "Build on the platform trusted by millions, with tools to move fast from idea to production",
        linkLabel: "Explore startups",
        href: "https://github.com/enterprise/startups",
        tone: "#7ee787",
      },
    ],
  },
  {
    id: "use-case",
    label: "By use case",
    cards: [
      {
        name: "DevSecOps",
        label: "Secure delivery",
        description:
          "Integrate security into every stage of development and delivery",
        linkLabel: "Explore DevSecOps",
        href: "https://github.com/solutions/use-case/devsecops",
        tone: "#ff7b72",
      },
      {
        name: "CI/CD",
        label: "Continuous integration",
        description:
          "Automate builds, tests, and deployments from every pull request",
        linkLabel: "Explore CI/CD",
        href: "https://github.com/solutions/use-case/ci-cd",
        tone: "#58a6ff",
      },
      {
        name: "App Modernization",
        label: "Modernize your stack",
        description:
          "Replatform and refactor applications with AI-assisted tooling",
        linkLabel: "Explore app modernization",
        href: "https://github.com/solutions/use-case/app-modernization",
        tone: "#7ee787",
      },
    ],
  },
];

/**
 * `#customer-stories` — "From startups to enterprises…": a pill toggle
 * (By industry / By size / By use case) switching the story card grid
 * (`.Toggle` + `.lp-CustomerStories-grid`).
 */
export function SolutionsSection() {
  const [active, setActive] = useState(0);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const current = tabs[active];

  function select(index: number) {
    setActive(index);
  }

  // Measure the animated selection pill whenever the active tab, viewport,
  // or webfont metrics change.
  useEffect(() => {
    const measure = () => {
      const el = buttonRefs.current[active];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const delta =
      e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + tabs.length) % tabs.length;
    select(next);
    buttonRefs.current[next]?.focus();
  }

  return (
    <section
      id="customer-stories"
      aria-labelledby="solutions-heading"
      className="relative py-16 md:py-20"
    >
      <div className="container-page lg:px-12">
        <div id="solutions-heading">
          <SectionIntro
            heading="From startups to enterprises, GitHub scales with teams of any size in any industry."
          />
        </div>

        {/* Toggle */}
        <div
          role="tablist"
          aria-label="Browse customer stories"
          onKeyDown={onKeyDown}
          className="relative mx-auto mb-12 flex w-fit min-w-0 max-w-full items-center overflow-x-auto rounded-full border border-edge-strong bg-canvas p-2 scrollbar-none"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border transition-[left,width] duration-[600ms] ease-brand-in-out"
            style={{
              left: indicator.left,
              width: indicator.width,
              top: 8,
              bottom: 8,
              borderColor: "#ffffff99",
              background: "linear-gradient(#ffffff1f 0%, #9999991f 100%)",
            }}
          />
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => {
                buttonRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={`relative z-10 h-10 min-w-[110px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 type-ui fw-medium-brand md:min-w-[130px] ${
                i === active ? "text-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid border-t border-l border-hairline md:grid-cols-3">
          {current.cards.map((card, i) => (
            <div
              key={`${current.id}-${card.name}`}
              className={`group relative border-b border-r border-hairline md:min-h-[460px] ${
                i === 2 ? "md:border-b-0" : ""
              }`}
              style={{ animation: "card-in 0.5s var(--ease-brand-out) both", animationDelay: `${i * 75}ms` }}
            >
              <a
                href={card.href}
                className="flex h-full flex-col justify-between gap-10 p-6 no-underline focus-visible:outline-2 focus-visible:outline-focus md:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus:opacity-100"
                  style={{
                    background: `linear-gradient(160deg, ${card.tone}12, transparent 50%)`,
                    boxShadow: `inset 0 0 0 1px #ffffff4d`,
                  }}
                />
                <span className="relative flex items-center gap-3">
                  <span
                    className="inline-flex size-9 items-center justify-center rounded-md text-sm fw-bold-brand"
                    style={{ background: `${card.tone}1f`, color: card.tone }}
                  >
                    {card.name.slice(0, 1)}
                  </span>
                  <span className="text-lg fw-bold-brand text-fg">
                    {card.name}
                  </span>
                </span>
                <span className="relative flex flex-1 flex-col justify-end gap-2">
                  <span className="type-meta text-fg-muted">{card.label}</span>
                  <span className="max-w-[36ch] type-ui text-fg">
                    {card.description}
                  </span>
                  <span className="mt-2 inline-flex translate-y-2 items-center gap-1.5 type-meta fw-medium-brand text-link opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
                    {card.linkLabel}
                    <ArrowRightIcon size={14} />
                  </span>
                </span>
              </a>
            </div>
          ))}
        </div>

        {/* Links */}
        <Reveal>
          <div className="flex list-none flex-col justify-center gap-4 border-l border-b border-r border-hairline py-6 md:flex-row md:items-center md:gap-7">
            <a
              href="https://github.com/customer-stories"
              className="inline-flex items-center justify-center gap-1.5 type-ui fw-medium-brand text-link no-underline"
            >
              Explore customer stories <ArrowRightIcon size={14} />
            </a>
            <span aria-hidden="true" className="hidden h-9 w-px bg-hairline md:block" />
            <a
              href="https://github.com/solutions"
              className="inline-flex items-center justify-center gap-1.5 type-ui fw-medium-brand text-link no-underline"
            >
              View all solutions <ArrowRightIcon size={14} />
            </a>
          </div>
        </Reveal>
      </div>
      <style>{`
        @keyframes card-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
