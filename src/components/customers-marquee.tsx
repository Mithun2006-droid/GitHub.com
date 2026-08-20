import { customerLogos } from "@/lib/navigation";

/**
 * "GitHub customers" logo marquee — `.Logos` / brand LogoSuite logobar:
 * a single row of wordmarks scrolling continuously (30–60s linear), edge
 * faded, pausing on hover, duplicated once for a seamless loop.
 */
export function CustomersMarquee() {
  const row = (key: string, hidden: boolean) => (
    <ul
      key={key}
      aria-hidden={hidden || undefined}
      className="flex min-w-full list-none shrink-0 items-center justify-around gap-16 px-8 m-0 md:gap-24 p-0"
    >
      {customerLogos.map((name) => (
        <li
          key={name}
          className="flex shrink-0 items-center whitespace-nowrap text-lg fw-medium-brand tracking-tight text-fg-muted select-none md:text-xl"
        >
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="customers-heading" className="relative py-16 md:py-20">
      <h2 id="customers-heading" className="visually-hidden">
        GitHub customers
      </h2>
      <div className="marquee-paused edge-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee">
          {row("a", false)}
          {row("b", true)}
        </div>
      </div>
    </section>
  );
}
