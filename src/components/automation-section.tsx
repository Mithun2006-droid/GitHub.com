import {
  ActionsVisual,
  CodespacesVisual,
  MarketplaceVisual,
  MobileAppVisual,
} from "./section-visuals";
import { LpAccordion, type AccordionItem } from "./lp-accordion";
import { Reveal } from "./reveal";

const items: AccordionItem[] = [
  {
    id: "actions",
    heading: "Automate your path to production",
    description: "Ship faster with secure, reliable CI/CD.",
    linkLabel: "Explore GitHub Actions",
    href: "https://github.com/features/actions",
    visual: <ActionsVisual />,
  },
  {
    id: "codespaces",
    heading: "Code instantly from anywhere",
    description:
      "Launch a full, cloud-based development environment in seconds.",
    linkLabel: "Explore GitHub Codespaces",
    href: "https://github.com/features/codespaces",
    visual: <CodespacesVisual />,
  },
  {
    id: "mobile",
    heading: "Keep momentum on the go",
    description:
      "Manage projects and assign tasks to Copilot, all from your mobile device.",
    linkLabel: "Explore GitHub Mobile",
    href: "https://github.com/mobile",
    visual: <MobileAppVisual />,
  },
  {
    id: "marketplace",
    heading: "Shape your toolchain",
    description: "Extend your stack with apps, actions, and AI models.",
    linkLabel: "Explore GitHub Marketplace",
    href: "https://github.com/marketplace",
    visual: <MarketplaceVisual />,
  },
];

/** `#automation` — the platform accordion (Actions / Codespaces / Mobile / Marketplace). */
export function AutomationSection() {
  return (
    <section
      id="automation"
      aria-label="Automation"
      className="container-page py-16 md:py-20 lg:px-12"
    >
      <Reveal>
        <LpAccordion items={items} />
      </Reveal>
    </section>
  );
}
