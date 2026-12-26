"use client"

import * as React from "react"
import { gsap } from "gsap"
import type { CaseStudy, BrandLogo, BrandMark, ProjectMockup, ServiceArtwork } from "@/src/types/portfolio-types"
import { BrandServiceIcon, CodeServiceIcon, ProductServiceIcon, SiteServiceIcon, SystemServiceIcon } from "@/src/assets/icons"
import { CONDENSE, NBSP } from "@/src/data/studio-landing"
import { mulberry32 } from "./canopy"

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

/* ------------------------------------------------------------------- marks */

export function Mark({ kind, uid }: { kind?: BrandMark; uid: string }) {
  const common = { className: "ovs-svg", viewBox: "0 0 24 24", "aria-hidden": true as const }
  switch (kind) {
    case "watch":
      return (
        <svg {...common} viewBox="0 0 30 24">
          <path fill="currentColor" d="M1 4.5h5.4l3.2 9.6 3.1-9.6h4.6l3.1 9.6 3.2-9.6H29L22.6 20h-4.4L15 10.6 11.8 20H7.4z" />
        </svg>
      )
    case "slash":
      return (
        <svg {...common}>
          <defs>
            <mask id={uid + "sl"}>
              <rect width="24" height="24" fill="#fff" />
              <path d="M16.2 7.6c-.9-1-2.3-1.6-4-1.6-2.2 0-3.8 1.1-3.8 2.8 0 1.8 1.6 2.4 3.8 2.9 2.3.5 3.9 1.2 3.9 3.1 0 1.8-1.7 3.1-4 3.1-1.8 0-3.3-.7-4.3-1.9" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
            </mask>
          </defs>
          <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill="currentColor" mask={"url(#" + uid + "sl)"} />
        </svg>
      )
    case "scribe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M16.6 9.2A5.2 5.2 0 1 0 17 14.6M12 12h5.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    case "knot":
      return (
        <svg {...common}>
          <path fill="currentColor" d="M12 1.5c2.7 2.8 2.7 5.8 0 8.6-2.7-2.8-2.7-5.8 0-8.6zm0 12.4c2.7 2.8 2.7 5.8 0 8.6-2.7-2.8-2.7-5.8 0-8.6zM1.5 12c2.8-2.7 5.8-2.7 8.6 0-2.8 2.7-5.8 2.7-8.6 0zm12.4 0c2.8-2.7 5.8-2.7 8.6 0-2.8 2.7-5.8 2.7-8.6 0z" />
        </svg>
      )
    case "venn":
      return (
        <svg {...common} viewBox="0 0 34 24">
          <path d="M10 3.5 18.5 12 10 20.5 1.5 12zM24 3.5 32.5 12 24 20.5 15.5 12z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path fill="currentColor" d="M20 3.5C11 3.6 4.5 8.4 4.5 15c0 1.8.5 3.4 1.4 4.6L3.6 22l1.1 1 2.3-2.3c1.3.9 2.9 1.4 4.6 1.4 6.6 0 9.6-7.6 8.4-18.6zM9 17.6c2.4-3.6 5-6.1 8.3-8.2-2.6 2.6-4.9 5.3-7.2 9z" />
        </svg>
      )
  }
}

/** The studio's mark: leaves in a ring around a patch of sky. */
export function BrandMark() {
  return (
    <svg className="ovs-svg ovs-brandmark" viewBox="0 0 32 32" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={"rotate(" + i * 45 + " 16 16)"} d="M16 1.6c2.6 1.9 3.6 4.4 2.6 7.2-.6 1.6-1.6 2.4-2.6 2.8-1-.4-2-1.2-2.6-2.8-1-2.8 0-5.3 2.6-7.2z" fill="currentColor" opacity={i % 2 ? 0.55 : 1} />
      ))}
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
    </svg>
  )
}

export function Logo({ logo, uid }: { logo: BrandLogo; uid: string }) {
  return (
    <span className={"ovs-logo ovs-logo-" + (logo.type || "sans")}>
      <Mark kind={logo.mark} uid={uid} />
      <span>{logo.name}</span>
    </span>
  )
}

/* -------------------------------------------------------------- word morph */

// a plain space inside an inline-block letter collapses to nothing

