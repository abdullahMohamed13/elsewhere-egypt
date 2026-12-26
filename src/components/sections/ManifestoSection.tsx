"use client"

import * as React from "react"
import { BrandMark, Kicker } from "@/src/components/studio-landing/visuals"
import { formatNumber, manifestoParts } from "@/src/utils/studio-landing"
import type { StudioLandingSectionsProps } from "@/src/types/landing-section-props"

type Props = Pick<StudioLandingSectionsProps, "manifesto" | "stats" | "uid">

export default function ManifestoSection(props: Props) {
  const { manifesto, stats } = props
  return (
    <>
    	{manifesto ? (
          <section className="ovs-sec ovs-manifesto" data-sec="about" aria-label="About">
            <div className="ovs-wrap">
              <Kicker n="01" text={manifesto.kicker || ""} />
              <p className="ovs-man" data-manifesto>
                {manifestoParts(manifesto.text || "").map((p, i) =>
                  p.pic ? (
                    <span key={i} className={"ovs-pic ovs-pic-" + p.pic} aria-hidden="true">
                      {p.pic === "team" ? (
                        <>
                          <i>
                            <b>MO</b>
                          </i>
                          <i>
                            <b>DR</b>
                          </i>
                          <i>
                            <b>PN</b>
                          </i>
                        </>
                      ) : p.pic === "route" ? (
                        <svg className="ovs-svg" viewBox="0 0 80 40">
                          <path d="M14 30c10-16 18 10 29-5s15-5 24-14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 4" />
                          <path d="M14 4a9 9 0 0 0-9 9c0 7 9 17 9 17s9-10 9-17a9 9 0 0 0-9-9z" fill="currentColor" />
                          <circle cx="14" cy="13" r="3" fill="var(--ovs-accent)" />
                          <circle cx="67" cy="11" r="3.5" fill="currentColor" />
                        </svg>
                      ) : (
                        <BrandMark />
                      )}
                    </span>
                  ) : (
                    <React.Fragment key={i}>
                      <span data-mw>{p.word}</span>{" "}
                    </React.Fragment>
                  ),
                )}
              </p>
              {stats && stats.length ? (
                <dl className="ovs-stats">
                  {stats.map((s) => (
                    <div key={s.label} className="ovs-stat" data-rv>
                      <span className="ovs-stat-rule" />
                      <dd data-count={s.value} data-dec={s.decimals || 0} data-pre={s.prefix || ""} data-suf={s.suffix || ""}>
                        {(s.prefix || "") + formatNumber(s.value, s.decimals || 0) + (s.suffix || "")}
                      </dd>
                      <dt>{s.label}</dt>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </section>
        ) : null}
    </>
  )
}
