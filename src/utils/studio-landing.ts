import type { PricingPlan } from "@/src/types/portfolio-types"

export function formatNumber(value: number, decimals = 0) {
  const formatted = value.toFixed(decimals)
  const [integer, fraction] = formatted.split(".")
  return integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (fraction ? "." + fraction : "")
}

export function planPrice(plan: PricingPlan, quarterly: boolean) {
  if (plan.price === null) return null
  return quarterly && plan.quarterly ? plan.quarterly : plan.price
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

/** Splits manifesto text into words and inline pictures: `[team]`, `[route]`, and `[leaf]`. */
export function manifestoParts(text: string) {
  return text.split(/\s+/).filter(Boolean).map((token) => {
    const match = token.match(/^\[(team|route|leaf)\]$/)
    return match ? { pic: match[1], word: "" } : { pic: "", word: token }
  })
}

export function readScheme(theme: "auto" | "light" | "dark") {
  if (theme !== "auto") return theme
  if (typeof document === "undefined") return "light"
  return document.documentElement.classList.contains("dark") || document.body.classList.contains("dark") ? "dark" : "light"
}
