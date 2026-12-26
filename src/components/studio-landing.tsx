"use client"

import * as React from "react"
import { SEASONS, type CanopyPalette } from "./studio-landing/canopy"
import { animateQuoteReveal, setupStudioLandingMotion } from "@/src/lib/motion"
import {
  DEFAULT_CASES,
  DEFAULT_CTA,
  DEFAULT_FAQ,
  DEFAULT_FOOTER,
  DEFAULT_HERO,
  DEFAULT_LINKS,
  DEFAULT_LOGOS,
  DEFAULT_MANIFESTO,
  DEFAULT_PLANS,
  DEFAULT_QUOTES,
  DEFAULT_SERVICES,
  DEFAULT_STEPS,
  DEFAULT_STATS,
} from "@/src/data/studio-landing"
import { isEmail, readScheme } from "@/src/utils/studio-landing"
import landingPhoto from "../assets/hero.avif"
import NavigationSection from "./sections/NavigationSection"
import HeroSection from "./sections/HeroSection"
import ManifestoSection from "./sections/ManifestoSection"
import ServiceSection from "./sections/ServiceSection"
import WorkSection from "./sections/WorkSection"
import ProcessSection from "./sections/ProcessSection"
import QuoteSection from "./sections/QuoteSection"
import PricingSection from "./sections/PricingSection"
import Faq from "./sections/Faq"
import FinaleSection from "./sections/FinaleSection"
import FooterSection from "./sections/FooterSection"
import { useLiquidNotification } from "./ui/liquid-glass-notification"
import "../styles/studio-landing.css"
import type {
  CaseStudy,
  BrandLogo,
  PricingPlan,
  Testimonial,
  StudioService,
  StudioLandingProps,
} from "@/src/types/portfolio-types"

export type {
  CaseStudy,
  FaqItem,
  StudioLink,
  BrandLogo,
  BrandMark,
  ProjectMockup,
  PricingPlan,
  Testimonial,
  CanopySeason,
  StudioService,
  ServiceArtwork,
  StudioStat,
  ProcessStep,
  StudioLandingProps,
} from "@/src/types/portfolio-types"

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect


/* ------------------------------------------------------------------ canvas */

/* ------------------------------------------------------------- the page */

