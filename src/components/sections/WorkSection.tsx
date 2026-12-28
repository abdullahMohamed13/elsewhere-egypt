"use client";

import * as React from "react";
import { Arrow, BrandMark } from "@/src/assets/icons";
import { Kicker, Mark, Split } from "@/src/components/landing/visuals";
import ImageSkeleton from "@/src/components/ui/image-skeleton";
import type { PageSectionProps } from "@/src/types/page-section-props";

type Props = Pick<
	PageSectionProps,
	"work" | "caseIndex" | "uid" | "go" | "book"
>;

function ProjectImage({
	src,
	alt,
	width,
	height,
}: {
	src: string;
	alt: string;
	width: number;
	height: number;
}) {
	const [loaded, setLoaded] = React.useState(false);
	const imageRef = React.useRef<HTMLImageElement>(null);
	React.useEffect(() => {
		const image = imageRef.current;
		if (image?.complete && image.naturalWidth > 0) setLoaded(true);
	}, [src]);

	return (
		<>
			{!loaded ? <ImageSkeleton /> : null}
			<img
				ref={imageRef}
				className={`ovs-card-image${loaded ? " is-loaded" : ""}`}
				src={src}
				alt={alt}
				srcSet={`${src.replace("960", "480")} 480w, ${src.replace("960", "720")} 720w, ${src} 960w, ${src.replace("960", "1600")} 1600w`}
				sizes="(max-width: 760px) calc(100vw - 40px), 58vw"
				width={width}
				height={height}
				loading="lazy"
				decoding="async"
				onLoad={() => setLoaded(true)}
			/>
		</>
	);
}

export default function WorkSection(props: Props) {
	const { work: wk, caseIndex: caseIdx, uid, go, book } = props;
	return (
		<>
			{wk ? (
				<section
					className="ovs-work"
					id="work"
					data-work
					data-sec="work"
					aria-labelledby={uid + "wk"}
				>
					<div className="ovs-work-stage" data-workstage>
						<div className="ovs-wrap ovs-work-head">
							<div>
								<Kicker n="03" text={wk.kicker} />
								<span id={uid + "wk"}>
									<Split text={wk.title} className="ovs-h2" />
								</span>
							</div>
							<div className="ovs-work-meter" aria-hidden="true">
								<span className="ovs-work-count">
									{String(caseIdx + 1).padStart(2, "0")} /{" "}
									{String(wk.items.length + 1).padStart(2, "0")}
								</span>
								<span className="ovs-work-track">
									<i data-bar />
								</span>
							</div>
						</div>
						<div className="ovs-track" data-track>
							{wk.items.map((c, i) => (
								<article
									key={c.client + i}
									className="ovs-card"
									data-card
									style={
										{
											"--t1": (c.tint || ["#dfe8d6", "#9fbf7a"])[0],
											"--t2": (c.tint || ["#dfe8d6", "#9fbf7a"])[1],
										} as React.CSSProperties
									}
								>
									<a
										href={c.href || "#contact"}
										onClick={c.href ? undefined : book("work")}
										className="ovs-card-link"
										aria-label={c.client + ": " + c.title}
									>
										<div className="ovs-card-art">
											{c.image ? (
												<ProjectImage
													src={c.image}
													alt={c.imageAlt || c.title}
													width={c.imageWidth || 1600}
													height={c.imageHeight || 900}
												/>
											) : null}
										</div>
										<div className="ovs-card-meta">
											<p className="ovs-card-client">
												<Mark kind={c.mark} uid={uid + "c" + i} />
												{c.client}
												<span>{c.kind}</span>
											</p>
											<h3 className="ovs-card-title">{c.title}</h3>
											<p className="ovs-card-metric">
												<b>{c.metric}</b>
												<span>{c.metricLabel}</span>
											</p>
										</div>
									</a>
								</article>
							))}
							<article className="ovs-card ovs-card-next" data-card>
								<a
									href="#contact"
									onClick={book("work")}
									className="ovs-card-link"
								>
									<BrandMark />
									<span className="ovs-card-next-t">{wk.next}</span>
									<span className="ovs-btn ovs-btn-dark">
										Find your next journey <Arrow />
									</span>
								</a>
							</article>
						</div>
					</div>
				</section>
			) : null}
		</>
	);
}
