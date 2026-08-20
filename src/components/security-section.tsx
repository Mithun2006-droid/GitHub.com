import {
  AutofixHeroVisual,
  CampaignVisual,
  DependabotVisual,
  SecretProtectionVisual,
} from "./section-visuals";
import { Reveal } from "./reveal";
import { CtaLink, SectionIntro } from "./ui";
import { Glow } from "./ui-mocks";

type Pillar = {
  title: string;
  lead: string;
  description: string;
  linkLabel: string;
  href: string;
  footnote?: boolean;
  Visual: () => React.ReactNode;
};

const pillars: Pillar[] = [
  {
    title: "Security debt, solved.",
    lead: "Leverage security campaigns and Copilot Autofix to reduce application vulnerabilities.",
    description: "",
    linkLabel: "Learn about GitHub Code Security",
    href: "https://github.com/security/advanced-security/code-security",
    Visual: CampaignVisual,
  },
  {
    title: "Dependencies you can depend on.",
    lead: "Update vulnerable dependencies with supported fixes for breaking changes.",
    description: "",
    linkLabel: "Learn about Dependabot",
    href: "https://github.com/security/advanced-security/software-supply-chain",
    Visual: DependabotVisual,
  },
  {
    title: "Your secrets, your business.",
    lead: "Detect, prevent, and remediate leaked secrets across your organization.",
    description: "",
    linkLabel: "Learn about GitHub Secret Protection",
    href: "https://github.com/security/advanced-security/secret-protection",
    Visual: SecretProtectionVisual,
  },
];

const stats = [
  {
    value: "70%",
    label: "MTTR reduction",
    detail: "with Copilot Autofix",
    footnote: true,
  },
  {
    value: "8.3M",
    label: "secret leaks stopped",
    detail: "in the past 12 months with push protection",
    footnote: true,
  },
];

/**
 * `#security` — "Built-in application security where found means fixed":
 * hero row with Autofix, a 3-pillar grid (`.Security-grid`), and the
 * statistics band.
 */
export function SecuritySection() {
  return (
    <section id="security" aria-labelledby="security-heading">
      <div className="container-page lg:px-12">
        <div id="security-heading">
          <SectionIntro heading="Built-in application security where found means fixed" />
        </div>

        {/* Hero row: Autofix */}
        <div className="grid items-center gap-10 border-t border-l border-r border-hairline pb-12 pt-16 md:pb-16 lg:grid-cols-12 lg:gap-6">
          <div className="relative lg:col-span-7 lg:pr-12">
            <Reveal as="h3" className="max-w-[30ch] type-h4 text-fg md:type-h3">
              Apply fixes in seconds. Spend less time debugging and more time
              building features with Copilot Autofix.
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-4">
                <CtaLink href="https://github.com/security/advanced-security">
                  Explore GitHub Advanced Security
                </CtaLink>
              </div>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <Glow className="-inset-6 opacity-50" color="rgba(63,185,80,0.22)" />
            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-brand-lg border border-edge">
                <AutofixHeroVisual />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Pillar grid */}
        <div className="grid border-t border-l border-r border-hairline md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              delay={i * 100}
              className={`border-b border-hairline md:border-r md:last:border-r-0 ${
                i === 2 ? "md:border-b-0" : ""
              }`}
            >
              <div className="flex h-full flex-col">
                <div className="px-6 pb-6 pt-10 md:px-8">
                  <h4 className="type-h4 max-w-[22ch] text-fg">{pillar.title}</h4>
                  <p className="mt-3 max-w-[38ch] type-ui text-fg-muted">
                    {pillar.lead}
                  </p>
                  <div className="mt-4">
                    <CtaLink href={pillar.href}>{pillar.linkLabel}</CtaLink>
                  </div>
                </div>
                <div
                  className="relative mt-auto overflow-hidden rounded-tl-brand-lg border-l border-t border-[#484f5880]"
                  aria-hidden="true"
                >
                  <div className="min-h-[190px] bg-surface">
                    <pillar.Visual />
                  </div>
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(-225deg, transparent 33%, #000 88%)",
                    }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Statistics */}
        <div className="grid border-t border-l border-r border-b border-hairline md:grid-cols-2">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.value}
              delay={i * 100}
              className={`px-6 py-12 md:px-8 md:py-16 ${
                i === 0 ? "border-b border-hairline md:border-b-0 md:border-r" : ""
              }`}
            >
            <p className="type-h3 md:text-[40px]" style={{ fontWeight: 460 }}>
                {stat.value}{" "}
                <span className="text-fg-muted">{stat.label}</span>
              </p>
              <p className="mt-1 max-w-[42ch] type-ui text-fg-muted">
                {stat.detail}
                {stat.footnote ? (
                  <>
                    {" "}
                    <a
                      href="#footnote-1"
                      id="footnote-1-ref"
                      className="text-link no-underline"
                      aria-label="Jump to footnote 1"
                    >
                      [1]
                    </a>
                  </>
                ) : null}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
