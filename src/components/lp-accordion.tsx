"use client";

import { useState, type ReactNode } from "react";
import { ChevronDownIcon } from "./icons";
import { CtaLink } from "./ui";

export type AccordionItem = {
  id: string;
  heading: string;
  description: string;
  linkLabel: string;
  href: string;
  /** Pre-rendered visual (kept as a node so sections stay server components). */
  visual: ReactNode;
};

/**
 * The homepage accordion pattern (`.lp-AccordionItem` + `.lp-SectionTemplate`):
 * hairline rows whose headings brighten on hover/open, a purple caret that
 * fades when open, a 0fr→1fr grid disclosure, and a companion visual that
 * crossfades with the active row. One row open at a time.
 */
export function LpAccordion({
  items,
  flip = false,
}: {
  items: AccordionItem[];
  flip?: boolean;
}) {
  const [open, setOpen] = useState(items[0]?.id ?? "");
  const active = items.find((item) => item.id === open) ?? items[0];

  return (
    <div className="grid gap-0 lg:grid-cols-12">
      <div
        className={`lg:col-span-7 ${flip ? "lg:order-2 lg:pr-0 lg:pl-12" : "lg:order-1"} max-lg:order-2 max-lg:border-t max-lg:border-hairline`}
      >
        {items.map((item) => {
          const expanded = item.id === open;
          return (
            <div key={item.id} className="border-b border-hairline last:border-b-0 lg:last:border-b">
              <h3>
                <button
                  type="button"
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 pt-6 pb-5 text-left"
                  aria-expanded={expanded}
                  aria-controls={`accordion-panel-${item.id}`}
                  id={`accordion-button-${item.id}`}
                  onClick={() => setOpen(expanded ? "" : item.id)}
                >
                  <span
                    className={`type-h4 transition-colors duration-200 ${
                      expanded
                        ? "text-fg"
                        : "text-fg-muted group-hover:text-fg group-focus:text-fg"
                    }`}
                  >
                    {item.heading}
                  </span>
                  <ChevronDownIcon
                    size={16}
                    className="shrink-0 text-accent-purple transition-opacity duration-200"
                    style={{ opacity: expanded ? 0 : 1 }}
                  />
                </button>
              </h3>
              <div
                id={`accordion-panel-${item.id}`}
                role="region"
                aria-labelledby={`accordion-button-${item.id}`}
                className="grid transition-[grid-template-rows] duration-400 ease-brand-in-out"
                style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col items-start gap-4 pb-7 pr-6">
                    <p className="max-w-[52ch] type-ui text-fg-muted">
                      {item.description}
                    </p>
                    <CtaLink href={item.href}>{item.linkLabel}</CtaLink>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div
        className={`relative pb-8 max-lg:order-1 max-lg:pt-2 lg:py-6 ${
          flip ? "lg:col-span-5 lg:order-1" : "lg:col-span-5 lg:order-2 lg:pl-12"
        }`}
      >
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-square lg:aspect-auto lg:h-full lg:min-h-[420px]">
          {items.map((item) => (
            <div
              key={item.id}
              aria-hidden={item.id !== active.id}
              className="absolute inset-0 rounded-brand-lg border border-edge bg-surface p-2 transition-opacity duration-500 ease-brand-in-out sm:p-3"
              style={{
                opacity: item.id === active.id ? 1 : 0,
                transform: item.id === active.id ? "none" : "scale(1.03)",
                pointerEvents: item.id === active.id ? "auto" : "none",
              }}
            >
              {item.visual}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
