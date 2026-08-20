import { AutomationSection } from "@/components/automation-section";
import { CollaborationSection } from "@/components/collaboration-section";
import { CopilotSection } from "@/components/copilot-section";
import { CtaSection } from "@/components/cta-section";
import { CustomersMarquee } from "@/components/customers-marquee";
import { FeaturesCarousel } from "@/components/features-carousel";
import { Hero } from "@/components/hero";
import { SecuritySection } from "@/components/security-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SolutionsSection } from "@/components/solutions-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="start-of-content">
        <Hero />
        <section
          aria-label="GitHub features"
          className="relative pb-16 md:pb-24"
        >
          <FeaturesCarousel />
        </section>
        <div className="border-t border-hairline">
          <CustomersMarquee />
        </div>
        <div className="border-t border-hairline pt-16 md:pt-20">
          <CopilotSection />
        </div>
        <div className="border-t border-hairline">
          <AutomationSection />
        </div>
        <div className="border-t border-hairline">
          <SecuritySection />
        </div>
        <div className="border-t border-hairline">
          <CollaborationSection />
        </div>
        <div className="border-t border-hairline">
          <SolutionsSection />
        </div>
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
