import type { StudioService } from "@/src/types/portfolio-types"

export const services: StudioService[] = [
  { title: "Brand direction", art: "brand", time: "Find your point of view", text: "A clear visual identity that gives your business a distinct voice before the first page is designed.", tags: ["Positioning", "Visual identity", "Typography", "Art direction"] },
  { title: "Website design", art: "site", time: "Make it feel like you", text: "A considered, easy-to-use website shaped around what your visitors need to understand and do.", tags: ["Structure", "UX and UI", "Responsive design", "Prototyping"] },
  { title: "Web development", art: "code", time: "Bring it to life", text: "A fast, polished build with the details, transitions, and responsive behavior that make the design work in the real world.", tags: ["Next.js", "Interactions", "Accessibility", "Performance"] },
  { title: "Content and launch", art: "product", time: "Ready for the world", text: "The final words, imagery, and launch checks that help your new site tell a coherent story from the first visit.", tags: ["Content direction", "CMS setup", "SEO basics", "Launch support"] },
]
