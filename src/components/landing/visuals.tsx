"use client"

import * as React from "react"
import { gsap } from "gsap"
import { CultureServiceIcon, FoodServiceIcon, JourneyServiceIcon, NatureServiceIcon, LeafMarkIcon, KnotMarkIcon, ScribeMarkIcon, SlashMarkIcon, VennMarkIcon, WatchMarkIcon, GrowingTreeIcon } from "@/src/assets/icons"
import type { BrandLogo, BrandMark as BrandMarkType, ServiceArtwork } from "@/src/types/portfolio-types"
import { CONDENSE, NBSP } from "@/src/data/landing-defaults"
import { mulberry32 } from "./canopy"

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

/* ------------------------------------------------------------------- marks */

export function Mark({ kind, uid }: { kind?: BrandMarkType; uid: string }) {
  switch (kind) {
    case "watch": return <WatchMarkIcon />
    case "slash": return <SlashMarkIcon uid={uid} />
    case "scribe": return <ScribeMarkIcon />
    case "knot": return <KnotMarkIcon />
    case "venn": return <VennMarkIcon />
    default: return <LeafMarkIcon />
  }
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
  switch (art) {
    case "culture":
      return <CultureServiceIcon />
    case "food":
      return <FoodServiceIcon />
    case "nature":
      return <NatureServiceIcon />
    case "journey":
    default:
      return <JourneyServiceIcon />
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
  return <GrowingTreeIcon crown={crown} tips={tips} />
}
