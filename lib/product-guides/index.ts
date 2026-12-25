import { RENAMED_SLUGS } from '@/lib/product-lookup'
import type { ProductGuide } from './types'
import { NUT_GUIDES } from './nuts'
import { DRIED_FRUIT_GUIDES } from './dried-fruits'
import { SEED_GUIDES } from './seeds'
import { SPICE_GUIDES } from './spices'

export type { ProductGuide, GuideFaq } from './types'

export const PRODUCT_GUIDES: Record<string, ProductGuide> = {
  ...NUT_GUIDES,
  ...DRIED_FRUIT_GUIDES,
  ...SEED_GUIDES,
  ...SPICE_GUIDES,
}

export function getProductGuide(slug: string | null | undefined): ProductGuide | null {
  if (!slug) return null
  return PRODUCT_GUIDES[slug] || PRODUCT_GUIDES[RENAMED_SLUGS[slug] || ''] || null
}
