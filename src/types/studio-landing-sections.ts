import * as React from "react"
import type { OvsPalette } from "@/src/components/studio-landing/canopy"
import type { OvsCase, OvsFaq, OvsLink, OvsLogo, OvsPlan, OvsQuote, OvsService, OvsStat, OvsStep } from "@/src/types/studio"

type ServiceSection = { kicker: string; title: string; text: string; items: OvsService[] }
type WorkSection = { kicker: string; title: string; next: string; items: OvsCase[] }
type ProcessSection = { kicker: string; title: string; steps: OvsStep[] }
type PricingSection = { kicker: string; title: string; text: string; plans: OvsPlan[]; quarterlyNote?: string; billingToggle?: boolean }
type FaqSection = { kicker: string; title: string; text: string; items: OvsFaq[] }
type FooterSection = { columns: { title: string; links: OvsLink[] }[]; city: string; timeZone: string; note: string }
type HeroContent = { lead: string; words: string[]; tail: string; trusted: string; cue: string }

export type StudioLandingSectionsProps = {
  root: React.RefObject<HTMLDivElement | null>
  uid: string
  className: string
  style: React.CSSProperties
  scheme: "light" | "dark"
  season: "summer" | "autumn" | "blossom"
  usePhoto: boolean
  brand: string
  links: OvsLink[]
  status: string | null
  hero: HeroContent
  logos: OvsLogo[]
  themeToggle: boolean
  setOverride: React.Dispatch<React.SetStateAction<null | "light" | "dark">>
  menuBtn: React.RefObject<HTMLButtonElement | null>
  menu: boolean
  setMenu: React.Dispatch<React.SetStateAction<boolean>>
  sheet: React.RefObject<HTMLDivElement | null>
  go: (href?: string) => (e?: React.MouseEvent) => void
  book: (from: string) => (e: React.MouseEvent) => void
  still: boolean
  gust: React.RefObject<null | ((x: number) => void)>
  photo: string | null
  seed: number
  onHeroReady: () => void
  setPhotoFail: React.Dispatch<React.SetStateAction<boolean>>
  palette: OvsPalette
  active: string
  manifesto: { kicker?: string; text?: string } | null
  stats: OvsStat[] | null
  services: ServiceSection | null
  serviceItems: OvsService[]
  serviceHover: number
  setServiceHover: React.Dispatch<React.SetStateAction<number>>
  serviceOpen: number
  setServiceOpen: React.Dispatch<React.SetStateAction<number>>
  work: WorkSection | null
  caseIndex: number
  process: ProcessSection | null
  currentQuote: OvsQuote | undefined
  quotes: OvsQuote[]
  quoteIndex: number
  setQuoteIndex: React.Dispatch<React.SetStateAction<number>>
  quotePaused: boolean
  setQuotePaused: React.Dispatch<React.SetStateAction<boolean>>
  pricing: PricingSection | null
  quarterly: boolean
  setQuarterly: React.Dispatch<React.SetStateAction<boolean>>
  currency: string
  faq: FaqSection | null
  faqOpen: number
  setFaqOpen: React.Dispatch<React.SetStateAction<number>>
  cta: { title?: string; text?: string; button?: string } | null
  hasBookingHandler: boolean
  email: string
  copied: boolean
  copyEmail: () => void
  newsletter: boolean
  subscribe: (event: React.FormEvent) => Promise<void>
  mail: string
  setMail: React.Dispatch<React.SetStateAction<string>>
  mailState: "idle" | "sending" | "done" | "error" | "invalid"
  setMailState: React.Dispatch<React.SetStateAction<"idle" | "sending" | "done" | "error" | "invalid">>
  footer: FooterSection | null
}

