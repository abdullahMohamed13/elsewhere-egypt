import type { Metadata } from "next"
import SiteLayout from "@/src/components/layout/SiteLayout"
import "./globals.css"

export const metadata: Metadata = {
  title: "Elsewhere Egypt | Small-group journeys beyond the usual",
  description:
    "Elsewhere Egypt creates thoughtfully curated small-group journeys through Egypt, shaped by local culture, hidden destinations, food, nature and genuine encounters.",
  icons: {
    icon: "/favicon.ico?v=2",
    shortcut: "/favicon.ico?v=2",
  },
  openGraph: {
    title: "Elsewhere Egypt | See Egypt from somewhere else",
    description: "Small-group journeys through Egypt, shaped by local culture, food, nature and the people who call it home.",
    siteName: "Elsewhere Egypt",
    type: "website",
    locale: "en_EG",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  )
}
