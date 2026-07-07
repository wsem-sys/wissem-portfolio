import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

import { CosmicBackground } from "@/components/cosmic/space-background";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { SocialRail } from "@/components/social-rail";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Développeur Full-Stack & IA`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Wissem Khlifi",
    "développeur full-stack",
    "développeur IA",
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "intelligence artificielle",
    "portfolio",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Développeur Full-Stack & IA`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Développeur Full-Stack & IA`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Développeur Full-Stack & IA",
  email: `mailto:${SITE.email}`,
  url: SITE.url,
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "React",
    "TypeScript",
    "Python",
    "Intelligence artificielle",
    "LLM",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`dark ${inter.variable} ${grotesk.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <a href="#accueil" className="skip-link">
          Aller au contenu
        </a>
        <SmoothScroll>
          <CosmicBackground />
          <Navbar />
          <SocialRail />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
