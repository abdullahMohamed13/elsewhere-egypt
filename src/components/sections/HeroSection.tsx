"use client"

import { Canopy, PhotoCanopy } from "@/src/components/studio-landing/canopy"
import { Logo, WordMorph } from "@/src/components/studio-landing/visuals"
import type { StudioLandingSectionsProps } from "@/src/types/landing-section-props"

type Props = Pick<StudioLandingSectionsProps, "usePhoto" | "photo" | "season" | "scheme" | "onHeroReady" | "setPhotoFail" | "seed" | "palette" | "gust" | "status" | "hero" | "logos" | "still" | "uid" | "go">

export default function HeroSection(props: Props) {
  const { usePhoto, photo, season, scheme, onHeroReady, setPhotoFail, seed, palette: pal, gust, status, hero: H, logos, still, uid, go } = props
  const words = H.words
  return (
    <>
<section className="ovs-hero" data-hero data-sec="top" aria-label="Introduction">
          <div
            className="ovs-stage"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a,button")) return
              const b = e.currentTarget.getBoundingClientRect()
              gust.current?.((e.clientX - b.left) / b.width)
            }}
          >
            {usePhoto ? (
              <PhotoCanopy src={photo as string} season={season} scheme={scheme} onReady={onHeroReady} onFail={() => setPhotoFail(true)} />
            ) : (
              <Canopy seed={seed} scheme={scheme} palette={pal} onReady={onHeroReady} />
            )}
            <div className="ovs-falls" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <span key={i} className="ovs-fall" data-fall={i < 5 ? "idle" : "burst"}>
                  <svg className="ovs-svg" viewBox="0 0 24 24" style={{ color: i % 3 ? "var(--ovs-accent)" : "var(--ovs-soft)" }}>
                    <path fill="currentColor" d="M2 12C6 5 14 3.5 22 12c-8 8.5-16 7-20 0z" />
                    <path d="M3 12h17" stroke="rgba(0,0,0,.25)" strokeWidth="0.8" />
                  </svg>
                </span>
              ))}
            </div>
            <div className="ovs-copy">
              {status ? (
                <p className="ovs-status">
                  {status}
                </p>
              ) : null}
              <h1 className="ovs-h1">
                <span className="ovs-line">
                  <span>{H.lead}</span>
                </span>
                <span className="ovs-line">
                  <span>
                    <span className="ovs-sr">{words[0]} </span>
                    <span aria-hidden="true">
                      <WordMorph words={words} still={still} />
                    </span>{" "}
                    {H.tail}
                  </span>
                </span>
              </h1>
              {logos && logos.length ? (
                <>
                  <p className="ovs-trusted">{H.trusted}</p>
                  <div className="ovs-logos" role="list" aria-label={H.trusted}>
                    {[logos.slice(0, 2), logos.slice(2)].map((row, r) =>
                      row.length ? (
                        <div key={r} className="ovs-logo-row">
                          {row.map((l, i) => (
                            <span role="listitem" key={l.name + i}>
                              <Logo logo={l} uid={uid + "h" + r + i} />
                            </span>
                          ))}
                        </div>
                      ) : null,
                    )}
                  </div>
                </>
              ) : null}
            </div>
            {H.cue ? (
              <a className="ovs-cue" href="#about" onClick={go("#about")}>
                <span className="ovs-cue-line" />
                {H.cue}
              </a>
            ) : null}
          </div>
        </section>
    </>
  )
}
