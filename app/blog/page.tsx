import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { BLOG_CATEGORY_LABELS, BLOG_POSTS, type BlogCategory, type BlogPost } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'Dry Fruit, Spice & Herb Guides – Mana Dry Fruits Blog',
  description: 'Buying guides, recipes and how-tos for dry fruits, seeds, whole spices and pansari herbs: almond varieties, cashew grades, date types, spice purity checks, laddus, badam milk and more.',
  alternates: { canonical: '/blog' },
}

const CATEGORY_ORDER: BlogCategory[] = ['dry-fruits', 'recipes', 'seeds', 'spices', 'herbs', 'wellness']

const anchor = (c: BlogCategory) => `topic-${c}`

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="bg-white border border-ivory-3 rounded-2xl overflow-hidden shadow-soft flex flex-col transition-all hover:border-green-4 group">
      <Link href={`/blog/${post.slug}`} className="relative h-48 w-full bg-ivory-2 overflow-hidden block" tabIndex={-1} aria-hidden="true">
        <Image
          src={post.coverImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-[.72rem] text-ink-4 mb-3">
          <span>{BLOG_CATEGORY_LABELS[post.category]}</span>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>
        <h3 className="font-serif text-[1.3rem] text-ink font-normal leading-snug mb-3 group-hover:text-green transition-colors">
          <Link href={`/blog/${post.slug}`} className="no-underline text-inherit">
            {post.title}
          </Link>
        </h3>
        <p className="text-[.88rem] text-ink-3 leading-[1.7] mb-5 line-clamp-3">{post.description}</p>
        <Link href={`/blog/${post.slug}`} className="mt-auto text-green font-medium text-[.82rem] no-underline hover:underline">
          Read article →
        </Link>
      </div>
    </article>
  )
}

export default function BlogIndexPage() {
  const groups = CATEGORY_ORDER
    .map(category => ({ category, posts: BLOG_POSTS.filter(p => p.category === category) }))
    .filter(g => g.posts.length > 0)

  return (
    <>
      <header className="bg-green px-[5%] py-16 md:py-20 text-center">
        <div className="mx-auto max-w-[800px]">
          <span className="text-[.68rem] tracking-[.3em] uppercase text-green-4 font-medium mb-3 block">
            The Mana Journal
          </span>
          <h1 className="font-serif text-[clamp(2.2rem,5vw,4.2rem)] font-light text-ivory leading-tight mb-4">
            Guides to <em className="not-italic text-green-4">dry fruits, spices &amp; herbs</em>
          </h1>
          <p className="text-[1rem] md:text-[1.1rem] text-green-4 font-light leading-[1.8] max-w-[640px] mx-auto">
            How to choose, store and cook with what you buy: almond varieties, cashew grades, date types, spice purity checks, recipes and traditional pansari know-how.
          </p>
        </div>
      </header>

      <main className="bg-ivory px-[5%] py-10 md:py-14">
        <div className="mx-auto max-w-[1200px]">
          <nav aria-label="Topics" className="flex flex-wrap justify-center gap-2 mb-10">
            {groups.map(g => (
              <a
                key={g.category}
                href={`#${anchor(g.category)}`}
                className="no-underline text-[.8rem] px-4 py-1.5 rounded-full border border-ivory-3 bg-white text-ink-2 hover:border-green-4 hover:text-green"
              >
                {BLOG_CATEGORY_LABELS[g.category]} ({g.posts.length})
              </a>
            ))}
          </nav>

          {groups.map(g => (
            <section key={g.category} id={anchor(g.category)} className="mb-14 scroll-mt-24">
              <h2 className="font-serif text-[1.8rem] text-ink font-light mb-6 border-b border-ivory-3 pb-2">
                {BLOG_CATEGORY_LABELS[g.category]}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {g.posts.map(post => <PostCard key={post.slug} post={post} />)}
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  )
}
