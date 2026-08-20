"use client";

import { useEffect, useState } from "react";
import { EmailCtaForm } from "./email-cta-form";
import { Reveal } from "./reveal";

/**
 * `#cta` — the closing banner: "Millions of developers and businesses call
 * GitHub home" over a particle glow, with the email CTA, footnotes, and the
 * sticky back-to-top control.
 */
export function CtaSection() {
  return (
    <section id="cta" aria-labelledby="cta-heading" className="relative py-16 md:py-24">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-brand-xl border border-edge px-6 py-16 text-center md:px-16 md:py-20 lg:py-28">
            {/* backdrop */}
            <div aria-hidden="true" className="absolute inset-0 bg-surface" />
            <div aria-hidden="true" className="hero-backdrop absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(70% 60% at 50% 110%, rgba(95,237,131,0.14) 0%, transparent 60%), radial-gradient(50% 40% at 15% 10%, rgba(133,92,242,0.12) 0%, transparent 70%)",
              }}
            />
            <div aria-hidden="true" className="hero-particles absolute inset-0 opacity-70" />

            <div className="relative mx-auto max-w-[980px]">
              <Reveal as="h2" className="type-h2 mx-auto max-w-[26ch] text-fg">
                Millions of developers and businesses call GitHub home
              </Reveal>
              <Reveal delay={100}>
                <p className="mx-auto mt-4 max-w-[720px] type-body text-fg-muted [color:#ffffffd9]">
                  Whether you’re scaling your development process or just
                  learning how to code, GitHub is where you belong. Join the
                  world’s most widely adopted developer platform to build the
                  technologies that shape what’s next.
                </p>
              </Reveal>
              <Reveal delay={200} className="mt-8 flex justify-center">
                <EmailCtaForm formId="bottom-cta-section" />
              </Reveal>
            </div>
          </div>
        </Reveal>

        {/* Footnotes */}
        <div className="mt-10">
          <h3 className="visually-hidden">Footnotes</h3>
          <ol className="m-0 list-none p-0">
            <li
              id="footnote-1"
              className="flex gap-2 type-meta text-fg-subtle [scroll-margin-top:5rem]"
            >
              <span>1.</span>
              <span>
                GitHub internal customer data, 2025.{" "}
                <a
                  href="#footnote-1-ref"
                  className="text-link no-underline hover:underline"
                >
                  Back to content
                </a>
              </span>
            </li>
          </ol>
        </div>
      </div>
      <BackToTop />
    </section>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none sticky bottom-4 z-40 flex justify-end pr-4 transition-opacity duration-200 md:bottom-6 md:pr-6 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <a
        href="#hero"
        aria-hidden={visible ? undefined : "true"}
        tabIndex={visible ? 0 : -1}
        className={`pointer-events-auto flex size-9 items-center justify-center rounded-full border border-[#ffffff26] bg-[#0d1117bf] bg-clip-content text-[#fff9] no-underline transition-colors hover:text-fg ${
          visible ? "" : "pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M3.47 7.78a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0l4.25 4.25a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018L8 4.061 4.53 7.78a.75.75 0 0 1-1.06 0Z" />
          <path d="M3.47 12.78a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0l4.25 4.25a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018L8 9.061l-3.47 3.719a.75.75 0 0 1-1.06 0Z" />
        </svg>
      </a>
    </div>
  );
}
