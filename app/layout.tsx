// <!-- Concept project, designed as a portfolio piece; Elsewhere Egypt is not a trading business. -->
import type { Metadata } from "next"
import SiteLayout from "@/src/components/layout/SiteLayout"
import heroPhoto from "../src/assets/hero.avif"
import { SITE_URL } from "../site-config"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Elsewhere Egypt | Small-group journeys beyond the usual",
  description:
    "Elsewhere Egypt creates thoughtfully curated small-group journeys through Egypt, shaped by local culture, hidden destinations, food, nature and genuine encounters.",
  icons: {
    icon: "/favicon.ico?v=2",
    shortcut: "/favicon.ico?v=2",
  },
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Elsewhere Egypt | See Egypt from somewhere else",
    description: "Small-group journeys through Egypt, shaped by local culture, food, nature and the people who call it home.",
    siteName: "Elsewhere Egypt",
    type: "website",
    locale: "en_EG",
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/images/og-egypt.webp`, width: 1200, height: 630, alt: "A boat on the Nile beneath an open Egyptian sky." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elsewhere Egypt | See Egypt from somewhere else",
    description: "Small-group journeys through Egypt, shaped by local culture, food, nature and the people who call it home.",
    images: [`${SITE_URL}/images/og-egypt.webp`],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/BodoniModa-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" as="image" href={heroPhoto.src} fetchPriority="high" />
      </head>
      <body>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  )
}
