import type { LandingService } from "@/src/types/portfolio-types";

export const services: LandingService[] = [
	{
		title: "Small-group journeys",
		art: "journey",
		time: "Room to really be there",
		text: "Thoughtful routes for a handful of travelers, with time to meet people and follow the day at a human pace.",
		tags: [
			"Small groups",
			"Local hosts",
			"Unhurried days",
			"Carefully chosen stays",
		],
	},
	{
		title: "Culture and community",
		art: "culture",
		time: "Meet Egypt up close",
		text: "Visits shaped with local makers, guides and communities, with curiosity and respect at the center.",
		tags: [
			"Local encounters",
			"Living heritage",
			"Independent places",
			"Meaningful exchange",
		],
	},
	{
		title: "Food and place",
		art: "food",
		time: "Follow the good things",
		text: "Market mornings, home-style cooking and neighborhood tables that reveal a place through what people eat.",
		tags: ["Markets", "Regional food", "Home cooking", "Shared tables"],
	},
	{
		title: "Nature and escape",
		art: "nature",
		time: "Take the slower road",
		text: "Desert, oasis and riverside escapes planned with trusted local partners and care for the landscapes we enter.",
		tags: ["Oases", "Desert journeys", "Nile life", "Responsible travel"],
	},
];
