import type { Testimonial } from "@/src/types/portfolio-types"

export const DEFAULT_LINKS = [
  { label: "Journeys", href: "#work" },
  { label: "Ways to explore", href: "#services" },
  { label: "How it works", href: "#process" },
  { label: "Packages", href: "#pricing" },
  { label: "FAQs", href: "#faq" },
]

export const DEFAULT_HERO = {
  lead: "Egypt,",
  words: ["closer", "unhurried", "curiously", "together"],
  tail: "than you imagined.",
  trusted: "Small groups · Local hosts · Thoughtful routes",
  cue: "Find your way elsewhere",
}

export const DEFAULT_LOGOS = [
  { name: "Culture", mark: "watch", type: "heavy" },
  { name: "Nature", mark: "slash", type: "heavy" },
  { name: "Food", mark: "scribe", type: "serif" },
  { name: "Community", mark: "knot", type: "sans" },
  { name: "Local knowledge", mark: "venn", type: "sans" },
]

export const DEFAULT_MANIFESTO = {
  kicker: "A different way to see Egypt",
  text: "Egypt is more than its familiar landmarks. We make room for the stories, [chart] tables, landscapes and everyday encounters that bring a place into focus.",
}

export const DEFAULT_STATS = [
  { value: 12, label: "regions explored across Egypt" },
  { value: 8, suffix: " max", label: "travelers in a group" },
  { value: 4, label: "ways to meet a place" },
  { value: 1, label: "thoughtful route at a time" },
]

export const DEFAULT_QUOTES: Testimonial[] = []

export const DEFAULT_CTA = {
  title: "Your Egypt story starts somewhere.",
  text: "Tell us what you’re curious about, and we’ll share the journeys taking shape.",
  button: "Plan your journey",
}

export const DEFAULT_FOOTER = {
  columns: [
    { title: "Explore", links: [{ label: "Journeys", href: "#work" }, { label: "Ways to explore", href: "#services" }, { label: "How it works", href: "#process" }, { label: "Packages", href: "#pricing" }] },
    { title: "Plan", links: [{ label: "About us", href: "#about" }, { label: "Travel questions", href: "#faq" }, { label: "Get in touch", href: "#contact" }] },
    { title: "Elsewhere Egypt", links: [{ label: "Cairo, Egypt" }, { label: "Local hosts" }, { label: "Small groups" }] },
  ],
  city: "Cairo, Egypt",
  timeZone: "Africa/Cairo",
  note: "See Egypt from somewhere else.",
}

export const SEASONS = {
  summer: { shadow: [20, 38, 12], mid: [74, 114, 22], lit: [170, 202, 56], glow: [228, 240, 140], twig: [42, 38, 26], accent: "#3d6a12", soft: "#c4dc52", shape: 0.42 },
  autumn: { shadow: [46, 20, 10], mid: [146, 62, 18], lit: [224, 138, 36], glow: [252, 210, 116], twig: [46, 30, 22], accent: "#a5451a", soft: "#f1b24a", shape: 0.5 },
  blossom: { shadow: [92, 44, 64], mid: [192, 102, 138], lit: [242, 176, 200], glow: [255, 230, 238], twig: [56, 38, 42], accent: "#a33a64", soft: "#f3b1c9", shape: 0.66 },
}

export const SKIES = {
  light: { stops: [[0, [100, 150, 208]], [0.55, [166, 202, 233]], [1, [212, 228, 241]]], sun: [0.56, 0.28, 255, 255, 250, 0.62], cloud: [255, 255, 255, 0.9], haze: [194, 216, 236], stars: 0, leaf: 1 },
  dark: { stops: [[0, [8, 14, 34]], [0.55, [26, 40, 84]], [1, [74, 60, 108]]], sun: [0.5, 0.92, 240, 150, 112, 0.42], cloud: [150, 140, 196, 0.32], haze: [34, 46, 84], stars: 1, leaf: 0.36 },
}

/** Four depth layers, far to near. `reach` is where the leaves start, in units of the half-box ellipse. */
/** Four depth layers, far to near. `reach` is where leaves start in the half-box ellipse. */
export const LAYERS = [
  { reach: 0.6, band: 0.52, leaf: 0.011, twigs: 9, masses: 170, per: 26, haze: 0.44, blur: 0.5, res: 1.25 },
  { reach: 0.72, band: 0.58, leaf: 0.016, twigs: 8, masses: 135, per: 26, haze: 0.22, blur: 0, res: 1.25 },
  { reach: 0.86, band: 0.66, leaf: 0.023, twigs: 7, masses: 105, per: 24, haze: 0.08, blur: 0, res: 1 },
  { reach: 1.02, band: 0.86, leaf: 0.036, twigs: 6, masses: 82, per: 22, haze: 0, blur: 2.2, res: 0.8 },
]

// A plain space inside an inline-block letter collapses to nothing.
export const NBSP = String.fromCharCode(160)
// Keep in step with `.ovs-morph-word` in the landing stylesheet.
export const CONDENSE = 0.8
