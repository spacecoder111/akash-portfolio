import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { PROFILE, SITE_URL } from "@/data/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Akash Kumar — AI and Backend Engineer",
    template: "%s · Akash Kumar",
  },
  description:
    "Final-year Computer Science student at Parul University building reliable AI applications, remote MCP agents, and Java/Python backend systems.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Akash Kumar — AI and Backend Engineer",
    description:
      "Building reliable AI applications, intelligent agents, and backend systems.",
    url: SITE_URL,
    siteName: "Akash Kumar",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "Akash Kumar — AI and Backend Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akash Kumar — AI and Backend Engineer",
    description:
      "Building reliable AI applications, intelligent agents, and backend systems.",
    images: ["/og"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const THEME_INIT_SCRIPT = `
try {
  var t = localStorage.getItem('portfolio-theme');
  if (t === 'dark') document.documentElement.classList.add('dark');
  else if (t === 'light') document.documentElement.classList.remove('dark');
} catch (e) {}
`;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  jobTitle: PROFILE.role,
  url: SITE_URL,
  email: `mailto:${PROFILE.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Parul University",
  },
  sameAs: [PROFILE.github, PROFILE.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
