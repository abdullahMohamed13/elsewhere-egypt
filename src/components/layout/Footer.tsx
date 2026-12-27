import Clock from "@/src/utils/Clock";
import type { LandingPageProps } from "@/src/types/portfolio-types";
import { Clock1, Clock10 } from "lucide-react";

type FooterData = NonNullable<LandingPageProps["footer"]>;

export default function Footer({
	brand,
	email,
	footer,
}: {
	brand: string;
	email: string;
	footer: FooterData | null;
}) {
	if (!footer) return null;
	const columns = footer.columns ?? [];
	const city = footer.city ?? "Cairo, Egypt";
	const timeZone = footer.timeZone ?? "Africa/Cairo";
	const note = footer.note ?? "";
	const shortBrand = brand.replace(/ Egypt$/, "");
	return (
		<footer className="ovs-foot">
			<div className="ovs-wrap">
				<div className="ovs-foot-top ovs-foot-top-simple">
					<div className="ovs-foot-cols">
						{columns.map((column) => (
							<div key={column.title}>
								<p>{column.title}</p>
								<ul>
									{(column.links ?? []).map((link) => (
										<li key={link.label}>
											<a href={link.href || "#"}>{link.label}</a>
										</li>
									))}
								</ul>
							</div>
						))}
						<div>
							<p>{city}</p>
							<ul>
								<li className="ovs-clock">
									<Clock1 />
									<Clock timeZone={timeZone} />
								</li>
								<li>
									<a href={`mailto:${email}`}>{email}</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
			<div className="ovs-wordmark" data-wordmark aria-hidden="true">
				{Array.from(shortBrand).map((character, index) => (
					<span key={index}>{character}</span>
				))}
			</div>
			<div className="ovs-wrap ovs-foot-bottom">
				<span>
					© {new Date().getFullYear()} {brand}
				</span>
				<span>{note}</span>
				<button
					type="button"
					className="ovs-top underline"
					onClick={() =>
						window.scrollTo({
							top: 0,
							behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
								? "auto"
								: "smooth",
						})
					}
				>
					Back to top
				</button>
			</div>
		</footer>
	);
}
