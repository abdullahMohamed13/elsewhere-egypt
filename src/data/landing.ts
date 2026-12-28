import type { LandingPageProps } from "@/src/types/portfolio-types";
import { faq } from "./faq";
import { plans } from "./pricing";
import { processSteps } from "./process";
import { projects } from "./projects";
import { services } from "./services";
import { CONTACT_EMAIL } from "../../site-config";

export const landingContent: Omit<LandingPageProps, "onBook"> = {
	brand: "Elsewhere Egypt",
	links: [
		{ label: "Journeys", href: "#work" },
		{ label: "Ways to explore", href: "#services" },
		{ label: "How it works", href: "#process" },
		{ label: "Packages", href: "#pricing" },
		{ label: "FAQs", href: "#faq" },
	],
	season: "autumn",
	seed: 23,
	status: "Small-group journeys across Egypt",
	hero: {
		lead: "Egypt,",
		words: ["closer", "richer", "warmer", "wilder"],
		tail: "than you imagined.",
		trusted: "Small groups · Local hosts · Thoughtful routes",
		cue: "Scroll to explore",
	},
	logos: [
		{ name: "Culture", mark: "leaf", type: "serif" },
		{ name: "Nature", mark: "venn", type: "heavy" },
		{ name: "Food", mark: "scribe", type: "sans" },
		{ name: "Community", mark: "knot", type: "serif" },
	],
	newsletter: false,
	manifesto: {
		kicker: "A different way to see Egypt",
		text: "Egypt is more than its familiar landmarks. We make room for the stories, tables, landscapes and everyday encounters that bring a place into focus.",
	},
	stats: null,
	services: {
		kicker: "Ways to explore",
		title: "Well-made journeys, shaped around the place and the people.",
		text: "Small groups, trusted local hosts and considered details from the first hello to the ride home.",
		items: services,
	},
	work: {
		kicker: "Journeys worth taking",
		title: "A few ways to meet Egypt on its own terms.",
		items: projects,
		next: "Your next elsewhere",
	},
	process: {
		kicker: "How we get there",
		title: "A considered journey, from first note to last mile.",
		steps: processSteps,
	},
	quotes: null,
	pricing: {
		kicker: "Journeys and packages",
		title: "A trip with the details taken care of.",
		text: "Each journey includes a clear itinerary, a small group and local people who know the places we visit.",
		plans,
		billingToggle: false,
	},
	faq: {
		kicker: "Good to know",
		title: "A few things you might be wondering.",
		text: "Wondering which journey is right for you? Tell us what you like and we’ll help you find a fit.",
		items: faq,
	},
	cta: {
		title: "Your Egypt story starts somewhere.",
		text: "Tell us what you’re curious about, and we’ll share the journeys taking shape.",
		button: "Plan your journey",
	},
	email: CONTACT_EMAIL,
	currency: "EGP ",
	theme: "light",
	themeToggle: false,
	footer: {
		columns: [
			{
				title: "Explore",
				links: [
					{ label: "Ways to explore", href: "#services" },
					{ label: "Journeys", href: "#work" },
					{ label: "How it works", href: "#process" },
				],
			},
			{
				title: "Start here",
				links: [
					{ label: "Plan a journey", href: "#contact" },
					{ label: "Travel questions", href: "#faq" },
				],
			},
			{
				title: "Dev info",
				links: [
					{ label: "Built by Abdallah Aziz" },
					{ label: "More work", href: "https://abdallahaziz.is-a.dev" },
					{ label: "GitHub", href: "https://github.com/abdullahMohamed13" },
				],
			},
			{
				title: "Cairo, Egypt",
				timeZone: "Africa/Cairo",
				links: [{ label: CONTACT_EMAIL, href: "#contact" }],
			},
		],
		note: "See Egypt from somewhere else.",
	},
};
