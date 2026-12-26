import type { PricingPlan } from "@/src/types/portfolio-types"

export const plans: PricingPlan[] = [
  { name: "The essentials", price: 2500, text: "A focused website for a clear offer and a business ready to look the part.", features: ["Core pages and structure", "Custom visual direction", "Responsive development", "Launch support"], cta: "Discuss your site" },
  { name: "The full story", price: 5000, text: "A more complete brand and website experience, shaped around a bigger story.", features: ["Brand and website direction", "Tailored page experiences", "Custom interactions", "Content and launch support"], cta: "Plan a project", featured: true, badge: "Most requested" },
  { name: "A good fit", price: null, text: "A custom scope for special projects, new ideas, or an existing site that needs care.", features: ["A scope built around you", "Flexible collaboration", "Clear milestones", "A thoughtful handover"], cta: "Tell me what you need" },
]
