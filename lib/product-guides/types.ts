/**
 * Long-form buying guide for a dry fruit, seed or spice product page, keyed by
 * product slug. Herbs have their own richer format in lib/herb-content.ts.
 *
 * Why this exists: these pages had ~275 words, so Google crawled some of them
 * and chose not to index them ("Crawled – currently not indexed"). A page only
 * ranks for the names and questions it actually contains.
 *
 * Writing rules:
 * - No health, medical or nutrient claims ("good for the heart", "rich in
 *   omega-3", "boosts immunity"). Describe taste, texture, varieties, uses,
 *   storage and how to judge quality.
 * - No prices or pack weights: they change.
 * - No sourcing or testing claims we cannot back up ("imported from…",
 *   "lab tested"). A variety's trade name (Mamra, Chilean, Kalmi) is fine.
 * - Variety notes must agree with the variant descriptions in the admin panel.
 */

export type GuideFaq = { q: string; a: string }

export type ProductGuide = {
  /** Display name, e.g. "Almonds". */
  title: string
  /** Hindi name in Devanagari. */
  hindi: string
  /** Every other name and spelling people search for. */
  aka: string[]
  /** <title> tag (brand suffix is added by the layout template). */
  seoTitle: string
  /** Meta description, ≤ 160 characters. */
  seoDescription: string
  /** Opening paragraphs: what it is, taste, texture. */
  intro: string[]
  /**
   * Notes per variety, keyed by the variant name exactly as it appears in the
   * admin panel (matched case-insensitively). Only varieties the product
   * currently has are shown.
   */
  varieties?: Record<string, string>
  howToUse: string[]
  /** How to tell good quality when buying. */
  buyingTips: string[]
  storage: string
  faqs: GuideFaq[]
  /** Blog post slugs to link under "Read more". */
  reads?: string[]
}