export function WordMorph({ words, still }: { words: string[]; still: boolean }) {
  const [i, setI] = React.useState(0)
  const box = React.useRef(null as HTMLSpanElement | null)
  const word = React.useRef(null as HTMLSpanElement | null)
  const paused = React.useRef(false)
  const first = React.useRef(true)

  useIso(() => {
    const b = box.current
    const w = word.current
    if (!b || !w) return
    const width = w.offsetWidth * CONDENSE
    if (first.current || still) {
      first.current = false
      b.style.width = width + "px"
      return
    }
    const ctx = gsap.context(() => {
      gsap.to(b, { width, duration: 0.7, ease: "expo.inOut" })
      gsap.fromTo(w.children, { yPercent: 105, rotateX: -80, opacity: 0, filter: "blur(6px)" }, { yPercent: 0, rotateX: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, stagger: 0.045, ease: "expo.out", delay: 0.12, clearProps: "filter" })
    })
    return () => ctx.revert()
  }, [i, still])

  React.useEffect(() => {
    if (still || words.length < 2) return
    const t = window.setInterval(() => {
      const w = word.current
      if (paused.current || !w || document.hidden) return
      gsap.to(w.children, {
        yPercent: -105,
        rotateX: 80,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.45,
        stagger: 0.03,
        ease: "power3.in",
        onComplete: () => setI((v) => (v + 1) % words.length),
      })
    }, 3200)
    return () => window.clearInterval(t)
  }, [still, words.length])

  // resize with the font (it scales with the viewport)
  React.useEffect(() => {
    const ro = new ResizeObserver(() => {
      if (box.current && word.current) box.current.style.width = word.current.offsetWidth * CONDENSE + "px"
    })
    if (word.current) ro.observe(word.current)
    return () => ro.disconnect()
  }, [i])

  return (
    <span className="ovs-morph" ref={box} onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <span className="ovs-morph-word" ref={word} key={i}>
        {Array.from(words[i] || "").map((ch, k) => (
          <span key={k} className="ovs-ch">
            {ch === " " ? NBSP : ch}
          </span>
        ))}
      </span>
    </span>
  )
}

/* ---------------------------------------------------------- little pieces */

export function Split({ text, className, as = "h2" }: { text: string; className?: string; as?: "h2" | "h3" | "p" }) {
  const Tag = as
  const words = text.split(" ")
  return (
    <Tag className={className} data-split>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="ovs-w">
            <span data-w>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Tag>
  )
}

export function Kicker({ n, text }: { n: string; text: string }) {
  return (
    <p className="ovs-kicker" data-rv>
      <span className="ovs-kicker-n">( {n} )</span>
      <span>{text}</span>
    </p>
  )
}

/** A button that leans toward the pointer. */
export function Magnet({ children, className, onClick, href, label }: { children: React.ReactNode; className: string; onClick?: (e: React.MouseEvent) => void; href?: string; label?: string }) {
  const ref = React.useRef(null as HTMLAnchorElement | null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.32, duration: 0.4, ease: "power3.out" })
  }
  const leave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.45)" })
  }
  return (
    <a ref={ref} href={href || "#contact"} className={className} onClick={onClick} onPointerMove={move} onPointerLeave={leave} aria-label={label}>
      {children}
    </a>
  )
}

/* ------------------------------------------------------- service previews */

export function ServiceArt({ art }: { art?: ServiceArtwork }) {
  switch (art) {
    case "brand":
      return <BrandServiceIcon />
    case "product":
      return <ProductServiceIcon />
    case "site":
      return <SiteServiceIcon />
    case "code":
      return <CodeServiceIcon />
    default:
      return <SystemServiceIcon />
  }
}

/* -------------------------------------------------------------- case mocks */

