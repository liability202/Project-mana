import { MANA_TEAM, type BlogCategory, type BlogPost, type BlogPostInput } from '@/lib/blog/types'
import { DRY_FRUIT_POSTS } from '@/lib/blog/dry-fruits'
import { SEED_AND_RECIPE_POSTS } from '@/lib/blog/seeds-recipes'
import { SPICE_POSTS } from '@/lib/blog/spices'
import { HERB_POSTS } from '@/lib/blog/herbs'

export type { BlogPost, BlogCategory } from '@/lib/blog/types'

const MK_EXPERTS = { name: 'MK and Sons Experts', role: 'Dry fruit & Ayurvedic specialists' }

// The first four articles. Their URLs already have Google impressions, so the
// slugs stay; the text was rewritten in Dec 2026 to drop health claims and
// statements the shop cannot back up.
const ORIGINAL_POSTS: BlogPostInput[] = [
  {
    slug: 'mamra-badam-vs-california-almonds',
    title: 'Mamra Badam vs California Almonds: Taste, Shape, Price & How to Tell Them Apart',
    description: 'Mamra, Gurbandi or California almonds? Compare how each looks, tastes and is priced, and learn how to spot real Mamra badam before you buy.',
    publishedAt: '2026-08-01',
    updatedAt: '2026-12-05',
    author: MK_EXPERTS,
    category: 'dry-fruits',
    coverImage: 'https://dktkyiwuegyievucnoxc.supabase.co/storage/v1/object/public/product%20image/ChatGPT%20Image%20Aug%208,%202026,%2001_17_56%20PM%20copy.png',
    connectedProductSlug: 'almonds',
    content: `
Walk into any dry fruit shop in India and you will be offered at least two kinds of badam: the smooth, uniform **California almond** and the smaller, curved, more expensive **Mamra badam**. They are both almonds, but they look, taste and cost very differently. This guide explains the difference so you can pay for what you actually want.

### What are Mamra almonds?

Mamra is a traditional almond variety grown mainly in Iran and Afghanistan, with small quantities from Jammu & Kashmir. Trees are usually grown in dry, hilly areas and the nuts are harvested in much smaller quantities than the large orchards of California.

Mamra kernels are easy to recognise:

- **Shape**: small, slightly concave or boat-shaped, with a wrinkled surface.
- **Colour**: a warm, darker brown skin.
- **Feel**: noticeably oily when you rub a kernel between your fingers.
- **Taste**: rich and sweet, with a crunchier bite.

### What are California almonds?

California almonds come from very large commercial orchards in the United States (Australia grows similar varieties). In India they are the everyday almond: flat, smooth, light brown and very even in size. They taste mild and are the most affordable option, which makes them ideal for cooking, baking and daily snacking.

### Mamra vs California: side by side

| | Mamra badam | California almonds |
|---|---|---|
| Shape | Small, curved, boat-like | Flat, long, even |
| Skin | Darker, wrinkled | Light, smooth |
| Feel | Oily | Dry |
| Taste | Rich, sweet, crunchy | Mild |
| Price | Several times higher | Most affordable |
| Best for | Soaking, gifting, eating whole | Cooking, baking, everyday snacking |

### Where does Gurbandi fit in?

**Gurbandi** almonds come from Afghanistan. They are small and slightly shrivelled like Mamra but cost less, and many families buy them as a middle option. Some kernels can taste a little bitter, so taste a few before buying in bulk. Read more in our [guide to almond varieties sold in India](/blog/almond-varieties-in-india-explained).

### Why is Mamra so expensive?

Mamra makes up a very small share of the world's almond crop, the trees yield less, and much of the work is done by hand. Supply is tight, so prices stay high, which is also why fakes appear.

### How to spot fake Mamra badam

- **Too uniform?** Real Mamra varies in size and curve. Perfectly matched, flat kernels are usually California almonds.
- **Rub test**: real Mamra leaves a light oily film on your fingers.
- **Bite test**: it should taste sweet and nutty, never stale or bitter.
- **Price check**: if Mamra is offered at close to the price of California almonds, be suspicious.

### Which one should you buy?

For cooking, baking, badam milk or everyday snacking, California almonds are excellent value. If you love eating almonds whole or soaked, or you are buying a gift, Mamra is worth trying for its taste and crunch. Our [almonds](/products/almonds) come in several varieties, including Californian, Gurbandi, Mamra Afgani and Jumbo Mamra Irani, so you can compare them yourself.
`,
  },
  {
    slug: 'how-to-test-pure-kashmiri-saffron',
    title: 'How to Identify Pure Kashmiri Saffron at Home: 4 Simple Checks',
    description: 'Simple home checks to spot fake or dyed saffron (kesar): the water test, taste and smell, thread shape and price. Learn what real Kashmiri saffron looks like.',
    publishedAt: '2026-08-04',
    updatedAt: '2026-12-05',
    author: MK_EXPERTS,
    category: 'spices',
    coverImage: 'https://dktkyiwuegyievucnoxc.supabase.co/storage/v1/object/public/product%20image/Spices%20category.png',
    content: `
Saffron (*Crocus sativus*), called **kesar** in Hindi, is the dried red stigma of the saffron crocus flower. Each flower gives only three threads, which are picked by hand, so saffron is the most expensive spice in the world. In India the most famous saffron comes from Pampore in Kashmir.

That high price is exactly why fake saffron is common. Dyed corn silk, coloured flower parts and threads coated in sugar syrup are all sold as kesar. These four checks help you tell the difference at home.

### 1. The water test

Drop 3–4 threads into a small bowl of warm water or milk and watch.

- **Real saffron** releases its colour slowly, over several minutes, turning the liquid a golden yellow. The threads themselves stay red.
- **Fake or dyed saffron** bleeds colour almost immediately, often a harsh red or orange, and the threads may lose their colour and turn pale.

> Rule of thumb: real saffron colours water yellow-gold, slowly. Instant red colour is a warning sign.

### 2. Smell and taste

Real saffron has a strong, sweet, honey-and-hay aroma, but it does **not** taste sweet. Place one thread on your tongue: it should taste slightly bitter and earthy. A sweet taste usually means the threads were coated with sugar or syrup to add weight.

### 3. Look at the shape of each thread

Under good light, each genuine thread widens at one end into a small trumpet or funnel shape. Fakes made from corn silk or other fibres are uniform along their length. Real threads also hold their shape when soaked; fakes made from dyed fibres often break apart or turn mushy when rubbed between wet fingers.

### 4. The price check

There is no such thing as cheap pure saffron. Producing even a small quantity takes thousands of flowers. If the price seems too good to be true, it almost always is.

### Mongra vs Lachha: what the grades mean

- **Mongra** is the top grade: only the deep red tips of the stigma, with no yellow part.
- **Lachha** includes some of the yellow-orange style attached to the red threads. It is genuine saffron but less concentrated, so it costs less.

If your saffron has many yellow or white strands mixed in, it is either a lower grade or has been padded out.

### How to store saffron

Keep saffron in a small airtight container, away from light, heat and moisture. Stored well, it keeps its aroma for a long time; light fades its colour fastest.

For other spices you use every day, see our guide on [how to check spices for adulteration at home](/blog/how-to-check-spices-for-adulteration-at-home), or browse our [whole spices](/products?category=spices).
`,
  },
  {
    slug: 'ashwagandha-daily-dosage-benefits',
    title: 'How to Take Ashwagandha Powder: Common Amounts, Best Time & Safety Notes',
    description: 'How ashwagandha root powder is traditionally taken, with milk or water, the amounts packs commonly suggest, morning vs night, and who should check with a doctor first.',
    publishedAt: '2026-08-06',
    updatedAt: '2026-12-05',
    author: MK_EXPERTS,
    category: 'herbs',
    coverImage: 'https://dktkyiwuegyievucnoxc.supabase.co/storage/v1/object/public/product%20image/herbs%20category.png',
    connectedProductSlug: 'ashwagandha-powder',
    content: `
Ashwagandha (*Withania somnifera*), sometimes called Indian ginseng or *asgandh*, is one of the best-known herbs in Ayurveda. The part used is the root, which is dried and ground into a pale, earthy-smelling powder. This guide covers how the powder is traditionally taken, the amounts packs usually mention, and the safety points worth knowing before you start.

> This article is general information, not medical advice. Ashwagandha is not a substitute for treatment, and it does not suit everyone.

### How is ashwagandha powder taken?

In Indian homes the powder is usually mixed into a warm liquid:

- **With warm milk**: the most traditional way. Stir the powder into a cup of warm milk, with a little jaggery or honey if you like.
- **With warm water**: for people who avoid dairy.
- **With honey or ghee**: some people mix it into a spoon of honey or ghee instead.

The powder tastes bitter and earthy, so milk and a little sweetener make it easier to drink.

### How much do people usually take?

Packs and Ayurvedic practitioners commonly suggest around **½ to 1 teaspoon** of root powder (roughly 3–5 g) a day, sometimes split into two smaller servings. The right amount depends on the person, so follow the directions on your pack and ask a qualified practitioner if you want advice for your own situation. Taking more than the pack suggests is not a good idea.

### Morning or night?

There is no single right time. Traditionally it is often taken at night with warm milk, but many people prefer the morning after breakfast. Taking it after food rather than on an empty stomach is gentler for most people. Whichever time you choose, keep it consistent.

### Who should check with a doctor first?

Speak to your doctor before taking ashwagandha if you:

- are pregnant or breastfeeding (it is generally advised against in pregnancy)
- take medicine for thyroid, blood pressure, blood sugar, sleep or anxiety, or medicines that affect the immune system
- have a thyroid, liver or autoimmune condition
- have surgery coming up

Stop taking it and seek advice if you get stomach upset, unusual drowsiness or any other reaction.

### How to choose and store ashwagandha powder

- **Look for root powder**: it should be light beige to brown, finely ground and smell earthy.
- **Avoid damp or clumped powder**: clumps mean moisture got in.
- **Store airtight**: keep it in a closed jar away from heat and light, and use a dry spoon.

Our [ashwagandha](/products/ashwagandha-powder) is available as powder and as whole root. You can read about other pansari herbs in our [Hindi–English herb guide](/blog/pansari-herbs-list-hindi-english-names) or browse the [A–Z of Ayurvedic herbs](/ayurvedic-herbs).
`,
  },
  {
    slug: 'triphala-churna-detox-guide',
    title: 'Triphala Churna: What It Is, How to Take It & Morning vs Night',
    description: 'Triphala is a blend of amla, harad and baheda. Learn what it tastes like, how it is traditionally taken with warm water, morning vs night, and who should avoid it.',
    publishedAt: '2026-08-08',
    updatedAt: '2026-12-05',
    author: MK_EXPERTS,
    category: 'herbs',
    coverImage: 'https://dktkyiwuegyievucnoxc.supabase.co/storage/v1/object/public/product%20image/Pansari%20category.png',
    connectedProductSlug: 'triphala-powder',
    content: `
Triphala means "three fruits". It is one of the most widely used blends in Ayurveda, made by drying and grinding three fruits in equal parts. This guide explains what goes into it and how it is traditionally taken.

> This article is general information, not medical advice.

### The three fruits in triphala

| Hindi name | Sanskrit name | Botanical name |
|---|---|---|
| Amla | Amalaki | *Phyllanthus emblica* |
| Harad (harar) | Haritaki | *Terminalia chebula* |
| Baheda | Bibhitaki | *Terminalia bellirica* |

The finished powder is brown, smells faintly fruity and tastes a mix of sour, bitter and astringent. Most people find the taste strong at first.

### How is triphala taken?

The most common way is to stir the powder into a glass of **lukewarm water**, let it sit for a minute and drink it. Some people mix it with honey, or soak it in water overnight and drink the water in the morning.

Packs commonly suggest around **½ to 1 teaspoon** a day. Follow the directions on your pack, start with a smaller amount, and ask a qualified practitioner if you are unsure what suits you.

### Morning or night?

Both are traditional:

- **At night**: many people take it in warm water about half an hour before bed, a couple of hours after dinner.
- **In the morning**: others take it on waking, before breakfast.

Pick one time and keep it regular rather than switching back and forth.

### Who should avoid triphala or check first?

- Pregnant or breastfeeding women, and children, unless a doctor advises it.
- Anyone taking regular medicines, especially blood thinners or diabetes medicines.
- Anyone with ongoing stomach or bowel problems.

Triphala can loosen stools, so reduce the amount or stop if it does not agree with you.

### Buying and storing triphala

Good triphala powder is fine, evenly brown and dry. Store it in an airtight jar away from moisture, and always use a dry spoon so it does not clump.

Our [triphala powder](/products/triphala-powder) is a blend of amla, harad and baheda. You can also buy [amla](/products/amla) on its own, or read our [guide to pansari herbs and their Hindi names](/blog/pansari-herbs-list-hindi-english-names).
`,
  },
]

