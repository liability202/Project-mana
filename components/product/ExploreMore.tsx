import Link from 'next/link'
import type { Product } from '@/lib/supabase'
import { getInStockCatalog } from '@/lib/catalog'
import { getHerbContent } from '@/lib/herb-content'
import { getProductGuide } from '@/lib/product-guides'
import { BLOG_POSTS } from '@/lib/blog-data'

// Server component: plain links in the page's HTML.
//
// Why this exists: the "Frequently bought together" row is fetched in the
// browser, so crawlers never see it, and a product page linked to no other
// product or article. Search Console showed most herb pages with "Referring
// page: None detected" and never crawled. These links let Google walk from any
// product to the rest of its category and to the articles about it.

const CATEGORY_LINKS: Record<string, { heading: string; all: string; href: string }> = {
  herbs: { heading: 'More Ayurvedic herbs', all: 'All herbs A–Z', href: '/ayurvedic-herbs' },
  'dry-fruits': { heading: 'More dry fruits, nuts & seeds', all: 'All dry fruits', href: '/products?category=dry-fruits' },
  spices: { heading: 'More whole spices', all: 'All spices', href: '/products?category=spices' },
}

const cleanName = (name: string) => name.replace(/\s+/g, ' ').trim()
const hindiName = (slug: string) => getHerbContent(slug)?.hindi || getProductGuide(slug)?.hindi

async function sameCategory(slug: string, category: string): Promise<Product[]> {
  const catalog = await getInStockCatalog().catch(() => [] as Product[])
  const seen = new Set<string>()
  return catalog
    .filter(p => p.category === category && p.slug && p.slug !== slug)
    // The catalogue has had the same product listed twice; show it once.
    .filter(p => {
      const key = cleanName(p.name).toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort((a, b) => cleanName(a.name).localeCompare(cleanName(b.name)))
}

/** Articles about this product: ones written for it first, then ones that link to it. */
function articlesFor(slug: string, skip: string[]) {
  // A markdown link to exactly this page: (/products/amla) but not (/products/amla-powder).
  const linksHere = new RegExp(`\\(/products/${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`)
  const posts = BLOG_POSTS.filter(p => !skip.includes(p.slug))
  const written = posts.filter(p => p.connectedProductSlug === slug)
  const mentions = posts.filter(p => p.connectedProductSlug !== slug && linksHere.test(p.content))
  return [...written, ...mentions].slice(0, 6)
}

export async function ExploreMore({ slug, category, skipReads = [] }: {
  slug: string
  category: string
  /** Articles the page already links to (a buying guide's "Read more"). */
  skipReads?: string[]
}) {
  const links = CATEGORY_LINKS[category]
  const others = await sameCategory(slug, category)
  const reads = articlesFor(slug, skipReads)
  if (!others.length && !reads.length) return null

  return (
    <nav className="px-[5%] pb-10 max-w-[1100px] mx-auto" aria-label="More from Mana">
      <div className="bg-white border border-ivory-3 rounded-2xl p-6 sm:p-10 shadow-soft">
        {others.length > 0 && (
          <>
            <h2 className="font-serif text-xl text-ink mb-4">{links?.heading || 'More from Mana'}</h2>
            <ul className="flex flex-wrap gap-2">
              {others.map(p => {
                const hindi = hindiName(p.slug)
                return (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-block bg-ivory-2 border border-ivory-3 rounded-full px-3.5 py-1.5 text-[.8rem] text-ink-2 hover:border-green hover:text-green transition-colors"
                    >
                      {cleanName(p.name)}{hindi && <span className="text-ink-4"> · {hindi}</span>}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Link href={links?.href || '/products'} className="inline-block mt-4 text-[.85rem] text-green hover:underline">
              {links?.all || 'See all products'} →
            </Link>
          </>
        )}

        {reads.length > 0 && (
          <div className={others.length > 0 ? 'mt-8' : ''}>
            {/* A buying guide above already has its own "Read more". */}
            <h2 className="font-serif text-xl text-ink mb-3">{skipReads.length ? 'More articles' : 'Read more'}</h2>
            <ul className="space-y-1.5 text-[.9rem]">
              {reads.map(p => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="text-green hover:underline">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}