export function CaseMock({ mock, name }: { mock?: ProjectMockup; name: string }) {
  if (mock === "mobile")
    return (
      <div className="ovs-mock ovs-mock-phone" data-mock>
        <div className="ovs-phone-notch" />
        <p className="ovs-mk-sm">Shared balance</p>
        <p className="ovs-mk-big">$8,240.12</p>
        <div className="ovs-phone-split">
          <span style={{ width: "58%" }} />
          <span style={{ width: "42%" }} />
        </div>
        {["Groceries", "Rent", "Trip fund"].map((t, i) => (
          <div className="ovs-mk-row" key={t}>
            <i style={{ background: ["var(--ovs-accent)", "#7d9cc4", "#c9a865"][i] }} />
            <span>{t}</span>
            <b>{["$184", "$1,450", "$620"][i]}</b>
          </div>
        ))}
      </div>
    )
  return (
    <div className="ovs-mock" data-mock>
      <div className="ovs-mk-bar">
        <i />
        <i />
        <i />
        <span>{name.toLowerCase()}.app</span>
      </div>
      <div className="ovs-mk-body">
        <div className="ovs-mk-side">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} data-on={i === 1 ? "" : undefined} />
          ))}
        </div>
        {mock === "chat" ? (
          <div className="ovs-mk-main">
            <div className="ovs-bubble">Pricing pushback, 3 min in. Try anchoring on the team plan.</div>
            <div className="ovs-bubble ovs-bubble-me">Nice. Mention the onboarding call?</div>
            <div className="ovs-bubble">Yes. Close rate goes up 18% when you do.</div>
            <div className="ovs-mk-wave">
              {Array.from({ length: 28 }, (_, i) => (
                <i key={i} style={{ height: Math.round((6 + Math.abs(Math.sin(i * 1.7)) * 22) * 1000) / 1000 + "px" }} />
              ))}
            </div>
          </div>
        ) : mock === "doc" ? (
          <div className="ovs-mk-main">
            <p className="ovs-mk-sm">Visit summary, auto-drafted</p>
            <p className="ovs-mk-h">Follow-up, knee pain</p>
            {[92, 78, 86, 60].map((w, i) => (
              <span className="ovs-mk-line" key={i} style={{ width: w + "%" }} />
            ))}
            <div className="ovs-mk-chips">
              <span>ICD-10 M25.561</span>
              <span>Plan reviewed</span>
            </div>
            {[70, 84].map((w, i) => (
              <span className="ovs-mk-line" key={i} style={{ width: w + "%" }} />
            ))}
          </div>
        ) : (
          <div className="ovs-mk-main">
            <div className="ovs-mk-kpis">
              {[["Active crews", "2,048"], ["On site", "1,612"], ["Alerts", "3"]].map((k) => (
                <div key={k[0]}>
                  <span>{k[0]}</span>
                  <b>{k[1]}</b>
                </div>
              ))}
            </div>
            <svg className="ovs-svg ovs-mk-chart" viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 90 C 30 84, 50 70, 80 74 S 130 50, 160 54 S 210 30, 240 28 S 280 14, 300 10 V110 H0z" fill="var(--ovs-soft)" opacity="0.5" />
              <path d="M0 90 C 30 84, 50 70, 80 74 S 130 50, 160 54 S 210 30, 240 28 S 280 14, 300 10" fill="none" stroke="var(--ovs-accent)" strokeWidth="2.5" />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- the tree */

export function GrowingTree({ seed }: { seed: number }) {
  const stable = (value: number) => Math.round(value * 1000) / 1000
  const crown = React.useMemo(() => {
    const r = mulberry32(seed + 404)
    return Array.from({ length: 46 }, () => {
      const a = r() * Math.PI * 2
      const d = Math.sqrt(r())
      return {
        x: stable(182 + Math.cos(a) * d * 128),
        y: stable(132 + Math.sin(a) * d * 86),
        r: stable(10 + r() * 16),
        l: stable(r()),
      }
    })
  }, [seed])
  const tips = [
    [[96, 332], [262, 306]],
    [[70, 214], [292, 186], [122, 270]],
  ]
  return (
    <svg className="ovs-svg ovs-tree" viewBox="0 0 360 540" aria-hidden="true">
      <circle data-sun cx="300" cy="70" r="26" fill="var(--ovs-soft)" opacity="0.8" />
      <ellipse cx="180" cy="508" rx="130" ry="12" fill="var(--ovs-line)" />
      <g fill="none" stroke="var(--ovs-bark)" strokeLinecap="round">
        <path data-grow="0" pathLength={1} strokeWidth="9" d="M180 506 C 176 440, 188 380, 180 320 S 172 200, 182 120" />
        <path data-grow="1" pathLength={1} strokeWidth="4.5" d="M181 386 C 152 366, 122 354, 96 332" />
        <path data-grow="1" pathLength={1} strokeWidth="4.5" d="M180 356 C 210 340, 238 326, 262 306" />
        <path data-grow="2" pathLength={1} strokeWidth="3.5" d="M178 262 C 140 244, 104 238, 70 214" />
        <path data-grow="2" pathLength={1} strokeWidth="3.5" d="M182 232 C 220 216, 262 208, 292 186" />
        <path data-grow="2" pathLength={1} strokeWidth="3" d="M180 300 C 160 292, 140 286, 122 270" />
      </g>
      <g data-leaves="0">
        <path d="M180 470c-18-2-30-12-32-26 16 0 28 8 32 26z" fill="var(--ovs-accent)" />
        <path d="M181 462c16-6 30-4 38 8-14 6-28 4-38-8z" fill="var(--ovs-soft)" />
      </g>
      {tips.map((set, s) => (
        <g data-leaves={s + 1} key={s}>
          {set.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="17" fill="var(--ovs-accent)" />
              <circle cx={x + 9} cy={y - 8} r="12" fill="var(--ovs-soft)" />
              <circle cx={x - 10} cy={y - 5} r="9" fill="var(--ovs-leaf2)" />
            </g>
          ))}
        </g>
      ))}
      <g data-leaves="3">
        {crown.map((c, i) => (
          <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={c.l > 0.66 ? "var(--ovs-soft)" : c.l > 0.33 ? "var(--ovs-leaf2)" : "var(--ovs-accent)"} opacity={stable(0.82 + c.l * 0.18)} />
        ))}
      </g>
    </svg>
  )
}

