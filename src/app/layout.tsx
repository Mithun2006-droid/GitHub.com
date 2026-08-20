import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/**
 * Mona Sans — GitHub's brand typeface (SIL OFL 1.1).
 * Variable font: weights 200–900 with automatic optical sizing,
 * matching the `Mona Sans VF` stack used on github.com.
 */
const monaSans = localFont({
  src: [
    {
      path: "../fonts/mona-sans-vf.woff2",
      weight: "200 900",
      style: "normal",
    },
  ],
  variable: "--font-mona",
  display: "swap",
  preload: true,
  fallback: [
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Helvetica",
    "Arial",
    "sans-serif",
  ],
});

const monaSansMono = localFont({
  src: [
    {
      path: "../fonts/mona-sans-mono-vf.woff2",
      weight: "200 900",
      style: "normal",
    },
  ],
  variable: "--font-mona-mono",
  display: "swap",
  preload: false,
});

const siteDescription =
  "Join the world's most widely adopted, AI-powered developer platform where millions of developers, businesses, and the largest open source community build software that advances humanity.";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com"),
  title: "GitHub · Change is constant. GitHub keeps you ahead. · GitHub",
  description: siteDescription,
  applicationName: "GitHub",
  keywords: [
    "GitHub",
    "Git",
    "version control",
    "AI developer platform",
    "GitHub Copilot",
    "CI/CD",
    "DevOps",
    "open source",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "GitHub",
    title: "GitHub · Change is constant. GitHub keeps you ahead.",
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@github",
    creator: "@github",
    title: "GitHub · Change is constant. GitHub keeps you ahead.",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-color-mode="dark"
      className={`${monaSans.variable} ${monaSansMono.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
        <a href="#start-of-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
