"use client"

import * as React from "react"
import { Arrow } from "@/src/assets/icons"
import { Kicker, Magnet, Split } from "@/src/components/studio-landing/visuals"
import { animatePriceValue, resetPlanCard, tiltPlanCard } from "@/src/lib/motion"
import { formatNumber, planPrice } from "@/src/utils/studio-landing"
import type { StudioLandingSectionsProps } from "@/src/types/studio-landing-sections"

type Props = Pick<StudioLandingSectionsProps, "pricing" | "quarterly" | "setQuarterly" | "uid" | "still" | "currency" | "book">

function Price({ value, currency, still }: { value: number; currency: string; still: boolean }) {
  const ref = React.useRef<HTMLSpanElement | null>(null)
  const last = React.useRef(value)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const from = last.current
    last.current = value
    if (still || from === value) {
      el.textContent = currency + formatNumber(value)
      return
    }
    return animatePriceValue(el, from, value, currency)
  }, [value, currency, still])
  return <span ref={ref}>{currency + formatNumber(value)}</span>
}

export default function PricingSection(props: Props) {
  const { pricing: pc, quarterly, setQuarterly, uid, still, currency, book } = props
  return (
    <>
{pc ? (
          <section className="ovs-sec ovs-pricing" data-sec="pricing" aria-labelledby={uid + "pc"}>
            <div className="ovs-wrap">
              <div className="ovs-head">
                <div>
                  <Kicker n="05" text={pc.kicker} />
                  <span id={uid + "pc"}>
                    <Split text={pc.title} className="ovs-h2" />
                  </span>
                </div>
                <div className="ovs-head-side" data-rv>
                  <p className="ovs-lede">{pc.text}</p>
                  {pc.billingToggle !== false ? <div className="ovs-seg" role="group" aria-label="Billing" data-q={quarterly ? "" : undefined}>
                    <span className="ovs-seg-pill" aria-hidden="true" />
                    <button type="button" aria-pressed={!quarterly} onClick={() => setQuarterly(false)}>
                      Monthly
                    </button>
                    <button type="button" aria-pressed={quarterly} onClick={() => setQuarterly(true)}>
                      Quarterly <em>{pc.quarterlyNote}</em>
                    </button>
                  </div> : null}
                </div>
              </div>
              <div className="ovs-plans">
                {pc.plans.map((p) => {
                  const v = planPrice(p, quarterly)
                  return (
                    <div
                      key={p.name}
                      className="ovs-plan"
                      data-featured={p.featured ? "" : undefined}
                      data-rv
                      onPointerMove={(e) => {
                        if (still || e.pointerType !== "mouse") return
                        tiltPlanCard(e.currentTarget, e.clientX, e.clientY)
                      }}
                      onPointerLeave={(e) => resetPlanCard(e.currentTarget)}
                    >
                      {p.featured ? <span className="ovs-plan-ring" aria-hidden="true" /> : null}
                      <div className="ovs-plan-in">
                        <p className="ovs-plan-name">
                          {p.name}
                          {p.badge ? <span>{p.badge}</span> : null}
                        </p>
                        <p className="ovs-plan-price">
                          {v === null ? <span>Custom</span> : <Price value={v} currency={currency} still={still} />}
                          {v !== null ? <small>{p.unit === "/mo" ? "/month" : p.unit || ""}</small> : null}
                        </p>
                        <p className="ovs-plan-text">{p.text}</p>
                        <ul>
                          {p.features.map((f) => (
                            <li key={f}>
                              <svg className="ovs-svg" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              {f}
                            </li>
                          ))}
                        </ul>
                        <a href="#contact" className={"ovs-btn " + (p.featured ? "ovs-btn-lime" : "ovs-btn-line")} onClick={book("plan:" + p.name)}>
                          {p.cta} <Arrow />
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        ) : null}
    </>
  )
}
