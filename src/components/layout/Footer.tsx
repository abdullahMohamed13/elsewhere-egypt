import Clock from "@/src/components/ui/Clock";
import type { LandingPageProps } from "@/src/types/portfolio-types";
import { CONTACT_WHATSAPP } from "../../../site-config";
import { Clock1 } from "lucide-react";

type FooterData = NonNullable<LandingPageProps["footer"]>;

const WHATSAPP_MESSAGE =
	"Hi Abdallah. I saw your Elsewhere-Egypt website and wanted to reach out.";
const WHATSAPP_HREF = `https://wa.me/${CONTACT_WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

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
	const note = footer.note ?? "";
	const shortBrand = brand.replace(/ Egypt$/, "");
	return (
		<footer className="ovs-foot">
			<div className="ovs-wrap">
				<div className="ovs-foot-top ovs-foot-top-simple">
					<div className="ovs-foot-cols">
						{columns.map((column) => {
							const links =
								column.title === "Dev info"
									? [
											...(column.links ?? []),
											{ label: "WhatsApp", href: WHATSAPP_HREF },
										]
									: (column.links ?? []);
							return (
							<div key={column.title}>
								<p>{column.title}</p>
								<ul>
									{column.timeZone ? (
										<li className="ovs-clock">
											<Clock1 />
											<Clock timeZone={column.timeZone} />
										</li>
									) : null}
									{links.map((link) => (
										<li key={link.label}>
											{link.href === "#contact" ? (
												<a href={`mailto:${email}`}>{link.label}</a>
											) : link.href ? (
												<a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>{link.label}</a>
											) : (
												<span>{link.label}</span>
											)}
										</li>
									))}
								</ul>
							</div>
							);
						})}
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
			</div>
		</footer>
	);
}
