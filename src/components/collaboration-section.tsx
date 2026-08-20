import {
  CodeReviewVisual,
  DiscussionsVisual,
  IssuesVisual,
  ProjectsVisual,
  SponsorsVisual,
} from "./section-visuals";
import { LpAccordion, type AccordionItem } from "./lp-accordion";
import { Reveal } from "./reveal";
import { CtaLink, SectionIntro } from "./ui";
import { Glow } from "./ui-mocks";

const items: AccordionItem[] = [
  {
    id: "issues",
    heading: "Keep track of your tasks",
    description: "Create issues and manage projects with tools that adapt to your code.",
    linkLabel: "Explore GitHub Issues",
    href: "https://github.com/features/issues",
    visual: <IssuesVisual />,
  },
  {
    id: "discussions",
    heading: "Share ideas and ask questions",
    description:
      "Create space for open-ended conversations alongside your project.",
    linkLabel: "Explore GitHub Discussions",
    href: "https://github.com/features/discussions",
    visual: <DiscussionsVisual />,
  },
  {
    id: "review",
    heading: "Review code changes together",
    description: "Assign initial reviews to Copilot for greater speed and quality.",
    linkLabel: "Explore code review",
    href: "https://github.com/features/code-review",
    visual: <CodeReviewVisual />,
  },
  {
    id: "sponsors",
    heading: "Fund open source projects",
    description:
      "Become an open source partner and support the tools and libraries that power your work.",
    linkLabel: "Explore GitHub Sponsors",
    href: "https://github.com/sponsors",
    visual: <SponsorsVisual />,
  },
];

/**
 * `#collaboration` — "Work together, achieve more": the Projects hero, the
 * Mercedes-Benz testimonial, and the collaboration accordion.
 */
export function CollaborationSection() {
  return (
    <section id="collaboration" aria-labelledby="collaboration-heading">
      <div className="container-page lg:px-12">
        <div id="collaboration-heading">
          <SectionIntro
            heading="Work together, achieve more"
            description="From planning and discussion to code review, GitHub keeps your team’s conversation and context next to your code."
          />
        </div>

        {/* Projects hero */}
        <div className="grid items-center gap-10 border-t border-l border-r border-hairline py-16 md:py-20 lg:grid-cols-12 lg:gap-6">
          <div className="relative lg:col-span-6 lg:pr-12">
            <Reveal as="h3" className="max-w-[26ch] type-h4 text-fg md:type-h3">
              Plan with clarity. Organize everything from high-level roadmaps to
              everyday tasks.
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-4">
                <CtaLink href="https://github.com/features/issues">
                  Explore GitHub Projects
                </CtaLink>
              </div>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6">
            <Glow className="-inset-8 opacity-60" color="rgba(88,166,255,0.25)" />
            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-brand-lg border border-edge">
                <ProjectsVisual />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Testimonial */}
        <figure className="border-t border-l border-r border-hairline px-6 py-16 md:px-16 md:py-20">
          <Reveal>
            <blockquote>
              <p className="mx-auto max-w-[52ch] text-center type-h4 text-fg md:type-h3">
                “It helps us onboard new software engineers and get them
                productive right away. We have all our source code, issues, and
                pull requests in one place… GitHub is a complete platform that
                frees us from menial tasks and enables us to do our best work.”
              </p>
            </blockquote>
            <figcaption className="mt-6 text-center type-meta text-fg-muted">
              Fabian Faulhaber · Application manager at{" "}
              <span className="text-fg">Mercedes-Benz</span>
            </figcaption>
          </Reveal>
        </figure>

        {/* Collaboration accordion */}
        <div className="border-t border-r border-l border-hairline py-14 md:py-16">
          <Reveal>
            <LpAccordion items={items} flip />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
