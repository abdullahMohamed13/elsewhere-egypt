import type { ProcessStep } from "@/src/types/portfolio-types";

export const processSteps: ProcessStep[] = [
	{
		name: "Listen",
		when: "Start with a conversation",
		title: "Find your kind of trip",
		text: "We hear what you’re drawn to, how you like to travel and what would make this time in Egypt matter to you.",
	},
	{
		name: "Shape",
		when: "Bring the pieces together",
		title: "Choose a considered route",
		text: "We match the right places, local hosts and pace, then share a clear itinerary with the details in place.",
	},
	{
		name: "Meet",
		when: "Travel in good company",
		title: "Set out with your group",
		text: "Your host takes care of the moving parts while you make space for conversation, discovery and the unexpected.",
	},
	{
		name: "Remember",
		when: "Take it home with you",
		title: "Leave with a fuller picture",
		text: "We check in along the way and make sure you have the practical details and local context to travel comfortably.",
	},
];
