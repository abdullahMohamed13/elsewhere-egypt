"use client";

import * as React from "react";
import { Arrow, BrandMark } from "@/src/assets/icons";
import { Magnet } from "@/src/components/landing/visuals";
import type { LandingLink } from "@/src/types/portfolio-types";

type Props = {
	brand: string;
	links: LandingLink[];
	menu: boolean;
	setMenu: React.Dispatch<React.SetStateAction<boolean>>;
	onBook: (from: string) => void;
};

export default function Navigation({
	brand,
	links,
	menu,
	setMenu,
	onBook,
}: Props) {
	const button = React.useRef<HTMLButtonElement>(null);
	const sheet = React.useRef<HTMLDivElement>(null);
	React.useEffect(() => {
		if (!menu) return;
		const first = sheet.current?.querySelector<HTMLElement>("a,button");
		first?.focus();
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMenu(false);
				button.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [menu, setMenu]);

	const book = (event: React.MouseEvent) => {
		event.preventDefault();
		setMenu(false);
		onBook("nav");
	};

	return (
		<>
			<header className="ovs-nav">
				<div className="ovs-nav-in">
					<a className="ovs-brand" href="#top" onClick={() => setMenu(false)}>
						<BrandMark />
						<span>{brand}</span>
						<span lang="ar" dir="rtl">مِصْرات</span>
					</a>
					<nav className="ovs-links" aria-label="Main">
						{links.map((link) => (
							<a key={link.label} href={link.href || "#"}>
								{link.label}
							</a>
						))}
					</nav>
					<div className="ovs-nav-end">
						<Magnet
							className="ovs-btn ovs-btn-dark ovs-nav-cta"
							href="#contact"
							onClick={book}
						>
							<span>Plan a journey</span>
							<Arrow />
						</Magnet>
						<button
							ref={button}
							type="button"
							className="ovs-icon-btn ovs-burger"
							aria-expanded={menu}
							aria-controls="site-menu"
							aria-label="Menu"
							onClick={() => setMenu((value) => !value)}
						>
							<span />
							<span />
						</button>
					</div>
				</div>
			</header>
			<div
				id="site-menu"
				ref={sheet}
				className="ovs-sheet"
				role="dialog"
				aria-modal="true"
				aria-label="Menu"
				hidden={!menu}
			>
				{links.map((link, index) => (
					<a
						key={link.label}
						href={link.href || "#"}
						onClick={() => setMenu(false)}
						style={{ "--i": index } as React.CSSProperties}
					>
						<span>0{index + 1}</span>
						{link.label}
					</a>
				))}
				<a
					href="#contact"
					className="ovs-btn ovs-btn-dark flex! items-center! text-white!"
					onClick={book}
					style={{ "--i": links.length } as React.CSSProperties}
				>
					<span>Plan a journey</span>
					<Arrow />
				</a>
			</div>
		</>
	);
}