export default function StudioLanding({
  brand = "Groundwork",
  links = DEFAULT_LINKS,
  status = null,
  hero,
  logos = DEFAULT_LOGOS as BrandLogo[],
  manifesto = DEFAULT_MANIFESTO,
  stats = DEFAULT_STATS,
  services,
  work,
  process,
  quotes = DEFAULT_QUOTES as Testimonial[],
  pricing,
  faq,
  cta = DEFAULT_CTA,
  footer = DEFAULT_FOOTER,
  email = "hello@groundwork.studio",
  newsletter = false,
  currency = "$",
  season = "summer",
  photo = landingPhoto.src,
  seed = 7,
  theme = "auto",
  themeToggle = true,
  onBook,
  onSubscribe,
  height = "100svh",
  className = "",
}: StudioLandingProps) {
  const notify = useLiquidNotification()
  const uid = "ovs" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const root = React.useRef(null as HTMLDivElement | null)
  const H = { ...DEFAULT_HERO, ...hero }
  const words = H.words && H.words.length ? H.words : DEFAULT_HERO.words
  const svc = services === null ? null : {
    kicker: services?.kicker || "What we grow",
    title: services?.title || "One team for the brand, the product and the code behind it.",
    text: services?.text || "Pick a single sprint or keep the whole crew. Either way you get senior people who have shipped this before.",
    items: services?.items || (DEFAULT_SERVICES as StudioService[]),
  }
  const wk = work === null ? null : {
    kicker: work?.kicker || "Selected work",
    title: work?.title || "Products we helped grow.",
    next: work?.next || "Your product, next",
    items: work?.items || (DEFAULT_CASES as CaseStudy[]),
  }
  const pr = process === null ? null : { kicker: process?.kicker || "How we work", title: process?.title || "From seed to canopy in eight weeks.", steps: process?.steps || DEFAULT_STEPS }
  const pc = pricing === null ? null : {
    kicker: pricing?.kicker || "Engagements",
    title: pricing?.title || "Simple pricing. No surprises at the end of the month.",
    text: pricing?.text || "Every engagement starts with a free 30-minute call and a written plan.",
    plans: pricing?.plans || (DEFAULT_PLANS as PricingPlan[]),
    quarterlyNote: pricing?.quarterlyNote || "Save 10%",
    billingToggle: pricing?.billingToggle,
  }
  const fq = faq === null ? null : { kicker: faq?.kicker || "Questions", title: faq?.title || "Things founders ask us first.", text: faq?.text || "Anything else, write to us. A founder answers every email.", items: faq?.items || DEFAULT_FAQ }
  const ft = footer === null ? null : {
    columns: footer?.columns || DEFAULT_FOOTER.columns,
    city: footer?.city || DEFAULT_FOOTER.city,
    timeZone: footer?.timeZone || DEFAULT_FOOTER.timeZone,
    note: footer?.note || DEFAULT_FOOTER.note,
  }
  const pal = SEASONS[season] || SEASONS.summer

  const [scheme, setScheme] = React.useState("light" as "light" | "dark")
  const [override, setOverride] = React.useState(null as null | "light" | "dark")
  const [still, setStill] = React.useState(false)
  const [menu, setMenu] = React.useState(false)
  const [photoFail, setPhotoFail] = React.useState(false)
  const usePhoto = !!photo && !photoFail
  const [active, setActive] = React.useState("")
  const [svcOpen, setSvcOpen] = React.useState(-1)
  const [svcHover, setSvcHover] = React.useState(0)
  const [quarterly, setQuarterly] = React.useState(false)
  const [faqOpen, setFaqOpen] = React.useState(0)
  const [quote, setQuote] = React.useState(0)
  const [quotePaused, setQuotePaused] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [mail, setMail] = React.useState("")
  const [mailState, setMailState] = React.useState("idle" as "idle" | "sending" | "done" | "error" | "invalid")
  const [caseIdx, setCaseIdx] = React.useState(0)
  const heroIn = React.useRef(null as null | (() => void))
  const heroReady = React.useRef(false)
  const gust = React.useRef(null as null | ((x: number) => void))

  // scheme: an explicit theme, else the nav switch, else the host's .dark class
  React.useEffect(() => {
    const apply = () => setScheme(override || readScheme(theme))
    apply()
    if (theme !== "auto" || override) return
    const mo = new MutationObserver(apply)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => mo.disconnect()
  }, [theme, override])

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setStill(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  const go = React.useCallback((href?: string) => (e?: React.MouseEvent) => {
    if (!href || !href.startsWith("#") || href.length < 2) return
    const el = root.current?.querySelector('[data-sec="' + href.slice(1) + '"]')
    if (!el) return
    e?.preventDefault()
    setMenu(false)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
  }, [])

  const book = (from: string) => (e: React.MouseEvent) => {
    if (onBook) {
      e.preventDefault()
      onBook(from)
    } else go("#contact")(e)
  }

  // nav: stay visible while scrolling, use a solid surface after leaving the hero, and track the active section
  React.useEffect(() => {
    const r = root.current
    if (!r) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        const top = r.getBoundingClientRect().top + y
        r.toggleAttribute("data-solid", y > top + 40)
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.sec || "")
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    r.querySelectorAll("[data-sec]").forEach((s) => io.observe(s))
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  // phone menu: Escape closes, focus moves in and comes back
  const menuBtn = React.useRef(null as HTMLButtonElement | null)
  const sheet = React.useRef(null as HTMLDivElement | null)
  React.useEffect(() => {
    if (!menu) return
    const first = sheet.current?.querySelector("a,button") as HTMLElement | null
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false)
        menuBtn.current?.focus()
      }
      if (e.key === "Tab" && sheet.current) {
        const f = Array.from(sheet.current.querySelectorAll("a,button")) as HTMLElement[]
        if (!f.length) return
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault()
          f[f.length - 1].focus()
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault()
          f[0].focus()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menu])

  // Rebuild the storyboard only when the photo falls back to the generated canopy.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useIso(() => setupStudioLandingMotion(root.current, { heroIn, heroReady, gust, setCaseIdx }), [usePhoto])

  const onHeroReady = React.useCallback(() => {
    heroReady.current = true
    heroIn.current?.()
  }, [])

  useIso(() => {
    if (still || !root.current) return
    return animateQuoteReveal(root.current)
  }, [quote, still])

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
      notify({ title: "Email copied", message: `${email} is ready to paste into your email app.` })
    } catch {
      notify({ title: "Couldn’t copy email", message: `Copy ${email} from the address shown on the page.` })
    }
  }

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isEmail(mail)) {
      setMailState("invalid")
      return
    }
    setMailState("sending")
    let ok = true
    try {
      const res = onSubscribe ? await onSubscribe(mail.trim()) : await new Promise((r) => window.setTimeout(() => r(true), 700))
      if (res === false) ok = false
    } catch {
      ok = false
    }
    setMailState(ok ? "done" : "error")
    if (ok) setMail("")
  }

  const qs = quotes || []
  const curQuote = qs[quote % Math.max(1, qs.length)]
  const style = {
    "--ovs-h": height,
    "--ovs-accent": pal.accent,
    "--ovs-soft": pal.soft,
  } as React.CSSProperties

  const sectionProps = {
    root, uid, className, style, scheme, season, usePhoto, brand, links, status,
    hero: { ...H, words }, logos, themeToggle, setOverride, menuBtn, menu, setMenu, sheet, go, book, still, gust, photo, seed,
    onHeroReady, setPhotoFail, palette: pal, active, manifesto, stats, services: svc, serviceItems: svc?.items || [],
    serviceHover: svcHover, setServiceHover: setSvcHover, serviceOpen: svcOpen, setServiceOpen: setSvcOpen,
    work: wk, caseIndex: caseIdx, process: pr, currentQuote: curQuote, quotes: qs,
    quoteIndex: quote, setQuoteIndex: setQuote, quotePaused, setQuotePaused, pricing: pc, quarterly, setQuarterly, currency,
    faq: fq, faqOpen, setFaqOpen, cta, hasBookingHandler: !!onBook, email, copied, copyEmail, newsletter, subscribe,
    mail, setMail, mailState, setMailState, footer: ft,
  }

  return (
    <div ref={root} className={"ovs-root " + className} data-scheme={scheme} data-season={season} data-photo={usePhoto ? "" : undefined} data-menu={menu ? "" : undefined} style={style}>
      <a className="ovs-skip" href={"#" + uid + "main"}>Skip to content</a>
      <NavigationSection {...sectionProps} />
      <main id={uid + "main"}>
        <HeroSection {...sectionProps} />
        <ManifestoSection {...sectionProps} />
        <ServiceSection {...sectionProps} />
        <WorkSection {...sectionProps} />
        <ProcessSection {...sectionProps} />
        <QuoteSection {...sectionProps} />
        <PricingSection {...sectionProps} />
        <Faq {...sectionProps} />
        <FinaleSection {...sectionProps} />
      </main>
      <FooterSection {...sectionProps} />
    </div>
  )
}