const finalize = (post: BlogPostInput): BlogPost => {
  const words = post.content.split(/\s+/).filter(Boolean).length
  return {
    author: MANA_TEAM,
    updatedAt: post.publishedAt,
    ...post,
    readingTime: `${Math.max(2, Math.round(words / 200))} min read`,
  }
}

/** Every article, newest first. */
export const BLOG_POSTS: BlogPost[] = [
  ...ORIGINAL_POSTS,
  ...DRY_FRUIT_POSTS,
  ...SEED_AND_RECIPE_POSTS,
  ...SPICE_POSTS,
  ...HERB_POSTS,
]
  .map(finalize)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const BLOG_CATEGORY_LABELS: Record<BlogCategory, string> = {
  'dry-fruits': 'Dry fruits',
  seeds: 'Seeds',
  recipes: 'Recipes',
  spices: 'Spices',
  herbs: 'Herbs & pansari',
  wellness: 'Wellness',
}

/** Up to `count` other articles, same category first. */
export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const post = BLOG_POSTS.find(p => p.slug === slug)
  if (!post) return []
  const others = BLOG_POSTS.filter(p => p.slug !== slug)
  const same = others.filter(p => p.category === post.category)
  const rest = others.filter(p => p.category !== post.category)
  return [...same, ...rest].slice(0, count)
}
