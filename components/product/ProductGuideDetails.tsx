import Link from 'next/link'
import type { ProductGuide } from '@/lib/product-guides'
import { BLOG_POSTS } from '@/lib/blog-data'

// Server component, like HerbDetails: everything is in the page's HTML so
// search engines and AI crawlers read it without running JavaScript. The FAQ
// uses <details> so it works as an accordion with no client code.
export function ProductGuideDetails({ guide, variantNames }: { guide: ProductGuide; variantNames: string[] }) {
  // Show notes only for varieties the product actually has right now.
  const notes = guide.varieties
    ? Object.fromEntries(Object.entries(guide.varieties).map(([k, v]) => [k.trim().toLowerCase(), v]))
    : {}
  const varieties = variantNames
    .map(name => ({ name, note: notes[name.trim().toLowerCase()] }))
    .filter((v): v is { name: string; note: string } => Boolean(v.note))

  const reads = (guide.reads || [])
    .map(slug => BLOG_POSTS.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <section className="px-[5%] pb-10 max-w-[1100px] mx-auto" aria-labelledby="product-guide">
      <div className="bg-white border border-ivory-3 rounded-2xl p-6 sm:p-10 shadow-soft">
        <div className="eyebrow mb-2">Buying guide</div>
        <h2 id="product-guide" className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] text-ink font-light leading-tight mb-4">
          About {guide.title} ({guide.hindi})
        </h2>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-sm">
          <div className="bg-ivory-2 border border-ivory-3 rounded-lg p-3">
            <dt className="text-[.6rem] tracking-[.18em] uppercase text-ink-4 mb-1">Hindi name</dt>
            <dd className="text-ink">{guide.hindi}</dd>
          </div>
          <div className="bg-ivory-2 border border-ivory-3 rounded-lg p-3">
            <dt className="text-[.6rem] tracking-[.18em] uppercase text-ink-4 mb-1">Also known as</dt>
            <dd className="text-ink">{guide.aka.join(', ')}</dd>
          </div>
        </dl>

        <div className="space-y-3 text-[.92rem] text-ink-2 leading-[1.85] mb-8">
          {guide.intro.map(p => <p key={p}>{p}</p>)}
        </div>

        {varieties.length > 0 && (
          <div className="mb-8">
            <h3 className="font-serif text-xl text-ink mb-3">Which {guide.title.toLowerCase()} should you choose?</h3>
            <ul className="space-y-2 text-[.9rem] text-ink-2 leading-[1.75]">
              {varieties.map(v => (
                <li key={v.name} className="border-l-2 border-green-4 pl-3">
                  <strong className="text-ink font-medium">{v.name}: </strong>{v.note}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl text-ink mb-3">How to use {guide.title.toLowerCase()}</h3>
            <ul className="list-disc pl-5 space-y-2 text-[.9rem] text-ink-2 leading-[1.75]">
              {guide.howToUse.map(u => <li key={u}>{u}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-xl text-ink mb-3">How to pick good {guide.title.toLowerCase()}</h3>
            <ul className="list-disc pl-5 space-y-2 text-[.9rem] text-ink-2 leading-[1.75]">
              {guide.buyingTips.map(u => <li key={u}>{u}</li>)}
            </ul>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="font-serif text-xl text-ink mb-3">How to store {guide.title.toLowerCase()}</h3>
          <p className="text-[.9rem] text-ink-2 leading-[1.75]">{guide.storage}</p>
        </div>

        <h3 className="font-serif text-xl text-ink mb-3">{guide.title}: frequently asked questions</h3>
        <div className="divide-y divide-ivory-3 border-y border-ivory-3">
          {guide.faqs.map(f => (
            <details key={f.q} className="group py-3">
              <summary className="cursor-pointer list-none flex justify-between gap-4 text-[.92rem] font-medium text-ink">
                {f.q}
                <span className="text-green transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-2 text-[.88rem] text-ink-3 leading-[1.75]">{f.a}</p>
            </details>
          ))}
        </div>

        {reads.length > 0 && (
          <div className="mt-8">
            <h3 className="font-serif text-xl text-ink mb-3">Read more</h3>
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
    </section>
  )
}
