"use client";

import * as React from "react";
import { landingContent } from "@/src/data/landing";
import BookingDialog from "@/src/components/booking-dialog";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { LiquidNotification } from "@/src/components/ui/liquid-glass-notification";
import ScrollToTop from "@/src/components/ui/scroll-to-top";

const BookingContext = React.createContext<((from: string) => void) | null>(
	null,
);

export function useSiteBooking() {
	const onBook = React.useContext(BookingContext);
	if (!onBook) throw new Error("useSiteBooking must be used inside SiteLayout");
	return onBook;
}

export default function SiteLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const [bookingOpen, setBookingOpen] = React.useState(false);
	const [menu, setMenu] = React.useState(false);
	const onBook = React.useCallback(() => setBookingOpen(true), []);

	React.useEffect(() => {
		const update = () =>
			document
				.querySelector(".site-shell")
				?.toggleAttribute("data-solid", window.scrollY > 40);
		window.addEventListener("scroll", update, { passive: true });
		update();
		return () => window.removeEventListener("scroll", update);
	}, []);

	return (
		<LiquidNotification>
			<BookingContext.Provider value={onBook}>
				<div
					className="ovs-root site-shell"
					data-scheme={landingContent.theme === "dark" ? "dark" : "light"}
					data-season={landingContent.season}
					data-photo=""
					data-menu={menu ? "" : undefined}
					style={
						{
							"--ovs-h": "100svh",
							"--ovs-accent": "#a5451a",
							"--ovs-soft": "#f1b24a",
						} as React.CSSProperties
					}
				>
					<Navigation
						brand={landingContent.brand || "Elsewhere Egypt"}
						links={landingContent.links || []}
						menu={menu}
						setMenu={setMenu}
						onBook={onBook}
					/>
					{children}
					<Footer
						brand={landingContent.brand || "Elsewhere Egypt"}
						email={landingContent.email || ""}
						footer={landingContent.footer ?? null}
					/>
					<ScrollToTop />
				</div>
				<BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
			</BookingContext.Provider>
		</LiquidNotification>
	);
}
