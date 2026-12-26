"use client"

import { GrowingTree, Kicker, Split } from "@/src/components/studio-landing/visuals"
import type { StudioLandingSectionsProps } from "@/src/types/studio-landing-sections"

type Props = Pick<StudioLandingSectionsProps, "process" | "seed" | "uid">

export default function ProcessSection(props: Props) {
  const { process: pr, seed, uid } = props
  return (
    <>
{pr ? (
          <section className="ovs-sec ovs-process" data-process data-sec="process" aria-labelledby={uid + "pr"}>
            <div className="ovs-wrap">
              <Kicker n="04" text={pr.kicker} />
              <span id={uid + "pr"}>
                <Split text={pr.title} className="ovs-h2 ovs-h2-wide" />
              </span>
              <div className="ovs-proc-grid">
                <div className="ovs-tree-col">
                  <div className="ovs-tree-stick">
                    <GrowingTree seed={seed} />
                  </div>
                </div>
                <ol className="ovs-steps">
                  {pr.steps.map((s, i) => (
                    <li key={s.name} className="ovs-step">
                      <p className="ovs-step-k">
                        <span>0{i + 1}</span>
                        <b>{s.name}</b>
                        <em>{s.when}</em>
                      </p>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        ) : null}
    </>
  )
}
