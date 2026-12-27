import type { PricingPlan } from "@/src/types/portfolio-types";

export const plans: PricingPlan[] = [
	{
		name: "The Local Table",
		price: 8500,
		text: "A food-led day in good company, with market visits and a shared local meal.",
		features: [
			"Small group experience",
			"Local food host",
			"Market and neighborhood stops",
			"Meal and non-alcoholic drinks",
		],
		cta: "Ask about this experience",
	},
	{
		name: "Hidden Siwa",
		price: 24500,
		text: "A considered three-day oasis escape with local hosts, time outdoors and room to slow down.",
		features: [
			"Three days in Siwa",
			"Small-group local guide",
			"Selected accommodation",
			"Planned transport and key visits",
		],
		cta: "Explore Hidden Siwa",
		featured: true,
		badge: "A guest favourite",
	},
	{
		name: "Made for your group",
		price: null,
		text: "A private route shaped around your dates, interests and the people travelling with you.",
		features: [
			"A route built around you",
			"Flexible dates and pace",
			"Local host recommendations",
			"Clear itinerary and costs",
		],
		cta: "Plan a journey",
	},
];
