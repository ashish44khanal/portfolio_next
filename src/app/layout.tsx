import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { EXPERIENCES, getSiteUrl, PROFILE, SKILL_CATEGORIES } from "@/lib/data";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.title}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Portfolio of Aashish Khanal, Sr. & Full Stack Software Engineer in Kathmandu, Nepal with 5+ years delivering TypeScript, Next.js, Go, NestJS, FastAPI, RAG/LLM pipelines, and AWS microservices.",
  keywords: [
    "Aashish Khanal",
    "Full Stack Software Engineer",
    "Sr. Software Engineer",
    "Next.js",
    "TypeScript",
    "Go",
    "NestJS",
    "FastAPI",
    "LangChain",
    "RAG",
    "AWS",
    "Microservices",
    "Kathmandu",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description:
      "5+ years building production travel ticketing platforms, enterprise AI Studio interfaces, LLM extraction pipelines, and AWS microservices.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description:
      "Full Stack Software Engineer specializing in TypeScript, Next.js, Go, NestJS, FastAPI, RAG, and AWS infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var s = localStorage.getItem("color-scheme");
    var m = document.querySelector('meta[name="color-scheme"]');
    var value = (s === "light" || s === "dark" || s === "light dark") ? s : "dark";
    if (m) m.content = value;
    document.documentElement.dataset.theme = value === "light dark" ? "system" : value;
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.currentRole,
      description: PROFILE.summary,
      url: siteUrl,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone,
      image: `${siteUrl}/profile.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      sameAs: [PROFILE.linkedin, PROFILE.github],
      worksFor: {
        "@type": "Organization",
        name: EXPERIENCES[0].company,
      },
      alumniOf: PROFILE.education.map((edu) => ({
        "@type": "EducationalOrganization",
        name: edu.institution,
      })),
      knowsAbout: SKILL_CATEGORIES.flatMap((cat) => cat.items.map((item) => item.name)),
      knowsLanguage: PROFILE.languages.map((l) => l.name),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${PROFILE.name} — Portfolio`,
      description: metadata.description,
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: `${PROFILE.name} — ${PROFILE.title}`,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
