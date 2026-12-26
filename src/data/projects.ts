import type { CaseStudy } from "@/src/types/portfolio-types";
import alexImage from "@/src/assets/alex.jpg";
import nileImage from "@/src/assets/nile.jpg";
import siwaImage from "@/src/assets/siwa.jpg";
import desertImage from "@/src/assets/desert.jpeg";

export const projects: CaseStudy[] = [
	{
		client: "Hidden Siwa",
		kind: "Oasis · Cultural and nature escape",
		title: "Palm groves, salt lakes and the stories of an oasis.",
		metric: "01",
		metricLabel: "Small-group escape",
		image: siwaImage,
		tint: ["#d8e2d0", "#879b70"],
	},
	{
		client: "Along the Nile",
		kind: "River life · Local encounters",
		title: "A slower route through riverside towns and everyday life.",
		metric: "02",
		metricLabel: "Nile journey",
		image: nileImage,
		tint: ["#ead8c0", "#bd865a"],
	},
	{
		client: "Desert Stories",
		kind: "Western Desert · Small-group journey",
		title: "Open horizons, campfire cooking and a night under the stars.",
		metric: "03",
		metricLabel: "Desert experience",
		image: desertImage,
		tint: ["#d4e0e2", "#7d9da0"],
	},
	{
		client: "Alexandria Unfiltered",
		kind: "City · Food and culture",
		title: "Meet the city through its kitchens, corners and conversations.",
		metric: "04",
		metricLabel: "City experience",
		image: alexImage,
		tint: ["#e5d9e3", "#ae8ca7"],
	},
];
