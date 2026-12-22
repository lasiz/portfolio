import type { Metadata } from "next";
import "./globals.css";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import type { Viewport } from "next";
import { profile } from "@/constant/profile";
import { projects } from "@/constant/projects";
import Header from "@/components/Header";
import RevealObserver from "@/components/RevealObserver";
import Footer from "@/components/Footer";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["wdth"],
  adjustFontFallback: false,
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  // Origin only: the sub-path comes from basePath (Pages) and would otherwise be doubled for generated assets.
  metadataBase: new URL(new URL(profile.siteUrl).origin),
  title: profile.metaTitle,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  description: profile.shortDescription,
  alternates: {
    canonical: profile.siteUrl,
  },
  openGraph: {
    title: profile.metaTitle,
    description: profile.shortDescription,
    url: profile.siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "profile",
    images: [{ url: `${profile.siteUrl}/og-image.png`, width: 1200, height: 630, alt: `${profile.name} – ${profile.jobTitle}` }],
    firstName: "Laziz",
    lastName: "Tojiboyev",
  },
  twitter: {
    card: "summary_large_image",
    images: [`${profile.siteUrl}/og-image.png`],
    title: profile.metaTitle,
    description: profile.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: `${profile.siteUrl}/favicon.ico`, sizes: "48x48" },
      { url: `${profile.siteUrl}/icon.svg`, type: "image/svg+xml", sizes: "any" },
      { url: `${profile.siteUrl}/favicon-32x32.png`, sizes: "32x32", type: "image/png" },
      { url: `${profile.siteUrl}/favicon-16x16.png`, sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: `${profile.siteUrl}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: `${profile.siteUrl}/site.webmanifest`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${profile.siteUrl}#person`,
        name: profile.name,
        alternateName: profile.alternateName,
        jobTitle: profile.jobTitle,
        description: profile.shortDescription,
        url: profile.siteUrl,
        sameAs: [
          profile.sameAs.github,
          profile.sameAs.linkedin,
          profile.sameAs.telegram,
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Fergana",
          addressCountry: "UZ",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: profile.education,
        },
        knowsAbout: profile.knowsAbout,
      },
      ...projects.map((project) => ({
        "@type": project.schemaType,
        "@id": `${profile.siteUrl}#${project.id}`,
        name: project.name,
        ...((project.url ?? project.repo) && { url: project.url ?? project.repo }),
        description: project.summary,
        ...(project.applicationCategory && {
          applicationCategory: project.applicationCategory,
        }),
        ...(project.operatingSystem && {
          operatingSystem: project.operatingSystem,
        }),
        ...(project.inLanguage && {
          inLanguage: project.inLanguage,
        }),
        author: {
          "@id": `${profile.siteUrl}#person`,
        },
      })),
    ],
  };

  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
