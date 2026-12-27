import * as React from "react";
import type { CanopyPalette } from "@/src/components/landing/canopy";
import type {
	CaseStudy,
	FaqItem,
	LandingLink,
	BrandLogo,
	PricingPlan,
	Testimonial,
	LandingService,
	LandingStat,
	ProcessStep,
} from "@/src/types/portfolio-types";

type ServiceSectionData = {
	kicker: string;
	title: string;
	text: string;
	items: LandingService[];
};
type WorkSectionData = {
	kicker: string;
	title: string;
	next: string;
	items: CaseStudy[];
};
type ProcessSectionData = {
	kicker: string;
	title: string;
	steps: ProcessStep[];
};
type PricingSectionData = {
	kicker: string;
	title: string;
	text: string;
	plans: PricingPlan[];
	quarterlyNote?: string;
	billingToggle?: boolean;
};
type FaqSectionData = {
	kicker: string;
	title: string;
	text: string;
	items: FaqItem[];
};
type FooterSectionData = {
	columns: { title: string; links: LandingLink[] }[];
	city: string;
	timeZone: string;
	note: string;
};
type HeroContentData = {
	lead: string;
	words: string[];
	tail: string;
	trusted: string;
	cue?: string;
};

export type PageSectionProps = {
	root: React.RefObject<HTMLDivElement | null>;
	uid: string;
	className: string;
	style: React.CSSProperties;
	scheme: "light" | "dark";
	season: "summer" | "autumn" | "blossom";
	usePhoto: boolean;
	brand: string;
	links: LandingLink[];
	status: string | null;
	hero: HeroContentData;
	logos: BrandLogo[];
	themeToggle: boolean;
	setOverride: React.Dispatch<React.SetStateAction<null | "light" | "dark">>;
	menuBtn: React.RefObject<HTMLButtonElement | null>;
	menu: boolean;
	setMenu: React.Dispatch<React.SetStateAction<boolean>>;
	sheet: React.RefObject<HTMLDivElement | null>;
	go: (href?: string) => (e?: React.MouseEvent) => void;
	book: (from: string) => (e: React.MouseEvent) => void;
	still: boolean;
	gust: React.RefObject<null | ((x: number) => void)>;
	photo: string | null;
	seed: number;
	onHeroReady: () => void;
	setPhotoFail: React.Dispatch<React.SetStateAction<boolean>>;
	palette: CanopyPalette;
	active: string;
	manifesto: { kicker?: string; text?: string } | null;
	stats: LandingStat[] | null;
	services: ServiceSectionData | null;
	serviceItems: LandingService[];
	serviceHover: number;
	setServiceHover: React.Dispatch<React.SetStateAction<number>>;
	serviceOpen: number;
	setServiceOpen: React.Dispatch<React.SetStateAction<number>>;
	work: WorkSectionData | null;
	caseIndex: number;
	process: ProcessSectionData | null;
	currentQuote: Testimonial | undefined;
	quotes: Testimonial[];
	quoteIndex: number;
	setQuoteIndex: React.Dispatch<React.SetStateAction<number>>;
	quotePaused: boolean;
	setQuotePaused: React.Dispatch<React.SetStateAction<boolean>>;
	pricing: PricingSectionData | null;
	quarterly: boolean;
	setQuarterly: React.Dispatch<React.SetStateAction<boolean>>;
	currency: string;
	faq: FaqSectionData | null;
	faqOpen: number;
	setFaqOpen: React.Dispatch<React.SetStateAction<number>>;
	cta: { title?: string; text?: string; button?: string } | null;
	hasBookingHandler: boolean;
	email: string;
	copied: boolean;
	copyEmail: () => void;
	newsletter: boolean;
	subscribe: (event: React.FormEvent) => Promise<void>;
	mail: string;
	setMail: React.Dispatch<React.SetStateAction<string>>;
	mailState: "idle" | "sending" | "done" | "error" | "invalid";
	setMailState: React.Dispatch<
		React.SetStateAction<"idle" | "sending" | "done" | "error" | "invalid">
	>;
	footer: FooterSectionData | null;
};
