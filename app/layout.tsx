import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Groundwork Studio — Websites with a point of view",
  description:
    "Groundwork is an independent design and development studio making thoughtful websites for hospitality, culture, and people-led brands.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
