/**
 * Navigation content — mirrors github.com's header menus and footer columns
 * (labels, descriptions, and destinations extracted from the live site).
 */

export type NavItem = {
  title: string;
  description?: string;
  href: string;
  external?: boolean;
};

export type NavGroup = {
  heading: string;
  items: NavItem[];
};

export type NavMenu = {
  label: string;
  groups: NavGroup[];
  trailingLink?: NavItem;
};

export const headerMenus: NavMenu[] = [
  {
    label: "Platform",
    groups: [
      {
        heading: "Platform",
        items: [
          {
            title: "GitHub Copilot",
            description: "Write better code with AI",
            href: "https://github.com/features/copilot",
          },
          {
            title: "GitHub Copilot app",
            description: "Direct agents from issue to merge",
            href: "https://github.com/features/ai/github-app",
          },
          {
            title: "MCP Registry",
            description: "Integrate external tools",
            href: "https://github.com/mcp",
          },
          {
            title: "Actions",
            description: "Automate any workflow",
            href: "https://github.com/features/actions",
          },
          {
            title: "Codespaces",
            description: "Instant dev environments",
            href: "https://github.com/features/codespaces",
          },
          {
            title: "Issues",
            description: "Plan and track work",
            href: "https://github.com/features/issues",
          },
          {
            title: "Code Review",
            description: "Manage code changes",
            href: "https://github.com/features/code-review",
          },
          {
            title: "Code Quality",
            description: "Enforce quality at merge",
            href: "https://github.com/features/code-quality",
          },
        ],
      },
      {
        heading: "Support",
        items: [
          {
            title: "GitHub Advanced Security",
            description: "Find and fix vulnerabilities",
            href: "https://github.com/security/advanced-security",
          },
          {
            title: "Code security",
            description: "Secure your code as you build",
            href: "https://github.com/security/advanced-security/code-security",
          },
          {
            title: "Secret protection",
            description: "Stop leaks before they start",
            href: "https://github.com/security/advanced-security/secret-protection",
          },
          {
            title: "Why GitHub",
            description: undefined,
            href: "https://github.com/why-github",
          },
          {
            title: "Documentation",
            description: undefined,
            href: "https://docs.github.com",
            external: true,
          },
          {
            title: "Blog",
            description: undefined,
            href: "https://github.blog",
            external: true,
          },
          {
            title: "Changelog",
            description: undefined,
            href: "https://github.blog/changelog",
            external: true,
          },
          {
            title: "Marketplace",
            description: undefined,
            href: "https://github.com/marketplace",
          },
        ],
      },
    ],
    trailingLink: {
      title: "View all features",
      href: "https://github.com/features",
    },
  },
  {
    label: "Solutions",
    groups: [
      {
        heading: "Solutions",
        items: [
          { title: "Enterprises", href: "https://github.com/enterprise" },
          {
            title: "Small and medium teams",
            href: "https://github.com/team",
          },
          { title: "Startups", href: "https://github.com/enterprise/startups" },
          {
            title: "Nonprofits",
            href: "https://github.com/solutions/industry/nonprofits",
          },
        ],
      },
      {
        heading: "By use case",
        items: [
          {
            title: "App Modernization",
            href: "https://github.com/solutions/use-case/app-modernization",
          },
          {
            title: "DevSecOps",
            href: "https://github.com/solutions/use-case/devsecops",
          },
          { title: "DevOps", href: "https://github.com/solutions/use-case/devops" },
          { title: "CI/CD", href: "https://github.com/solutions/use-case/ci-cd" },
        ],
      },
      {
        heading: "By industry",
        items: [
          {
            title: "Healthcare",
            href: "https://github.com/solutions/industry/healthcare",
          },
          {
            title: "Financial services",
            href: "https://github.com/solutions/industry/financial-services",
          },
          {
            title: "Manufacturing",
            href: "https://github.com/solutions/industry/manufacturing",
          },
          {
            title: "Government",
            href: "https://github.com/solutions/industry/government",
          },
        ],
      },
    ],
    trailingLink: {
      title: "View all solutions",
      href: "https://github.com/solutions",
    },
  },
  {
    label: "Resources",
    groups: [
      {
        heading: "Topics",
        items: [
          { title: "AI", href: "https://github.com/resources/articles?topic=ai" },
          {
            title: "Software Development",
            href: "https://github.com/resources/articles?topic=software-development",
          },
          {
            title: "DevOps",
            href: "https://github.com/resources/articles?topic=devops",
          },
          {
            title: "Security",
            href: "https://github.com/resources/articles?topic=security",
          },
        ],
      },
      {
        heading: "Explore",
        items: [
          {
            title: "Customer stories",
            href: "https://github.com/customer-stories",
          },
          {
            title: "Events & webinars",
            href: "https://github.com/resources/events",
          },
          {
            title: "Ebooks & reports",
            href: "https://github.com/resources/whitepapers",
          },
          {
            title: "Business insights",
            href: "https://github.com/solutions/executive-insights",
          },
          { title: "GitHub Skills", href: "https://skills.github.com", external: true },
        ],
      },
      {
        heading: "Support",
        items: [
          {
            title: "Documentation",
            href: "https://docs.github.com",
            external: true,
          },
          {
            title: "Customer support",
            href: "https://support.github.com",
            external: true,
          },
          {
            title: "Community forum",
            href: "https://github.com/orgs/community/discussions",
          },
          { title: "Trust center", href: "https://github.com/trust-center" },
          { title: "Partners", href: "https://github.com/partners" },
        ],
      },
    ],
    trailingLink: {
      title: "View all resources",
      href: "https://github.com/resources",
      external: true,
    },
  },
  {
    label: "Open Source",
    groups: [
      {
        heading: "GitHub Sponsors",
        items: [
          {
            title: "GitHub Sponsors",
            description: "Fund open source developers",
            href: "https://github.com/open-source/sponsors",
          },
          {
            title: "Security Lab",
            description: undefined,
            href: "https://securitylab.github.com",
            external: true,
          },
          {
            title: "Maintainer Community",
            description: undefined,
            href: "https://maintainers.github.com",
            external: true,
          },
          {
            title: "Accelerator",
            description: undefined,
            href: "https://github.com/open-source/accelerator",
          },
        ],
      },
      {
        heading: "Community",
        items: [
          { title: "GitHub Stars", href: "https://stars.github.com", external: true },
          {
            title: "Archive Program",
            href: "https://archiveprogram.github.com",
            external: true,
          },
          { title: "Topics", href: "https://github.com/topics" },
          { title: "Trending", href: "https://github.com/trending" },
          { title: "Collections", href: "https://github.com/collections" },
        ],
      },
    ],
  },
  {
    label: "Enterprise",
    groups: [
      {
        heading: "Enterprise platform",
        items: [
          {
            title: "Enterprise platform",
            description: "AI-powered developer platform",
            href: "https://github.com/enterprise",
          },
          {
            title: "GitHub Advanced Security",
            description: "Enterprise-grade security features",
            href: "https://github.com/security/advanced-security",
          },
          {
            title: "Copilot for Business",
            description: "Enterprise-grade AI features",
            href: "https://github.com/features/copilot/copilot-business",
          },
          {
            title: "Premium Support",
            description: "Enterprise-grade 24/7 support",
            href: "https://github.com/enterprise/premium-support",
          },
        ],
      },
    ],
  },
];

