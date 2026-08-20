import { EmailCtaForm } from "./email-cta-form";
import { Reveal } from "./reveal";

/**
 * Hero — mirrors `.lp-Intro` / `.lp-IntroHero`:
 * navy-to-black gradient with a particle field, centered display heading,
 * description, and the white CTA email pill with secondary action.
 */
export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      {/* lp-Intro gradient + particles (aria-hidden decoration) */}
      <div aria-hidden="true" className="hero-backdrop absolute inset-0" />
      <div
        aria-hidden="true"
        className="hero-particles absolute inset-0 opacity-80"
      />
      <div className="relative flex flex-col items-center px-6 pb-16 pt-14 text-center sm:px-12 md:pb-24 md:pt-20 lg:px-16 lg:pt-24">
        <Reveal as="h1" className="type-display max-w-[19ch] text-fg">
          The future of building happens together
        </Reveal>
        <Reveal delay={100}>
          <p className="mx-auto mt-5 max-w-[46ch] type-body text-fg-muted">
            Tools and trends evolve, but collaboration endures. With GitHub,
            developers, agents, and code come together on one platform.
          </p>
        </Reveal>
        <Reveal delay={200} className="mt-8 flex w-full justify-center">
          <EmailCtaForm formId="hero" />
        </Reveal>
      </div>
      {/* lp-Intro bottom hairline */}
      <div aria-hidden="true" className="hairline-glow absolute inset-x-0 bottom-0" />
    </section>
  );
}
