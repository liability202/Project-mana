import type { ProductGuide } from './types'

export const SEED_GUIDES: Record<string, ProductGuide> = {
  'chia-seeds': {
    title: 'Chia Seeds',
    hindi: 'चिया बीज',
    aka: ['Chia Seeds', 'Chia Beej', 'Chia ke Beej', 'Salvia Hispanica'],
    seoTitle: 'Buy Chia Seeds Online – How to Soak and Use Chia Seeds',
    seoDescription: 'Buy chia seeds online. How to soak chia seeds, make chia pudding and chia water, how chia differs from sabja, and how to store them.',
    intro: [
      'Chia seeds (चिया बीज) are tiny oval seeds, speckled grey, black and white, from the Salvia hispanica plant. They have almost no taste of their own.',
      'Their special trick is that they soak up many times their weight in liquid and turn into a soft gel. That makes them easy to stir into water, milk, smoothies and oats, and the base of chia pudding.',
    ],
    howToUse: [
      'Chia water: stir a teaspoon into a glass of water with lemon and honey, and wait 10–15 minutes, stirring once or twice so it does not clump.',
      'Chia pudding: mix with milk (3–4 tablespoons of seeds to a cup), sweeten lightly, refrigerate overnight and top with fruit and nuts.',
      'Stir into overnight oats, smoothies and yoghurt.',
      'Sprinkle a little over salads, or add to bread and muffin batter.',
    ],
    buyingTips: [
      'Seeds should be dry, free-flowing and a mix of grey, black and white specks.',
      'Look out for stones, husk or clumps. A good batch is clean and even.',
      'Fresh chia has a neutral smell. A bitter or rancid smell means it is old.',
    ],
    storage: 'Keep chia seeds in an airtight container in a cool, dry, dark place; they keep well for months. Once soaked, store the gel in the fridge and use it within 3–4 days.',
    faqs: [
      { q: 'Do chia seeds need to be soaked?', a: 'It is best to soak them or mix them into a wet food. Dry chia seeds swell when they meet liquid, so never swallow a spoonful of dry seeds followed by water.' },
      { q: 'What is the difference between chia and sabja seeds?', a: 'Chia seeds are oval and speckled grey-white and take 10–15 minutes to gel. Sabja (basil) seeds are smaller, jet black, round and swell in a couple of minutes with a white halo. Sabja is the one used in falooda.' },
      { q: 'What is chia called in Hindi?', a: 'There is no traditional Hindi name; it is simply called chia beej (चिया बीज). It is often confused with sabja (tukmaria), which is a different seed.' },
      { q: 'What do chia seeds taste like?', a: 'Almost nothing. They take on the taste of whatever they are soaked in, which is why they work in sweet and savoury dishes.' },
    ],
    reads: ['how-to-eat-chia-seeds', 'sabja-vs-chia-seeds-difference'],
  },

  'sabja-seeds': {
    title: 'Sabja Seeds',
    hindi: 'सब्जा बीज',
    aka: ['Sabja', 'Sabja Beej', 'Tukmaria', 'Tukmalanga', 'Basil Seeds', 'Falooda Seeds', 'Sweet Basil Seeds'],
    seoTitle: 'Buy Sabja Seeds Online – Basil Seeds (Tukmaria) for Falooda',
    seoDescription: 'Buy sabja seeds (tukmaria, basil seeds) online. How to soak sabja for falooda and sherbets, how it differs from chia, and how to store it.',
    intro: [
      'Sabja seeds (सब्जा), also called tukmaria, tukmalanga or basil seeds, are the small black seeds of sweet basil. Dropped in water, each seed swells within a couple of minutes and grows a soft, white, jelly-like coat.',
      'That texture is what you find in falooda, rose milk and summer sherbets. Sabja has almost no taste, so it goes into both sweet drinks and desserts.',
    ],
    howToUse: [
      'Soak a teaspoon in a cup of water for 5–10 minutes, until each seed has a white halo, then drain.',
      'Add soaked sabja to falooda, rose milk, nimbu pani, sherbets and coconut water.',
      'Stir into kulfi, puddings and fruit custard.',
    ],
    buyingTips: [
      'Seeds should be jet black, small and dry, with no dust, stones or husk.',
      'To test, soak a pinch: good sabja swells into a clear gel within a few minutes.',
    ],
    storage: 'Keep sabja seeds in an airtight container in a cool, dry place; they keep for many months. Soak only what you need, and refrigerate soaked seeds for up to two days.',
    faqs: [
      { q: 'Are sabja seeds and chia seeds the same?', a: 'No. Sabja (basil) seeds are smaller, jet black and swell in minutes with a white halo. Chia seeds are larger, speckled grey-white and take longer to gel.' },
      { q: 'Do sabja seeds need to be soaked?', a: 'Yes, always soak sabja before eating. Dry seeds are hard and are not meant to be eaten as they are.' },
      { q: 'What is sabja called in English?', a: 'Sweet basil seeds. In shops you will also see tukmaria, tukmalanga and falooda seeds.' },
      { q: 'Is sabja the same as tulsi seeds?', a: 'Sabja comes from sweet basil, a close relative of tulsi (holy basil), and the seeds look similar. What is sold as sabja or tukmaria for falooda is sweet basil seed.' },
    ],
    reads: ['sabja-vs-chia-seeds-difference', 'how-to-eat-chia-seeds'],
  },

  'flax-seeds': {
    title: 'Flax Seeds',
    hindi: 'अलसी',
    aka: ['Alsi', 'Alsi ke Beej', 'Flaxseed', 'Linseed', 'Jawas', 'Agase', 'Avise Ginjalu'],
    seoTitle: 'Buy Flax Seeds (Alsi) Online – How to Roast and Use Alsi',
    seoDescription: 'Buy flax seeds (alsi) online. How to roast and grind alsi, add it to roti and raita, make alsi pinni, and store flax seeds so they stay fresh.',
    intro: [
      'Flax seeds (अलसी, alsi), also called linseed, are small, flat, glossy brown seeds with a mild, nutty taste. They are known across India by many names: jawas in Marathi, agase in Kannada, avise ginjalu in Telugu.',
      'Alsi is a traditional winter ingredient in North India, roasted and ground into pinni and laddoos, and in Maharashtra it is made into a dry chutney with garlic and chilli.',
    ],
    howToUse: [
      'Dry-roast on low heat until they start to crackle, cool and grind coarsely.',
      'Sprinkle ground alsi over dal, sabzi, raita, curd rice or salads.',
      'Mix a spoonful of ground flax into atta for roti and paratha.',
      'Make alsi pinni or laddoos with wheat flour, ghee, jaggery and nuts.',
      'Add to smoothies, oats and baking.',
    ],
    buyingTips: [
      'Seeds should be glossy, flat and an even brown, with no dust, stones or broken pieces.',
      'Fresh flax smells mildly nutty. A bitter, fishy or paint-like smell means the oil has gone off.',
    ],
    storage: 'Whole flax seeds keep for months in an airtight container in a cool, dark place. Once ground, flax goes stale quickly: grind small batches, keep the powder airtight in the fridge and use it within a couple of weeks.',
    faqs: [
      { q: 'What is flax seed called in Hindi?', a: 'Alsi (अलसी). It is also called linseed in English, jawas in Marathi, agase in Kannada and avise ginjalu in Telugu.' },
      { q: 'Should flax seeds be eaten whole or ground?', a: 'Ground or well-chewed. Whole flax seeds are small and hard and often pass through uneaten, which is why most recipes roast and grind them.' },
      { q: 'How do I roast flax seeds?', a: 'Dry-roast in a heavy pan on low heat, stirring, for 4–5 minutes until they crackle and smell nutty. Cool fully before grinding or storing.' },
      { q: 'Why does ground flax go bad quickly?', a: 'Grinding exposes the natural oils to air, so they oxidise. Grind small amounts and keep the powder in the fridge.' },
    ],
    reads: ['how-to-eat-flax-seeds-alsi', 'dry-fruit-laddu-recipe-without-sugar'],
  },

  'pumpkin-seeds': {
    title: 'Pumpkin Seeds',
    hindi: 'कद्दू के बीज',
    aka: ['Kaddu ke Beej', 'Pumpkin Seed Kernels', 'Pepitas', 'Kaddu Beej', 'Kashiphal Beej', 'Green Pumpkin Seeds'],
    seoTitle: 'Buy Pumpkin Seeds Online – Shelled Green Pumpkin Seeds (Kaddu ke Beej)',
    seoDescription: 'Buy shelled pumpkin seeds (kaddu ke beej) online. How to roast pumpkin seeds, use them in salads and trail mix, and store them fresh.',
    intro: [
      'Pumpkin seeds (कद्दू के बीज, kaddu ke beej) are the flat, green inner kernels of pumpkin seeds, with the white husk already removed. They have a mild, nutty taste and a satisfying crunch, especially once roasted.',
      'They are one of the easiest seeds to snack on: roasted with salt, scattered over salads and soups, or mixed with nuts and dried fruit.',
    ],
    howToUse: [
      'Dry-roast on low heat for 3–5 minutes until they puff and start to pop, then add salt, pepper or chaat masala.',
      'Sprinkle over salads, soups, poha, upma and raita.',
      'Mix into trail mix, granola, muesli and energy bars.',
      'Add to bread, muffins and cookies.',
    ],
    buyingTips: [
      'Kernels should be olive to dark green, flat and plump, with very little white husk mixed in.',
      'Fresh pumpkin seeds smell mild and nutty; a stale or bitter smell means old stock.',
      'Avoid shrivelled or dusty seeds.',
    ],
    storage: 'Keep pumpkin seeds in an airtight container in a cool, dark place, or in the fridge in summer, as their natural oils can go stale. Roast in small batches and store roasted seeds airtight once completely cool.',
    faqs: [
      { q: 'Are these pumpkin seeds shelled?', a: 'Yes. They are the green inner kernels, ready to eat or roast, with no husk to remove.' },
      { q: 'How do I roast pumpkin seeds?', a: 'Dry-roast in a pan on low heat, stirring, for 3–5 minutes until they puff and start to pop. Season while warm.' },
      { q: 'What are pumpkin seeds called in Hindi?', a: 'Kaddu ke beej (कद्दू के बीज). In some regions they are called kashiphal beej.' },
    ],
    reads: ['how-to-roast-pumpkin-and-sunflower-seeds', 'homemade-trail-mix-recipe'],
  },

  'sunflower-seeds': {
    title: 'Sunflower Seeds',
    hindi: 'सूरजमुखी के बीज',
    aka: ['Surajmukhi ke Beej', 'Sunflower Seed Kernels', 'Shelled Sunflower Seeds', 'Surajmukhi Beej'],
    seoTitle: 'Buy Sunflower Seeds Online – Shelled Sunflower Seeds (Surajmukhi ke Beej)',
    seoDescription: 'Buy shelled sunflower seeds (surajmukhi ke beej) online. How to roast them, use them in salads, bread and trail mix, and keep them fresh.',
    intro: [
      'Sunflower seeds (सूरजमुखी के बीज) are the small, pale grey kernels from inside the striped sunflower seed shell. They have a mild, buttery, nutty taste and a light crunch.',
      'Toasted, they make a quick snack and a crunchy topping for salads, breakfast bowls and breads.',
    ],
    howToUse: [
      'Dry-roast on low heat for 3–4 minutes until golden and fragrant, then season.',
      'Sprinkle over salads, oats, yoghurt and soups.',
      'Knead into bread and roti dough, or add to cookies and granola bars.',
      'Mix with pumpkin seeds, nuts and raisins for trail mix.',
    ],
    buyingTips: [
      'Kernels should be whole, pale grey-green and free of shells and dust.',
      'They should smell mildly nutty, never bitter or rancid.',
    ],
    storage: 'Store sunflower seeds airtight in a cool, dark place, or in the fridge in summer to keep their oils fresh. Roast only as much as you need.',
    faqs: [
      { q: 'Are these sunflower seeds shelled?', a: 'Yes, they are ready-to-eat kernels with the striped outer shell removed.' },
      { q: 'How do I roast sunflower seeds?', a: 'Dry-roast in a pan on low heat, stirring, for 3–4 minutes until lightly golden. They burn quickly, so keep the heat low.' },
      { q: 'What are sunflower seeds called in Hindi?', a: 'Surajmukhi ke beej (सूरजमुखी के बीज).' },
    ],
    reads: ['how-to-roast-pumpkin-and-sunflower-seeds', 'homemade-trail-mix-recipe'],
  },

  'muskmelon-seeds': {
    title: 'Muskmelon Seeds',
    hindi: 'खरबूजे के बीज',
    aka: ['Kharbuja Beej', 'Kharbuje ke Beej', 'Magaz', 'Melon Seeds', 'Char Magaz', 'Peeled Melon Seeds'],
    seoTitle: 'Buy Muskmelon Seeds (Kharbuja Beej / Magaz) Online',
    seoDescription: 'Buy peeled muskmelon seeds (kharbuja beej, magaz) online. How to use magaz in thandai, laddoos, panjiri and gravies, and how to store it.',
    intro: [
      'Muskmelon seeds (खरबूजे के बीज), known in the kitchen as magaz, are the small, flat, creamy-white kernels of muskmelon seeds, peeled and ready to use. They have a mild, sweet, nutty taste.',
      'Magaz is one of the seeds in char magaz, the traditional "four seeds" mix. It is a classic in thandai, panjiri, laddoos and sweets, and is ground into rich Mughlai gravies.',
    ],
    howToUse: [
      'Grind with almonds, saunf, cardamom and pepper for thandai.',
      'Add to panjiri, gond or atta laddoos and pinni.',
      'Soak and grind into a paste to thicken korma and white gravies.',
      'Toast lightly and sprinkle over barfi, halwa and kheer.',
    ],
    buyingTips: [
      'Kernels should be creamy white, flat and clean, with no husk pieces, dust or discolouration.',
      'Fresh magaz smells mild and sweet. A sour or rancid smell means old stock.',
    ],
    storage: 'Magaz is oil-rich and small, so it can go stale quickly in heat. Keep it airtight in the fridge, especially in summer.',
    faqs: [
      { q: 'What is char magaz?', a: 'Char magaz means "four kernels": traditionally the seeds of muskmelon, watermelon, pumpkin and cucumber or ash gourd. Muskmelon seeds are one of the four.' },
      { q: 'What is magaz called in English?', a: 'Magaz usually means peeled melon seed kernels; for muskmelon it is muskmelon seeds or melon seed kernels.' },
      { q: 'How is magaz used in cooking?', a: 'Mostly ground: in thandai, in gravies as a thickener, and in laddoos and panjiri. It is also toasted and used to garnish sweets.' },
    ],
    reads: ['char-magaz-muskmelon-seeds-uses', 'dry-fruit-laddu-recipe-without-sugar'],
  },
}