export const pricingLink = { title: "Pricing", href: "https://github.com/pricing" };

export type FooterColumn = {
  heading: string;
  links: { title: string; href: string; external?: boolean }[];
};

export const footerColumns: FooterColumn[] = [
  {
    heading: "Platform",
    links: [
      { title: "Features", href: "https://github.com/features" },
      { title: "Enterprise", href: "https://github.com/enterprise" },
      { title: "Copilot", href: "https://github.com/features/copilot" },
      { title: "AI", href: "https://github.com/features/ai" },
      { title: "Security", href: "https://github.com/security" },
      { title: "Pricing", href: "https://github.com/pricing" },
      { title: "Team", href: "https://github.com/team" },
      { title: "Resources", href: "https://github.com/resources", external: true },
      { title: "Roadmap", href: "https://github.com/github/roadmap" },
      {
        title: "Compare GitHub",
        href: "https://github.com/resources/articles/devops-tools-comparison",
      },
    ],
  },
  {
    heading: "Ecosystem",
    links: [
      {
        title: "Developer API",
        href: "https://docs.github.com/integrations/concepts/about-building-integrations",
        external: true,
      },
      { title: "Partners", href: "https://github.com/partners" },
      { title: "Education", href: "https://github.com/education" },
      { title: "GitHub CLI", href: "https://cli.github.com", external: true },
      { title: "GitHub Desktop", href: "https://github.com/apps/desktop" },
      { title: "GitHub Mobile", href: "https://github.com/mobile" },
      { title: "GitHub Marketplace", href: "https://github.com/marketplace" },
      { title: "MCP Registry", href: "https://github.com/mcp" },
    ],
  },
  {
    heading: "Support",
    links: [
      { title: "Docs", href: "https://docs.github.com", external: true },
      { title: "Community Forum", href: "https://github.community", external: true },
      { title: "Professional Services", href: "https://github.com/services" },
      { title: "Premium Support", href: "https://github.com/enterprise/premium-support" },
      { title: "Skills", href: "https://skills.github.com", external: true },
      { title: "Status", href: "https://www.githubstatus.com", external: true },
      {
        title: "Contact GitHub",
        href: "https://support.github.com?tags=dotcom-footer",
        external: true,
      },
      { title: "What is Git?", href: "https://github.com/git-guides" },
      { title: "Sitemap", href: "https://github.com/sitemap" },
    ],
  },
  {
    heading: "Company",
    links: [
      { title: "About", href: "https://github.com/about" },
      { title: "Why GitHub", href: "https://github.com/why-github" },
      {
        title: "Customer Stories",
        href: "https://github.com/customer-stories?type=enterprise",
      },
      { title: "Blog", href: "https://github.blog", external: true },
      { title: "The ReadME Project", href: "https://github.com/readme" },
      { title: "Careers", href: "https://github.careers", external: true },
      { title: "Newsroom", href: "https://github.com/newsroom" },
      { title: "Inclusion", href: "https://github.com/about/diversity" },
      {
        title: "Social Impact",
        href: "https://socialimpact.github.com",
        external: true,
      },
      { title: "Shop", href: "https://thegithubshop.com", external: true },
    ],
  },
];

export const customerLogos = [
  "American Airlines",
  "Duolingo",
  "Ernst and Young",
  "Ford",
  "InfoSys",
  "Mercado Libre",
  "Mercedes-Benz",
  "Shopify",
  "Philips",
  "Société Générale",
  "Spotify",
  "Vodafone",
];
