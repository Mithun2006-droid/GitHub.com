import { CopilotChatVisual } from "./section-visuals";
import { Reveal } from "./reveal";
import { SectionIntro } from "./ui";
import { CtaLink } from "./ui";
import { Glow } from "./ui-mocks";

type StoryCard = {
  name: string;
  description: string;
  linkLabel: string;
  href: string;
  tone: string;
};

const cards: StoryCard[] = [
  {
    name: "Duolingo",
    description: "Duolingo boosts developer speed by 25% with GitHub Copilot",
    linkLabel: "Read customer story",
    href: "https://github.com/customer-stories/duolingo",
    tone: "#7ee787",
  },
  {
    name: "Gartner",
    description: "2025 Gartner® Magic Quadrant™ for AI Code Assistants",
    linkLabel: "Read industry report",
    href: "https://www.gartner.com/reprints/?id=1-2LVTG7RP&ct=250915&st=sb",
    tone: "#58a6ff",
  },
];

/**
 * "Accelerate your entire workflow" — section intro, the Copilot section hero
 * (`.lp-SectionHero` with glowing glass frame), and the Duolingo / Gartner
 * customer cards.
 */
export function CopilotSection() {
  return (
    <section aria-labelledby="workflow-heading" className="relative">
      <div className="container-page lg:px-12">
        <div id="workflow-heading">
          <SectionIntro
            heading="Accelerate your entire workflow"
            description="From your first line of code to final deployment, GitHub provides AI and automation tools to help you build and ship better software faster."
          />
        </div>

        {/* Copilot hero */}
        <div className="grid items-center gap-10 pb-16 md:pb-20 lg:grid-cols-12 lg:gap-6">
          <div className="relative lg:col-span-6 lg:pr-12">
            <Reveal as="h3" className="type-h3 max-w-[24ch] text-fg [text-shadow:0_0_4px_rgba(0,0,0,0.6)]">
              Your AI partner everywhere. Copilot is ready to work with you at
              each step of the software development lifecycle.
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-4">
                <CtaLink href="https://github.com/features/copilot">
                  Explore GitHub Copilot
                </CtaLink>
              </div>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6">
            <Glow className="-inset-8 opacity-70" color="rgba(133,92,242,0.35)" />
            <Reveal delay={120}>
              <div className="relative rounded-brand-xl border border-[#ffffff1a] bg-[#ffffff0f] p-2 shadow-[0_0_80px_rgba(80,73,194,0.15)]">
                <div className="overflow-hidden rounded-brand-lg">
                  <CopilotChatVisual />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Customer cards */}
        <div className="grid border-t border-l border-hairline md:grid-cols-2">
          {cards.map((card, i) => (
            <Reveal
              key={card.name}
              delay={i * 100}
              className={`group relative border-b border-r border-hairline ${
                i === cards.length - 1 ? "md:border-b-0" : ""
              }`}
            >
              <a
                href={card.href}
                className="flex h-full min-h-[280px] flex-col justify-between gap-8 p-6 no-underline transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-focus md:min-h-[320px] md:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100"
                  style={{
                    background: `linear-gradient(160deg, ${card.tone}14, transparent 55%)`,
                    boxShadow: `inset 0 0 0 1px ${card.tone}40`,
                  }}
                />
                <span
                  className="relative text-xl fw-bold-brand md:text-2xl"
                  style={{ color: card.tone }}
                >
                  {card.name}
                </span>
                <span className="relative flex flex-1 flex-col justify-end gap-3">
                  <span className="max-w-[40ch] type-ui text-fg">
                    {card.description}
                  </span>
                  <span className="type-meta fw-medium-brand text-link opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus:opacity-100">
                    {card.linkLabel} →
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
