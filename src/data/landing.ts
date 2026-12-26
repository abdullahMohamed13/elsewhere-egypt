import type { StudioLandingProps } from "@/src/types/portfolio-types";
import { faq } from "./faq";
import { plans } from "./pricing";
import { processSteps } from "./process";
import { projects } from "./projects";
import { services } from "./services";

export const landingContent: Omit<StudioLandingProps, "onBook"> = {
	brand: "Groundwork",
	season: "autumn",
	seed: 23,
	status: "Independent design and development studio",
	hero: {
		lead: "Websites for",
		words: ["Hospitality", "Wellness", "Culture", "Good ideas"],
		tail: "with a point of view.",
		trusted: "A thoughtful partner from first sketch to launch",
		cue: "Scroll to find your footing",
	},
	logos: [
		{ name: "Brand", mark: "leaf", type: "serif" },
		{ name: "Digital", mark: "venn", type: "heavy" },
		{ name: "Story", mark: "scribe", type: "sans" },
		{ name: "Experience", mark: "knot", type: "serif" },
	],
	newsletter: false,
	manifesto: {
		kicker: "A little about us",
		text: "Good websites do more than look the part. They make the right people feel something, [chart] understand what you do, and know where to go next.",
	},
	stats: null,
	services: {
		kicker: "What I can help with",
		title: "One thoughtful process, from first impression to final detail.",
		text: "A clear point of view, careful design, and a website built to do its job.",
		items: services,
	},
	work: {
		kicker: "Independent concepts",
		title: "A few directions a good story could take.",
		items: projects,
		next: "Your idea, next",
	},
	process: {
		kicker: "How we get there",
		title: "A grounded process. A website that takes root.",
		steps: processSteps,
	},
	quotes: null,
	pricing: {
		kicker: "Ways to work together",
		title: "A clear scope, shaped around your business.",
		text: "Every project starts with a conversation and a written plan. No surprise add-ons halfway through.",
		plans,
		billingToggle: false,
	},
	faq: {
		kicker: "Good to know",
		title: "A few things you might be wondering.",
		text: "Have a project in mind? Get in touch and tell me where you are starting from.",
		items: faq,
	},
	cta: {
		title: "Let’s make something worth coming back to.",
		text: "Tell me a little about your business and what you want your website to do.",
		button: "Start a conversation",
	},
	email: "hello@groundwork.studio",
	currency: "£",
	theme: "light",
	themeToggle: false,
	footer: {
		columns: [
			{
				title: "Explore",
				links: [
					{ label: "Services", href: "#services" },
					{ label: "Work", href: "#work" },
					{ label: "Process", href: "#process" },
				],
			},
			{
				title: "Start here",
				links: [
					{ label: "Project enquiry", href: "#contact" },
					{ label: "Common questions", href: "#faq" },
				],
			},
		],
		city: "Independent studio",
		timeZone: "Africa/Cairo",
		note: "Good work starts with good ground.",
	},
};
