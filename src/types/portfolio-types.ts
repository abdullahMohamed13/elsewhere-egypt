export type LandingLink = { label: string; href?: string };

export type BrandMark = "watch" | "slash" | "scribe" | "knot" | "venn" | "leaf";

export type BrandLogo = {
	name: string;
	mark?: BrandMark;
	type?: "sans" | "serif" | "heavy";
};

export type LandingStat = {
	value: number;
	prefix?: string;
	suffix?: string;
	decimals?: number;
	label: string;
};

export type ServiceArtwork = "journey" | "culture" | "food" | "nature";

export type LandingService = {
	title: string;
	text: string;
	tags: string[];
	time: string;
	art?: ServiceArtwork;
};

export type CaseStudy = {
	client: string;
	mark?: BrandMark;
	kind: string;
	title: string;
	metric: string;
	metricLabel: string;
	/** Optional local or remote image for the journey card. */
	image?: string;
	imageAlt?: string;
	imageWidth?: number;
	imageHeight?: number;
	/** Two colours for the card's backdrop. */
	tint?: [string, string];
	href?: string;
};

export type ProcessStep = {
	name: string;
	when: string;
	title: string;
	text: string;
};

export type Testimonial = {
	quote: string;
	name: string;
	role: string;
	mark?: BrandMark;
};

export type PricingPlan = {
	name: string;
	/** Monthly price, or the fixed price when `unit` is not "/mo". `null` prints "Custom". */
	price: number | null;
	/** Price per month when the quarterly switch is on. */
	quarterly?: number;
	unit?: string;
	text: string;
	features: string[];
	cta: string;
	featured?: boolean;
	badge?: string;
};

export type FaqItem = { q: string; a: string };

export type CanopySeason = "summer" | "autumn" | "blossom";

export interface LandingPageProps {
	brand?: string;
	/** In-page links. "#work", "#services", "#process", "#pricing" and "#faq" scroll within the page. */
	links?: LandingLink[];
	/** The small pill above the headline. `null` hides it. */
	status?: string | null;
	hero?: {
		/** First line of the headline. */
		lead?: string;
		/** The word that changes on the second line. The first one is what the page reads as. */
		words?: string[];
		/** What follows the changing word. */
		tail?: string;
		trusted?: string;
		cue?: string;
	};
	/** Partner logos shown beneath the hero headline. Pass your own list to replace the defaults. */
	logos?: BrandLogo[];
	manifesto?: { kicker?: string; text?: string } | null;
	stats?: LandingStat[] | null;
	services?: {
		kicker: string;
		title: string;
		text: string;
		items: LandingService[];
	} | null;
	work?: {
		kicker: string;
		title: string;
		items: CaseStudy[];
		next: string;
	} | null;
	process?: { kicker: string; title: string; steps: ProcessStep[] } | null;
	quotes?: Testimonial[] | null;
	pricing?: {
		kicker: string;
		title: string;
		text: string;
		plans: PricingPlan[];
		quarterlyNote?: string;
		billingToggle?: boolean;
	} | null;
	faq?: {
		kicker: string;
		title: string;
		text: string;
		items: FaqItem[];
	} | null;
	cta?: { title?: string; text?: string; button?: string } | null;
	footer?: {
		columns?: { title: string; links: LandingLink[]; timeZone?: string }[];
		note?: string;
	} | null;
	/** Hide the signup form when the site has no mailing-list service. */
	newsletter?: boolean;
	email?: string;
	currency?: string;
	/** Which canopy grows over the page: green summer leaves, autumn amber, or spring blossom. */
	season?: CanopySeason;
	/**
	 * The canopy photo (any URL or data URI), shot looking straight up with sky in
	 * the middle. It is graded for the season and for dusk in canvas. Defaults to
	 * the local canopy photo; `null` (or a photo that fails to load) grows the
	 * generated canopy instead.
	 */
	photo?: string | null;
	/** Seed for the generated canopy. Change it for a different tree ring. */
	seed?: number;
	/** "auto" follows the host's `.dark` class. Dark is the same forest at dusk. */
	theme?: "auto" | "light" | "dark";
	/** Show the daylight / dusk switch in the nav. */
	themeToggle?: boolean;
	/** Called by every "book a call" button. Without it they scroll to the contact section. */
	onBook?: (from: string) => void;
	/** Called with a valid email from the newsletter. Return (or resolve) `false`, or throw, to show an error. */
	onSubscribe?: (email: string) => unknown;
	/** Height of the hero and finale stages. A definite length, so it survives any host layout. */
	height?: string;
	className?: string;
}
