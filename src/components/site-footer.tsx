import Link from "next/link";
import { footerColumns } from "@/lib/navigation";
import {
  GitHubMarkIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  TwitchIcon,
  XSocialIcon,
  YouTubeIcon,
  GitHubOrgIcon,
} from "./icons";
import { buttonClass } from "./ui";

const socialLinks = [
  { label: "GitHub on LinkedIn", href: "https://www.linkedin.com/company/github", Icon: LinkedInIcon },
  { label: "GitHub on Instagram", href: "https://www.instagram.com/github", Icon: InstagramIcon },
  { label: "GitHub on YouTube", href: "https://www.youtube.com/github", Icon: YouTubeIcon },
  { label: "GitHub on X", href: "https://x.com/github", Icon: XSocialIcon },
  { label: "GitHub on TikTok", href: "https://www.tiktok.com/@github", Icon: TikTokIcon },
  { label: "GitHub on Twitch", href: "https://www.twitch.tv/github", Icon: TwitchIcon },
  { label: "GitHub’s organization on GitHub", href: "https://github.com/github", Icon: GitHubOrgIcon },
];

/**
 * Marketing footer (`.MarketingFooter`): 2px accent-green top rule, newsletter
 * block + four link columns (two on small screens), and the subfooter with
 * legal links and social icons.
 */
export function SiteFooter() {
  return (
    <footer className="border-t-2 border-accent-green bg-canvas-subtle text-fg">
      <div className="container-page pb-10 pt-16">
        <div className="flex flex-col gap-12">
          {/* Newsletter */}
          <section
            aria-labelledby="subscribe-to-newsletter"
            className="flex max-w-[520px] flex-col gap-3"
          >
            <Link
              href="/"
              aria-label="Back to GitHub homepage"
              className="mb-4 w-fit text-fg no-underline"
            >
              <GitHubMarkIcon size={32} />
            </Link>
            <h3
              id="subscribe-to-newsletter"
              className="m-0 inline-flex items-center gap-3 type-meta uppercase tracking-wide text-fg"
            >
              <span
                aria-hidden="true"
                className="inline-block h-[14px] w-[9px] bg-accent-green"
              />
              The developer newsletter
            </h3>
            <p className="m-0 max-w-[384px] type-meta text-fg-muted">
              Get tips, technical guides, and best practices. Twice a month.
              Right in your inbox.
            </p>
            <a
              href="https://github.com/newsletter"
              className={`${buttonClass("primary", "mt-2 h-8 min-h-8 self-start px-4 text-[14px]")}`}
            >
              Subscribe
            </a>
          </section>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 md:gap-6 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <nav
                key={column.heading}
                aria-labelledby={`footer-title-${column.heading.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex min-w-0 flex-col gap-4 border-t border-edge pt-8"
              >
                <h3
                  id={`footer-title-${column.heading.toLowerCase().replace(/\s+/g, "-")}`}
                  className="m-0 type-meta uppercase tracking-wide text-fg-muted"
                >
                  {column.heading}
                </h3>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {column.links.map((link) => (
                    <li key={link.title} className="type-meta leading-6">
                      <a
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-fg no-underline transition-colors hover:text-fg-muted"
                      >
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      {/* Subfooter */}
      <div className="border-t border-edge">
        <div className="container-page flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Legal and Resource Links">
            <ul className="m-0 flex list-none flex-wrap items-center gap-5 p-0 font-mono text-xs fw-medium-brand uppercase text-fg-muted">
              <li className="whitespace-nowrap">
                <time dateTime="2026">© 2026 GitHub, Inc.</time>
              </li>
              <li>
                <a
                  href="https://docs.github.com/site-policy/github-terms/github-terms-of-service"
                  className="text-inherit no-underline hover:text-fg hover:underline"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement"
                  className="text-inherit no-underline hover:text-fg hover:underline"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-8">
            <nav aria-label="GitHub’s Social Media Links">
              <ul className="m-0 flex list-none flex-wrap items-center gap-4 p-0">
                {socialLinks.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-6 items-center justify-center text-fg-muted transition-colors hover:text-fg"
                    >
                      <Icon />
                      <span className="visually-hidden">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
