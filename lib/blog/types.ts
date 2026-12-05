export type BlogCategory = 'dry-fruits' | 'seeds' | 'recipes' | 'spices' | 'herbs' | 'wellness'

export type BlogPost = {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  author: {
    name: string
    role: string
  }
  category: BlogCategory
  readingTime: string
  coverImage: string
  connectedProductSlug?: string
  content: string
}

/** What an article file provides; reading time, author and updatedAt are filled in. */
export type BlogPostInput = Omit<BlogPost, 'readingTime' | 'author' | 'updatedAt'> &
  Partial<Pick<BlogPost, 'author' | 'updatedAt'>>

export const MANA_TEAM = { name: 'Mana Team', role: 'Dry fruit, spice & pansari specialists' }

const IMAGE_BASE = 'https://dktkyiwuegyievucnoxc.supabase.co/storage/v1/object/public/product%20image/'

/** A product photo from the store's image bucket, by file name. */
export const productImage = (file: string) => IMAGE_BASE + encodeURIComponent(file)

/**
 * Writing rules for every article (kept here so they travel with the code):
 * - No health or medical claims. Describe what something is, how it is
 *   bought, stored, cooked or traditionally used, never what it cures.
 * - No prices or pack weights; they change.
 * - No claims about testing, certification or sourcing that the shop
 *   cannot show.
 */
