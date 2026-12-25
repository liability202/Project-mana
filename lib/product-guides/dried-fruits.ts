import type { ProductGuide } from './types'

export const DRIED_FRUIT_GUIDES: Record<string, ProductGuide> = {
  'dates-khajoor': {
    title: 'Dates',
    hindi: 'खजूर',
    aka: ['Khajoor', 'Khajur', 'Kalmi Dates', 'Fard Dates', 'Ajwa Dates', 'Medjool Dates', 'Tamar', 'Dry Dates'],
    seoTitle: 'Buy Dates (Khajoor) Online – Kalmi, Fard, Ajwa & Medjool',
    seoDescription: 'Buy dates (khajoor) online in Fard, Kalmi, Ajwa and Medjool varieties. How they differ, how to use them, and how to keep dates soft.',
    intro: [
      'Dates (खजूर, khajoor) are the fruit of the date palm, eaten across India as a naturally sweet snack, to open a fast during Ramzan or a vrat, stuffed with nuts, or blended into milkshakes and sugar-free sweets.',
      'Varieties differ a lot in size, softness and taste: from everyday Fard dates to large Kalmi, small dark Ajwa and the big, soft Medjool. Mana stocks all four so you can pick by taste and occasion.',
    ],
    varieties: {
      'Fard': 'Medium-sized, dark, sweet dates with a slightly chewy texture. The everyday, value choice for snacking and cooking.',
      'Kalmi': 'Big, handpicked, dark brown dates with a rich sweetness and a firm, chewy bite. Our most popular dates.',
      'Medjoul': 'Extra-large, soft dates with a caramel-like sweetness. The ones to stuff with nuts or serve to guests.',
      'AJWA': 'Small, almost black dates with a soft, less sugary, deep taste. Ajwa is a variety associated with Madinah and is prized as a gift.',
    },
    howToUse: [
      'Eat as they are, or open a fast with dates and water or milk.',
      'Slit, remove the stone and stuff with almonds, walnuts or cream cheese.',
      'Blend with milk and a few nuts into a date shake; no sugar needed.',
      'Grind with nuts for date-and-nut laddoos and rolls without added sugar.',
      'Chop into oats, cakes and chutneys (khajoor-imli chutney).',
    ],
    buyingTips: [
      'Good dates are plump, glossy and evenly coloured, with skin that clings to the flesh.',
      'Some white spots on the skin can be natural sugar coming to the surface (it melts when warmed). Fuzzy patches or a sour, fermented smell are not normal.',
      'Squeeze gently: soft varieties (Medjool, Ajwa) should give; Kalmi and Fard are naturally firmer.',
    ],
    storage: 'Keep dates in an airtight container in a cool place. In summer, or to keep them longer, store them in the fridge; they stay soft and fresh for months. Bring them to room temperature before eating for the best taste.',
    faqs: [
      { q: 'Which dates are best: Kalmi, Ajwa or Medjool?', a: 'It depends on taste. Medjool is the biggest and softest, with a caramel sweetness. Kalmi is large and chewy. Ajwa is small, dark and less sweet. Fard is the everyday, value date.' },
      { q: 'What is khajoor called in Arabic?', a: 'In Arabic a date is "tamr" (تمر). Varieties keep their own names, such as Ajwa, Sukkari and Medjool.' },
      { q: 'Why do my dates have white spots?', a: 'Often it is the fruit\'s own sugar crystallising on the surface, which happens in cold weather and is harmless. Fuzzy growth or a sour smell means the dates should be thrown away.' },
      { q: 'Should dates be kept in the fridge?', a: 'It is the best way to keep them for months, especially soft varieties and in summer. Keep them in an airtight box so they do not dry out or pick up smells.' },
    ],
    reads: ['types-of-dates-in-india-ajwa-medjool-kalmi-fard', 'khajoor-names-in-arabic-hindi-english', 'dry-fruit-laddu-recipe-without-sugar'],
  },

  'medjool-dates': {
    title: 'Medjool Dates',
    hindi: 'मेडजूल खजूर',
    aka: ['Medjool Khajoor', 'Medjoul Dates', 'Mejdool Dates', 'Jumbo Dates', 'Soft Dates'],
    seoTitle: 'Buy Medjool Dates Online – Jumbo Soft Medjool Khajoor',
    seoDescription: 'Buy Medjool dates online: large, soft dates with a caramel-like sweetness. How to choose, stuff, serve and store Medjool dates.',
    intro: [
      'Medjool dates (मेडजूल खजूर) are among the largest and softest dates you can buy. They have thin skin, thick moist flesh and a rich, caramel-like sweetness, which is why they are often called the king of dates.',
      'Because they are so soft, Medjool dates are best for eating as they are, stuffing with nuts or blending into shakes and desserts. Mana Medjool comes in two sizes: Premium (jumbo) and Standard.',
    ],
    varieties: {
      'Premium': 'Jumbo-sized, extra-soft Medjool dates. Our best, for gifting and serving guests.',
      'Standard': 'Regular-sized Medjool with the same soft texture and sweetness, at a friendlier price for everyday eating.',
    },
    howToUse: [
      'Serve as they are, slightly cool from the fridge, with tea or coffee.',
      'Slit, remove the stone and stuff with almonds, walnuts, pista or a little nut butter.',
      'Blend into milkshakes and smoothies as a natural sweetener.',
      'Mash into brownies, energy balls and sugar-free laddoos.',
    ],
    buyingTips: [
      'Medjool dates should be plump and glossy, with skin that clings to the soft flesh.',
      'They should feel soft and give when pressed. Hard, dry Medjool dates are old.',
      'A sweet, caramel smell is normal; a sour or fermented smell is not.',
    ],
    storage: 'Store Medjool dates in an airtight container in the fridge, where they stay soft and moist for months. Take them out a little before serving.',
    faqs: [
      { q: 'What is the difference between Medjool and normal dates?', a: 'Medjool dates are much larger and softer, with thinner skin and a caramel-like taste. Everyday dates such as Fard and Kalmi are smaller and chewier.' },
      { q: 'Premium or Standard Medjool: which should I buy?', a: 'Both have the same soft texture and taste. Premium are jumbo-sized and look impressive for gifting; Standard are smaller and better value for everyday eating.' },
      { q: 'Do Medjool dates have seeds?', a: 'Yes, each has a single long stone that is easy to remove: just slit the date lengthwise and lift it out.' },
      { q: 'Why do Medjool dates cost more than other dates?', a: 'Medjool is a large, soft premium variety that has to be handled carefully so the fruit is not bruised, which makes it costlier than everyday dates such as Fard.' },
    ],
    reads: ['types-of-dates-in-india-ajwa-medjool-kalmi-fard', 'khajoor-names-in-arabic-hindi-english'],
  },

  'raisins': {
    title: 'Kishmish',
    hindi: 'किशमिश',
    aka: ['Kishmish', 'Kismis', 'Raisins', 'Golden Raisins', 'Dry Grapes', 'Sukhe Angoor'],
    seoTitle: 'Buy Raisins (Kishmish) Online – Golden Kishmish, No Added Sugar',
    seoDescription: 'Buy golden kishmish (raisins) online with no added sugar. How to use kishmish in sweets and pulao, how it differs from munakka, and how to store it.',
    intro: [
      'Kishmish (किशमिश) are seedless grapes dried until sweet and chewy. Mana kishmish are long, golden raisins: the pack lists one ingredient, raisins, with no added sugar.',
      'Kishmish is one of the most used dry fruits in the Indian kitchen: in kheer, halwa, sheera and sewaiyan, in pulao and biryani, and as a quick sweet snack.',
    ],
    howToUse: [
      'Fry briefly in ghee until they puff up, then add to kheer, halwa, sooji sheera or sewaiyan.',
      'Add to pulao, biryani and kormas for little bursts of sweetness.',
      'Soak overnight in water for a plump, softer raisin.',
      'Mix into trail mix, muesli, cakes and cookies.',
    ],
    buyingTips: [
      'Raisins should be plump, glossy and evenly coloured, and separate easily rather than form a solid lump.',
      'They should smell sweet and fruity, never sour or fermented.',
      'Avoid raisins that are very dry and hard, or sticky and wet.',
    ],
    storage: 'Keep kishmish in an airtight container in a cool, dry place and seal the pouch after every use. In hot, humid months, store the container in the fridge to keep them from turning sticky.',
    faqs: [
      { q: 'What is the difference between kishmish and munakka?', a: 'Kishmish are small, seedless dried grapes. Munakka are made from larger grapes, are softer and stickier, and contain seeds.' },
      { q: 'Do Mana raisins have added sugar?', a: 'No. The pack lists a single ingredient, raisins (kishmish), and 0 g added sugar.' },
      { q: 'Why do raisins puff up in ghee?', a: 'The heat turns the little moisture inside into steam, which inflates the raisin. Fry for just a few seconds; they burn quickly.' },
      { q: 'Why have my raisins become hard?', a: 'They have dried out. Soak them in warm water for 10 minutes before using, and store them airtight in future.' },
    ],
    reads: ['types-of-raisins-green-black-golden', 'kishmish-vs-munakka-difference'],
  },

  'munakka': {
    title: 'Munakka',
    hindi: 'मुनक्का',
    aka: ['Munakka', 'Munaqqa', 'Dried Grapes with Seeds', 'Large Raisins', 'Seeded Raisins'],
    seoTitle: 'Buy Munakka Online – Large Dried Grapes with Seeds',
    seoDescription: 'Buy munakka online: large, soft dried grapes with seeds and no added sugar. How munakka differs from kishmish, how to use it and how to store it.',
    intro: [
      'Munakka (मुनक्का) are large dried grapes with seeds. They are bigger, softer and stickier than kishmish, with a deep, rich sweetness.',
      'In many Indian homes munakka is soaked overnight and eaten in the morning, or added to milk, desserts and traditional recipes. The pack lists one ingredient, munakka (dried grapes, with seeds), with no added sugar.',
    ],
    varieties: {
      'regular': 'Smaller, brown munakka. The everyday, value choice.',
      'Premium': 'Medium-sized munakka with a golden-brown colour. Our most popular.',
      'Special Premium': 'Large, bright golden munakka. The best-looking and plumpest of the three.',
    },
    howToUse: [
      'Soak a few overnight in water and eat them in the morning; remove the seeds as you eat.',
      'Simmer in milk, or add to kheer and halwa.',
      'Chop (seeds removed) into chutneys, cakes and festive sweets.',
    ],
    buyingTips: [
      'Munakka should be plump and soft, with a glossy, even colour.',
      'They are naturally a little sticky. Very hard or very wet munakka are past their best.',
      'They should smell sweet and fruity, not sour or fermented.',
    ],
    storage: 'Keep munakka in an airtight container in a cool, dry place and seal the pouch after every use. In summer, the fridge keeps them soft and stops them from fermenting.',
    faqs: [
      { q: 'Does munakka have seeds?', a: 'Yes. Munakka are dried grapes with seeds; it is what sets them apart from kishmish. Remove the seeds before cooking, or as you eat.' },
      { q: 'What is the difference between munakka and kishmish?', a: 'Munakka are larger, softer, stickier and contain seeds. Kishmish are smaller, seedless and firmer.' },
      { q: 'Does Mana munakka have added sugar?', a: 'No. The ingredient list is simply munakka (dried grapes, with seeds), with 0 g added sugar.' },
      { q: 'Which munakka should I choose?', a: 'Regular is the value option; Premium is our most popular; Special Premium is the largest and brightest, nice for gifting.' },
    ],
    reads: ['kishmish-vs-munakka-difference', 'types-of-raisins-green-black-golden'],
  },

  'anjeer-figs': {
    title: 'Anjeer',
    hindi: 'अंजीर',
    aka: ['Anjeer', 'Anjir', 'Dried Figs', 'Dry Figs', 'Figs'],
    seoTitle: 'Buy Anjeer (Dried Figs) Online – Soft, Naturally Sweet Anjeer',
    seoDescription: 'Buy anjeer (dried figs) online. How to eat anjeer, soak it, use it in shakes and sugar-free sweets, and store it so it stays soft.',
    intro: [
      'Anjeer (अंजीर) are dried figs: soft and chewy, with a honey-like sweetness and the gentle crunch of the tiny seeds inside.',
      'Anjeer is eaten as a snack, soaked overnight in water or milk, blended into anjeer shakes, or ground with dates and nuts into barfi and rolls without added sugar.',
    ],
    howToUse: [
      'Eat as they are, or soak two or three overnight in water or milk and eat them in the morning.',
      'Blend soaked anjeer with milk and a few nuts into an anjeer shake.',
      'Grind with dates, almonds and pista into anjeer barfi or rolls.',
      'Chop into oats, salads, cakes and chutneys.',
    ],
    buyingTips: [
      'Good anjeer is soft and pliable, with a light golden-brown colour.',
      'A fine white powder on the skin can be natural fruit sugar. Fuzzy growth, a sour smell or insects are not.',
      'Very hard, dark anjeer is old and dried out.',
    ],
    storage: 'Store anjeer in an airtight container in a cool, dry place for a few weeks, or in the fridge for longer, especially in summer. If it hardens, soak it briefly in warm water.',
    faqs: [
      { q: 'How do I eat anjeer?', a: 'You can eat it straight from the pack. Many people soak two or three pieces overnight in water or milk and eat them in the morning, when they are soft and juicy.' },
      { q: 'What is anjeer called in English?', a: 'Anjeer is the fig. In its dried form it is called dried figs or dry figs.' },
      { q: 'Are the crunchy bits in anjeer seeds?', a: 'Yes. Figs are full of tiny edible seeds, which give anjeer its slight crunch.' },
      { q: 'Why has my anjeer turned hard?', a: 'It has lost moisture. Soak it in warm water for 10–15 minutes, and store it airtight (or in the fridge) in future.' },
    ],
    reads: ['how-to-eat-anjeer-dried-figs', 'dry-fruit-laddu-recipe-without-sugar'],
  },

  'makhana': {
    title: 'Makhana',
    hindi: 'मखाना',
    aka: ['Makhana', 'Phool Makhana', 'Fox Nuts', 'Foxnut', 'Gorgon Nut', 'Euryale Ferox', 'Lotus Seeds'],
    seoTitle: 'Buy Makhana (Phool Makhana) Online – Handpicked & Jumbo 6 Suta',
    seoDescription: 'Buy makhana (phool makhana, fox nuts) online: Mix Size, Handpicked and Jumbo 6 suta. How sizes work, how to roast makhana and how to store it.',
    intro: [
      'Makhana (मखाना), also called phool makhana or fox nuts, are the popped seeds of the prickly water lily (Euryale ferox), a plant grown in ponds, mainly in Bihar. They are often called "lotus seeds", although they come from a different water plant.',
      'Makhana is light and airy, with a mild taste that takes on whatever you cook it with: ghee and salt, masala, or jaggery. It is a popular vrat (fasting) food and the base of makhana kheer.',
    ],
    varieties: {
      'Mix Size': 'Makhana in natural, mixed sizes. Tastes the same; the value choice for kheer, curries and everyday roasting.',
      'Handpicked': 'Carefully selected, good-quality makhana. Our most popular choice for snacking.',
      'Handpicked Jumbo': 'Large "6 suta" makhana, the premium size grade. Big, round and white; best for snacking and gifting.',
    },
    howToUse: [
      'Roast in a little ghee on low heat until crisp, then toss with salt, pepper or chaat masala.',
      'Make makhana kheer by simmering roasted, crushed makhana in milk with cardamom.',
      'Add to curries (makhana matar, makhana paneer) for a soft, absorbent bite.',
      'Coat in jaggery for a sweet snack, or mix into trail mix.',
    ],
    buyingTips: [
      'Good makhana is white to creamy white, round and light. The bigger and more even the pieces, the higher the grade.',
      'Press one between your fingers: fresh makhana crunches or crushes easily. Chewy makhana has absorbed moisture (roasting will fix this).',
      'Avoid makhana with lots of black husk, broken pieces or a musty smell.',
    ],
    storage: 'Makhana absorbs moisture from the air and goes chewy, so keep it in an airtight container in a dry place. If it softens, dry-roast it on low heat for a few minutes until crisp again.',
    faqs: [
      { q: 'What does "6 suta" mean for makhana?', a: 'Suta is the traditional size grade for makhana: the higher the number, the bigger the seed. 6 suta is a large, premium size.' },
      { q: 'Is makhana the same as lotus seed?', a: 'Not exactly. Makhana is often sold as "lotus seeds", but it comes from the prickly water lily, Euryale ferox, a different plant.' },
      { q: 'Do I need to roast makhana before eating?', a: 'Makhana is already popped and can be eaten as it is, but a few minutes of dry or ghee roasting makes it far crisper and tastier.' },
      { q: 'Why is my makhana chewy?', a: 'It has absorbed moisture. Dry-roast it on low heat for 5–8 minutes, stirring, until it crunches again.' },
    ],
    reads: ['roasted-makhana-recipe', 'homemade-trail-mix-recipe'],
  },

  'cranberry': {
    title: 'Dried Cranberries',
    hindi: 'क्रैनबेरी',
    aka: ['Cranberry', 'Dried Cranberry', 'Craisins', 'Cranberry Dry Fruit'],
    seoTitle: 'Buy Dried Cranberries Online – Sweet-Tart Cranberry Dry Fruit',
    seoDescription: 'Buy dried cranberries online. Sweet-tart and chewy: how to use cranberries in salads, oats, baking and trail mix, and how to store them.',
    intro: [
      'Dried cranberries (क्रैनबेरी) are small, deep red berries with a chewy texture and a sweet-tart taste. Fresh cranberries are too sour to eat raw, so the dried fruit is how most people enjoy them.',
      'Their bright colour and tang make them a favourite in salads, muesli, baking and trail mixes, and a good partner for nuts.',
    ],
    howToUse: [
      'Sprinkle over oats, muesli, yoghurt or salads.',
      'Bake into muffins, cookies, granola bars and cakes.',
      'Mix with almonds, cashews and seeds for a quick trail mix.',
      'Add to pulao or stuffing for a sweet-sour note.',
    ],
    buyingTips: [
      'Dried cranberries should be soft, plump and a deep, even red.',
      'They should separate easily rather than form a hard, sugary block.',
      'A fresh fruity smell is right; a fermented or stale smell is not.',
    ],
    storage: 'Keep dried cranberries in an airtight container in a cool, dry place, or in the fridge in hot weather. Seal the pouch after every use so they stay soft.',
    faqs: [
      { q: 'Are dried cranberries sweetened?', a: 'Most dried cranberries are infused with a little sugar or fruit juice while drying, because fresh cranberries are very sour. Check the pack label for the exact ingredients.' },
      { q: 'How do I use dried cranberries?', a: 'Use them like raisins: in oats, salads, baking, trail mix and pulao. Their tang pairs well with nuts and dark chocolate.' },
      { q: 'What is the difference between dried cranberries and blueberries?', a: 'Cranberries are red, chewier and tangier; blueberries are dark blue, softer and milder. Both work in the same recipes.' },
    ],
    reads: ['dried-cranberries-and-blueberries-how-to-use', 'homemade-trail-mix-recipe'],
  },

  'blueberry': {
    title: 'Dried Blueberries',
    hindi: 'ब्लूबेरी',
    aka: ['Blueberry', 'Dried Blueberry', 'Blueberry Dry Fruit', 'Dry Blueberries'],
    seoTitle: 'Buy Dried Blueberries Online – Blueberry Dry Fruit',
    seoDescription: 'Buy dried blueberries online. Sweet, mildly tangy and soft: how to use blueberries in oats, smoothies and baking, and how to store them.',
    intro: [
      'Dried blueberries (ब्लूबेरी) are small, dark blue-purple berries, soft and chewy, with a sweet and gently tangy taste.',
      'They are easy to use: straight from the pack as a snack, over breakfast bowls, or baked into muffins and cakes, where they add colour and a fruity sweetness.',
    ],
    howToUse: [
      'Add to oats, muesli, cornflakes or yoghurt.',
      'Bake into muffins, pancakes, cakes and cookies.',
      'Blend into smoothies or milkshakes.',
      'Mix with nuts and seeds into trail mix.',
    ],
    buyingTips: [
      'Dried blueberries should be soft and plump, a deep blue-purple, and separate easily.',
      'Avoid berries that are rock-hard, clumped solid, or smell fermented.',
    ],
    storage: 'Keep dried blueberries in an airtight container in a cool, dry place, or in the fridge in hot weather. Seal the pouch after every use.',
    faqs: [
      { q: 'How do I use dried blueberries?', a: 'As a snack, over breakfast, in smoothies, and in baking: anywhere you would use raisins or fresh blueberries.' },
      { q: 'Are dried blueberries sweetened?', a: 'Many dried blueberries are lightly sweetened during drying. Check the pack label for the exact ingredients.' },
      { q: 'Can I soak dried blueberries?', a: 'Yes. A 10-minute soak in warm water or juice plumps them up, which is handy before baking.' },
    ],
    reads: ['dried-cranberries-and-blueberries-how-to-use', 'homemade-trail-mix-recipe'],
  },
}
