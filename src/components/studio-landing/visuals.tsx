"use client"

import * as React from "react"
import { gsap } from "gsap"
import type { CaseStudy, BrandLogo, BrandMark, ServiceArtwork } from "@/src/types/portfolio-types"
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
  const measure = React.useRef(null as HTMLSpanElement | null)
  const paused = React.useRef(false)
  const first = React.useRef(true)

  useIso(() => {
    const b = box.current
    const w = word.current
    const m = measure.current
    if (!b || !w || !m) return
    const current = m.children.item(i) as HTMLElement | null
    if (!current) return
    const width = current.offsetWidth * CONDENSE
    if (first.current || still) {
      first.current = false
      b.style.width = width + "px"
      return
    }
    gsap.to(b, { width, duration: 0.58, ease: "power3.inOut", overwrite: "auto" })
    const ctx = gsap.context(() => {
      gsap.fromTo(w.children, { yPercent: 105, rotateX: -80, opacity: 0, filter: "blur(6px)" }, { yPercent: 0, rotateX: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, stagger: 0.045, ease: "expo.out", delay: 0.12, clearProps: "filter" })
    })
    return () => {
      ctx.revert()
      gsap.killTweensOf(b)
    }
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

  // Re-measure each word when the font changes size, then keep the active slot fitted.
  React.useEffect(() => {
    const ro = new ResizeObserver(() => {
      const b = box.current
      const m = measure.current
      const current = m?.children.item(i) as HTMLElement | null | undefined
      if (b && current) {
        gsap.to(b, { width: current.offsetWidth * CONDENSE, duration: 0.2, ease: "power2.out", overwrite: "auto" })
      }
    })
    if (measure.current) ro.observe(measure.current)
    return () => ro.disconnect()
  }, [i, words.length])

  return (
    <span className="ovs-morph" ref={box} onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <span className="ovs-morph-word" ref={word} key={i}>
        {Array.from(words[i] || "").map((ch, k) => (
          <span key={k} className="ovs-ch">
            {ch === " " ? NBSP : ch}
          </span>
        ))}
      </span>
      <span className="ovs-morph-measure" ref={measure} aria-hidden="true">
        {words.map((value, index) => (
          <span className="ovs-morph-word" key={index}>
            {Array.from(value).map((ch, k) => (
              <span key={k} className="ovs-ch">{ch}</span>
            ))}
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
  const common = { className: "ovs-svg", viewBox: "0 0 240 160", "aria-hidden": true as const }
  switch (art) {
    case "culture":
      return (
        <svg {...common}>
          <rect width="240" height="160" fill="var(--ovs-soft)" />
          <circle cx="190" cy="35" r="19" fill="var(--ovs-accent)" opacity=".7" />
          <path d="M0 130h240v30H0z" fill="var(--ovs-leaf2)" />
          <path d="M26 130V77l34-25 34 25v53M116 130V66l40-31 40 31v64" fill="var(--ovs-card)" stroke="var(--ovs-bark)" strokeWidth="3" />
          <path d="M42 130V91h17v39m37 0V91h17v39m22 0V78h21v52m21 0V78h21v52" fill="var(--ovs-accent)" opacity=".72" />
          <path d="M20 130h200" stroke="var(--ovs-bark)" strokeWidth="3" />
        </svg>
      )
    case "food":
      return (
        <svg {...common}>
          <rect width="240" height="160" fill="var(--ovs-soft)" />
          <path d="M0 118h240v42H0z" fill="var(--ovs-leaf2)" opacity=".65" />
          <path d="M27 122h186l-12-53H39z" fill="var(--ovs-card)" stroke="var(--ovs-bark)" strokeWidth="3" />
          <path d="M53 122l-9 38m144-38 9 38" stroke="var(--ovs-bark)" strokeWidth="4" />
          <ellipse cx="120" cy="83" rx="43" ry="25" fill="var(--ovs-accent)" />
          <ellipse cx="120" cy="79" rx="34" ry="18" fill="var(--ovs-card)" />
          <circle cx="107" cy="77" r="8" fill="var(--ovs-soft)"/><circle cx="128" cy="86" r="7" fill="var(--ovs-leaf2)"/><circle cx="137" cy="71" r="5" fill="var(--ovs-accent)" />
          <path d="M65 52c0-13 10-23 23-23s23 10 23 23m13 0c0-13 10-23 23-23s23 10 23 23" fill="none" stroke="var(--ovs-bark)" strokeWidth="3" />
        </svg>
      )
    case "nature":
      return (
        <svg {...common}>
          <rect width="240" height="160" fill="var(--ovs-soft)" />
          <circle cx="187" cy="36" r="20" fill="var(--ovs-accent)" opacity=".7" />
          <path d="M0 112 63 53l52 56 40-44 85 65v30H0z" fill="var(--ovs-bark)" opacity=".6" />
          <path d="m0 126 70-48 49 40 39-33 82 51v24H0z" fill="var(--ovs-accent)" opacity=".78" />
          <path d="M0 133c42-10 70 10 112 0s74-9 128 1v26H0z" fill="var(--ovs-leaf2)" />
          <path d="M38 125c7-24 10-41 8-58m0 28c-15-3-22-10-27-20m28 8c13-5 19-13 22-24m110 66c4-20 3-35-2-48m2 29c-11-3-17-9-21-17m20 8c10-4 15-10 18-18" fill="none" stroke="var(--ovs-bark)" strokeWidth="4" strokeLinecap="round" />
          <path d="M28 80c-12-9-18-7-20-1 8 8 14 8 20 1m24-10c4-13 11-16 17-12-2 11-8 16-17 12m104 45c-9-8-15-7-18-1 7 8 12 8 18 1m18-25c3-12 10-15 15-11-1 10-7 14-15 11" fill="var(--ovs-leaf2)" />
        </svg>
      )
    case "journey":
    default:
      return (
        <svg {...common}>
          <rect width="240" height="160" fill="var(--ovs-soft)" />
          <circle cx="188" cy="34" r="19" fill="var(--ovs-accent)" opacity=".72" />
          <path d="M0 122 48 89l35 23 42-55 42 50 29-20 44 31v42H0z" fill="var(--ovs-leaf2)" opacity=".75" />
          <path d="M0 139h240v21H0z" fill="var(--ovs-bark)" opacity=".56" />
          <path d="M25 128c28-26 45 9 69-10s39 8 60-12 31 5 60-10" fill="none" stroke="var(--ovs-card)" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" />
          <path d="M44 63a25 25 0 1 1 50 0c0 20-25 42-25 42S44 83 44 63z" fill="var(--ovs-accent)" />
          <circle cx="69" cy="62" r="8" fill="var(--ovs-card)" />
          <path d="m158 36 8 18 18 8-18 8-8 18-8-18-18-8 18-8z" fill="var(--ovs-card)" stroke="var(--ovs-bark)" strokeWidth="2" />
        </svg>
      )
  }
}

/*the tree */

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

