"use client";

import { Arrow } from "@/src/assets/icons";
import { Canopy, PhotoCanopy } from "@/src/components/landing/canopy";
import { Magnet } from "@/src/components/landing/visuals";
import type { PageSectionProps } from "@/src/types/page-section-props";
import { Copy } from "lucide-react";

type Props = Pick<
	PageSectionProps,
	| "cta"
	| "usePhoto"
	| "photo"
	| "season"
	| "scheme"
	| "seed"
	| "palette"
	| "uid"
	| "email"
	| "copied"
	| "hasBookingHandler"
	| "book"
	| "copyEmail"
>;

export default function FinaleSection(props: Props) {
	const {
		cta,
		usePhoto,
		photo,
		season,
		scheme,
		seed,
		palette: pal,
		uid,
		email,
		copied,
		hasBookingHandler,
		book,
		copyEmail,
	} = props;
	return (
		<>
			{cta ? (
				<section
					className="ovs-fin"
					id="contact"
					data-fin
					data-sec="contact"
					aria-labelledby={uid + "cta"}
				>
					<div className="ovs-fin-stage">
						<div className="ovs-window">
							{usePhoto ? (
								<PhotoCanopy
									src={photo as string}
									season={season}
									scheme={scheme}
									alt="Hot air balloons floating over the green fields and desert cliffs of Luxor, Egypt."
									loading="lazy"
								/>
							) : (
								<Canopy seed={seed + 31} scheme={scheme} palette={pal} lazy />
							)}
							<div className="ovs-fin-copy">
								<h2 id={uid + "cta"} className="ovs-fin-h">
									{cta.title || ""}
								</h2>
								<p>{cta.text || ""}</p>
								<div className="ovs-fin-actions">
									<Magnet
										className="ovs-btn ovs-btn-dark ovs-btn-xl"
										href="#contact"
										onClick={hasBookingHandler ? book("finale") : undefined}
									>
										<span>{cta.button || ""}</span>
										<Arrow />
									</Magnet>
									<button
										type="button"
										className="ovs-btn ovs-btn-glass ovs-btn-xl"
										onClick={copyEmail}
									>
										<span aria-live="polite">{copied ? "Copied" : email}</span>
										<Copy className="ovs-svg ovs-arrow" aria-hidden="true" />
									</button>
								</div>
							</div>
						</div>
					</div>
				</section>
			) : null}
		</>
	);
}
