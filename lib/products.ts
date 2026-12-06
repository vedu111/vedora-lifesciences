export type ProductCategoryId =
  | "heart-omega"
  | "protein-fitness"
  | "skin-collagen"
  | "minerals-wellness"
  | "protein-snacks";

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
  tagline: string;
}

export interface ProductPack {
  label: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: ProductCategoryId;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  composition: string;
  benefits: string;
  howToUse: string;
  packs: ProductPack[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "minerals-wellness",
    label: "Minerals & Wellness",
    tagline:
      "Chelated magnesium, bone minerals, targeted multivitamins, probiotics, eye care, and Ayurvedic adaptogens for everyday balance.",
  },
  {
    id: "heart-omega",
    label: "Heart & Omega",
    tagline:
      "High-strength fish oil, plant-based algal DHA, and time-release omega multivitamins for cardiovascular, brain, and joint support.",
  },
  {
    id: "skin-collagen",
    label: "Skin & Collagen",
    tagline:
      "Marine and plant-based collagen peptides, biotin, and hair-skin-nail gummies formulated for radiance, elasticity, and strength.",
  },
  {
    id: "protein-fitness",
    label: "Protein & Fitness",
    tagline:
      "Clean plant proteins, whey-herb blends, micronized creatine, electrolytes, and Himalayan Shilajit for strength and daily recovery.",
  },
  {
    id: "protein-snacks",
    label: "Protein Rich Snacks",
    tagline:
      "RiteBite Max Protein daily and active protein bars, 7-grain breakfast cookies, and roasted peanut butters for sustained energy.",
  },
];

export const PRODUCTS: ProductItem[] = [
  // =========================================================================
  // 1. HEART & OMEGA (5)
  // =========================================================================
  {
    id: "wn-4x-omega-3",
    name: "4X Strength Omega-3 Fish Oil",
    brand: "Wellbeing Nutrition",
    category: "heart-omega",
    subtitle: "Slow · High Strength · 60 softgels",
    description:
      "A high-strength, molecularly distilled deep-sea fish oil in the triglyceride form, with 74% pure omega-3 content and added curcumin. Mercury-free and heavy-metal tested.",
    image: "/img/products/wn-4x-omega-3.jpg",
    highlights: [
      "Per serving (2 softgels): 1850 mg fish oil with 763 mg EPA and 508 mg DHA",
      "Triglyceride form with curcumin extract (95% curcuminoids)",
      "Mercury-free, gluten-free, no artificial additives or preservatives",
      "Shelf life 18 months",
    ],
    composition:
      "Marine lipid concentrate (fish oil), EPA & DHA (triglyceride forms), other omega-3 triglycerides, curcumin extract (95% curcuminoids), peppermint oil. Capsule shell: bovine gelatin.",
    benefits:
      "Supports heart health, brain function, memory and focus, joint comfort, immunity, skin health and exercise recovery.",
    howToUse:
      "Take 2 softgels daily after any meal, or as suggested by your healthcare professional. Use daily for 4–8 weeks for best results.",
    packs: [
      { label: "Pack of 1 · 60 softgels (30 days)" },
      { label: "Pack of 2 · 120 softgels" },
    ],
  },
  {
    id: "cf-5x-omega-3",
    name: "5X Strength Omega-3 Fish Oil",
    brand: "Carbamide Forte",
    category: "heart-omega",
    subtitle: "2730 mg fish oil per serving · Lemon flavour · 60 softgels",
    description:
      "A high-strength fish oil with 1590 mg total omega-3 per serving (900 mg EPA + 600 mg DHA), enriched with vitamins A, D3 and E. Lemon flavoured to avoid the fishy aftertaste; molecularly distilled and mercury-free.",
    image: "/img/products/cf-5x-omega-3.jpg",
    highlights: [
      "2730 mg fish oil and 1590 mg omega-3 per serving (2 softgels)",
      "900 mg EPA · 600 mg DHA · 90 mg other omega-3s",
      "Enriched with Vitamins A, D3 and E",
      "Lemon flavour · non-GMO · pharma-grade standards",
    ],
    composition:
      "Per serving (2 softgels): Fish oil 2730 mg; total Omega-3 fatty acids 1590 mg (EPA 900 mg, DHA 600 mg, other omega-3s 90 mg); Vitamins A, D3 and E.",
    benefits:
      "Supports heart, brain, joint, eye, skin and immune health as part of a healthy lifestyle.",
    howToUse:
      "1 serving = 2 softgels. Take as directed on the pack label or by your healthcare professional, preferably with a meal.",
    packs: [
      { label: "Pack of 1 · 60 softgels (30 servings)" },
      { label: "Pack of 2 · 120 softgels" },
      { label: "Pack of 3 · 180 softgels" },
    ],
  },
  {
    id: "cf-veg-omega-3",
    name: "Veg Omega-3 1000 mg with Algal DHA",
    brand: "Carbamide Forte",
    category: "heart-omega",
    subtitle: "Fish-free plant-based omega-3 · 60 liquid-filled capsules",
    description:
      "A fish-free, plant-based omega-3 with DHA sourced from algae – for people who want omega-3 support without fishy smell or aftertaste. 100% vegetarian.",
    image: "/img/products/cf-veg-omega-3.jpg",
    highlights: [
      "Algal DHA (plant-based) – no fish oil used",
      "1000 mg per serving; pack states Algal DHA 10% per serving",
      "No fishy smell or aftertaste",
      "Vegetarian · made in India",
    ],
    composition:
      "Algal oil providing DHA (omega-3), 1000 mg per serving. Per-serving DHA amount is given on the pack label as 10% (Algal DHA).",
    benefits:
      "Supports heart, brain, joint and immune health – a fish-free source of DHA.",
    howToUse:
      "Take as directed on the pack label or as advised by your healthcare professional.",
    packs: [
      { label: "Pack of 1 · 60 capsules" },
      { label: "Pack of 2 · 120 capsules" },
      { label: "Pack of 3 · 180 capsules" },
    ],
  },
  {
    id: "wn-multi-omega-him",
    name: "Multi + Omega for Him",
    brand: "Wellbeing Nutrition",
    category: "heart-omega",
    subtitle: "Slow · Time-release beadlets + oil capsules · 60 capsules",
    description:
      "A time-release multivitamin for men aged 18+, combining 23 essential nutrients in microbeadlets with vegan DHA omega oil in a 2-in-1 capsule – for energy, cognition and immunity.",
    image: "/img/products/wn-multi-omega-him.jpg",
    highlights: [
      "23 essential nutrients, 8-hour time-release",
      "2-in-1: beadlets + vegan algae-oil omega capsule",
      "Includes ginseng extract, inositol, digestive enzymes and plant extracts",
      "Free from gluten, lactose, artificial colours, flavours, preservatives and fillers",
    ],
    composition:
      "Vitamins A, C, D3 (from lichen), K2 (MK-7), E and B-complex; Iron, Iodine, Zinc, Copper, Chromium, Molybdenum, Manganese, Selenium, Boron; vegan DHA (algae oil); Inositol; Ginseng extract; digestive enzymes; spirulina, goji, blueberry, kale, ginger, lycopene, lutein and other plant extracts.",
    benefits:
      "Supports energy, sleep quality, metabolism, immunity, focus and cognitive performance, muscle recovery, bone and joint health and heart health.",
    howToUse:
      "Take 2 capsules daily after any meal, or as suggested by your healthcare professional. Use for at least 12 weeks for best results.",
    packs: [
      { label: "Pack of 1 · 60 capsules (30 days)" },
      { label: "Pack of 2 · 120 capsules" },
    ],
  },
  {
    id: "wn-multi-omega-her",
    name: "Multi + Omega for Her",
    brand: "Wellbeing Nutrition",
    category: "heart-omega",
    subtitle: "Slow · Time-release beadlets + oil capsules · 60 capsules",
    description:
      "A time-release multivitamin for women aged 18–49, combining 22 essential nutrients in microbeadlets with vegan DHA omega oil in a 2-in-1 capsule – for energy, beauty and PMS support.",
    image: "/img/products/wn-multi-omega-her.jpg",
    highlights: [
      "22 essential nutrients, 8-hour time-release",
      "2-in-1: beadlets + vegan algae-oil omega capsule",
      "Supports skin, hair and nail health",
      "Plant-based blend with CoQ10, cranberry and digestive enzymes",
    ],
    composition:
      "Vitamins A, C, D3 (from lichen), E, K2, B1, B2, B3, B5, B6, B7, B9, B12; Iron, Zinc, Selenium, Manganese, Chromium, Iodine, Copper, Molybdenum, Boron; vegan DHA (algae oil); CoQ10, cranberry extract, digestive enzymes, plant blend (spirulina, goji, milk thistle and others).",
    benefits:
      "Supports energy and fatigue, immunity, hormonal health, and skin, hair and nail health. Its B9, B12 and iron blend is positioned for PMS-related fatigue, mood and bloating.",
    howToUse:
      "Take 2 capsules daily after any meal, or as suggested by your healthcare professional. Use for at least 12 weeks for full benefits.",
    packs: [
      { label: "Pack of 1 · 60 capsules (30 days)" },
      { label: "Pack of 2 · 120 capsules" },
    ],
  },
  {
    id: "centrum-omega-3",
    name: "Centrum Omega-3 Fish Oil",
    brand: "Centrum",
    category: "heart-omega",
    subtitle: "Natural anchovies & sardines · Clinically studied ingredient · 60 capsules",
    description:
      "Omega-3 fish oil sourced from natural anchovies and sardines – for heart, skin, eye and joint health, with EPA and DHA.",
    image: "/img/products/centrum-omega-3.jpg",
    highlights: [
      "Natural anchovies & sardines fish oil",
      "Clinically studied ingredient",
      "For heart, skin, eye and joint health",
      "Supports brain function, immunity and muscle performance",
    ],
    composition:
      "Fish oil from anchovies and sardines providing EPA and DHA omega-3 fatty acids; softgel capsules.",
    benefits:
      "Supports heart health (incl. normal blood pressure and HDL cholesterol), joint comfort, brain and eye health (DHA), skin and hair well-being and immune function.",
    howToUse: "Take as directed on the pack label.",
    packs: [{ label: "60 capsules" }],
  },

  // =========================================================================
  // 2. PROTEIN & FITNESS (8)
  // =========================================================================
  {
    id: "cureveda-pro-build-protein",
    name: "Pro-Build Plant Protein + 6 Mushroom Superpower",
    brand: "Cureveda",
    category: "protein-fitness",
    subtitle: "Real Belgian Chocolate · 28 g protein · Vegan · Dairy-free",
    description:
      "A vegan, dairy-free protein powder combining 28 g of plant protein per serving with six functional mushroom extracts and fermented papaya for gut support. Positioned for muscle growth, post-workout recovery, endurance and mental focus.",
    image: "/img/products/cureveda-pro-build-protein.jpg",
    highlights: [
      "28 g protein, all 9 essential amino acids and about 4.9 g BCAA per serving",
      '"11 key ingredients" – clean, streamlined formula',
      "No added sugar, gums, fillers, artificial flavours or sweeteners",
      "Smooth, delicious Belgian chocolate taste",
    ],
    composition:
      "Hydrolyzed Canadian pea protein isolate; fruiting-body extracts of Cordyceps, Lion’s Mane, Chaga, Reishi, Turkey Tail and Shiitake; fermented papaya (pre- & probiotic); sunflower seeds; cacao; monk fruit.",
    benefits:
      "Supports muscle growth and post-workout recovery, endurance and stamina, mental focus, and digestive comfort.",
    howToUse:
      "Mix 1 scoop daily in water, plant milk or a smoothie – commonly post-workout or whenever an extra protein boost is needed.",
    packs: [{ label: "500 g pouch · Real Belgian Chocolate" }],
  },
  {
    id: "cureveda-pro-chia-protein",
    name: "Pro+ Chia Plant Protein",
    brand: "Cureveda",
    category: "protein-fitness",
    subtitle: "Classic / Real Belgian Chocolate · 24 g protein · Vegan",
    description:
      "A vegan, dairy-free protein powder made with hydrolyzed Canadian yellow pea protein, chia seeds, sunflower seeds, fermented papaya and monk fruit – for daily protein intake, workout recovery and digestive comfort.",
    image: "/img/products/cureveda-pro-chia-protein.jpg",
    highlights: [
      "24 g protein and 4.3 g BCAA per 24 g serving; 9 essential amino acids",
      '"6 key ingredients" – 0 added sugar',
      "Free from gums, fillers, artificial flavours, artificial sweeteners and coconut milk powder",
      "Vegan, soy-free and gluten-free",
    ],
    composition:
      "Hydrolyzed Canadian pea protein; chia seeds; sunflower seeds; fermented papaya; cacao; monk fruit.",
    benefits:
      "Helps close daily protein gaps and supports muscle repair and maintenance; aimed at people seeking easier digestion than whey or standard plant proteins.",
    howToUse:
      "Blend 1 level scoop (24 g) in about 350 ml of water, milk or a smoothie – post-workout, as a snack or any time of day. Store sealed in a cool, dry place.",
    packs: [
      { label: "Starter Pack · 500 g" },
      { label: "Progress Pack · 1 kg" },
      { label: "Results Pack · 1.5 kg" },
    ],
  },
  {
    id: "cureveda-plant-protein-herbs",
    name: "Plant Protein & Herbs",
    brand: "Cureveda",
    category: "protein-fitness",
    subtitle: "6 fruity flavours · 15 g protein · Single-serve sachets",
    description:
      "A dairy-free, fruity and refreshing plant protein supplement delivering 15 g of protein per serving, blended with five herbs. An everyday, on-the-go protein option for people who prefer a light fruity drink over a heavy chocolate shake.",
    image: "/img/products/cureveda-plant-protein-herbs.jpg",
    highlights: [
      "15 g vegan plant protein per sachet",
      "Infused with 5 herbs, including Ashwagandha, Triphala and Amla",
      "Zero sugar, zero preservatives, no sucralose",
      "Convenient single-serve sachets (22–23 g each)",
    ],
    composition:
      "Plant protein with a blend of 5 herbs (including Ashwagandha, Triphala and Amla). Flavours: Watermelon Cooler, Green Apple, Guava Sweet Chilli, Orange Tang, Pineapple Punch, Strawberry Burst.",
    benefits:
      "Everyday protein top-up and recovery for busy adults and teens; easy to digest, with herbs for general wellness.",
    howToUse:
      "Tear open 1 sachet, empty into about 250 ml of water, shake, stir or blend until dissolved and sip – any time of day.",
    packs: [
      { label: "Results Pack · 18 sachets (6 flavours × 3)" },
      { label: "Progress Pack · 24 sachets (6 flavours × 4)" },
    ],
  },
  {
    id: "oziva-protein-herbs-women",
    name: "Protein & Herbs for Women",
    brand: "OZiva",
    category: "protein-fitness",
    subtitle: "Chocolate flavour · 800 g · Whey protein with herbs",
    description:
      "A protein powder designed for women, combining cold-processed whey protein concentrate with Ayurvedic herbs and digestive enzymes. 20 g protein and 4.7 g BCAA per serving with no added sugar.",
    image: "/img/products/oziva-protein-herbs-women.jpg",
    highlights: [
      "20 g protein and 4.7 g BCAA per serving",
      "Herbs: Shatavari, Curcumin, Flax seeds, Cinnamon, Green tea, Tulsi",
      "Digestive enzymes: Papain and Bromelain",
      "Soy-free, gluten-free; no artificial sweeteners, fillers or added colours",
    ],
    composition:
      "Cold-processed whey protein concentrate, Shatavari, Curcumin, Flax seeds, Cinnamon, Green tea, Tulsi, Papain and Bromelain.",
    benefits:
      "Supports better metabolism, recovery and energy; Shatavari and Curcumin support hormonal balance. Gentler on the gut with added enzymes.",
    howToUse:
      "Mix 1 heaped scoop in 180–200 ml of water until smooth. Take post-workout, in the morning or between meals, ideally daily.",
    packs: [
      { label: "Starter Pack + Shaker · 13 servings" },
      { label: "Results Pack · 27 servings" },
      { label: "Value Pack · 54 servings (2 × 800 g)" },
      { label: "Retainer Pack · 81 servings (3 × 800 g)" },
    ],
  },
  {
    id: "cf-plant-protein-plus",
    name: "Plant Protein+ (Vegan Protein Powder)",
    brand: "Carbamide Forte",
    category: "protein-fitness",
    subtitle: "25 g protein · 4 g BCAA · Multivitamin & digestive enzymes · 1 kg",
    description:
      "A plant-based protein with 25 g protein per serving from pea protein isolate and brown rice protein, plus 4 g BCAA, 13 vitamins and minerals, superseeds, greens, superfoods and digestive enzymes. 0 g added sugar.",
    image: "/img/products/cf-plant-protein-plus.jpg",
    highlights: [
      "25 g protein and 4 g BCAA per serving",
      "13 vitamins and minerals, digestive enzymes",
      "Superseeds, greens and superfoods; 0 g added sugar",
      "Lactose-free · vegetarian · easy to digest",
    ],
    composition:
      "Pea protein isolate, brown rice protein, multivitamin and mineral blend (13), digestive enzymes, superseeds, greens and superfoods. 25 g protein · 4 g BCAA per serving.",
    benefits:
      "Supports muscle growth and post-workout recovery; can be used as a meal replacement or breakfast shake and promotes fullness.",
    howToUse:
      "Mix 1 serving in water, milk or a smoothie as directed on the pack label.",
    packs: [
      { label: "Pack of 1 · 1 kg (28 servings)" },
      { label: "Pack of 2 · 2 kg" },
      { label: "Pack of 3 · 3 kg" },
    ],
  },
  {
    id: "cf-creatine-monohydrate",
    name: "Micronized Creatine Monohydrate",
    brand: "Carbamide Forte",
    category: "protein-fitness",
    subtitle: "Unflavoured · 500 g · 161 servings",
    description:
      "Micronized creatine monohydrate powder for faster mixing and absorption – supports lean muscle, strength, power and energy during high-intensity training. 100% vegetarian.",
    image: "/img/products/cf-creatine-monohydrate.jpg",
    highlights: [
      "3 g (3000 mg) creatine monohydrate per serving",
      "About 161 servings per 500 g tub",
      "Micronized for faster dissolution",
      "Unflavoured · vegetarian · dope-free",
    ],
    composition:
      "Creatine monohydrate (micronized) 3000 mg per serving. Serving size 3 g.",
    benefits:
      "Supports lean muscle, strength, explosive performance and recovery between high-intensity sets; helps delay fatigue.",
    howToUse:
      "Mix 1 serving (3 g) into water, a protein shake, coffee or any drink, before or after a workout. Keep tightly sealed in a cool, dry place.",
    packs: [
      { label: "Pack of 1 · 500 g" },
      { label: "Pack of 2 · 1 kg" },
      { label: "Pack of 3 · 1.5 kg" },
    ],
  },
  {
    id: "wuw-daily-electrolytes",
    name: "Daily Electrolytes",
    brand: "What's Up Wellness",
    category: "protein-fitness",
    subtitle: "Sachets · 4 flavours · Zero added sugar",
    description:
      "A great-tasting daily hydration drink with 4 essential salts and B-vitamins, sweetened with stevia – to improve hydration, replenish lost nutrients, reduce fatigue and maintain all-day energy.",
    image: "/img/products/wuw-daily-electrolytes.jpg",
    highlights: [
      "4 essential salts: Sodium, Potassium, Magnesium and Zinc",
      "Added B-vitamins (also Vitamin C) to support absorption and immunity",
      "0 g added sugar, under 6 calories per sachet, no artificial colours",
      "Flavours: Assorted, Orange, Lemon and Guava",
    ],
    composition:
      "Sodium, Potassium, Magnesium, Zinc, B-vitamins and Vitamin C; sweetened with stevia. No artificial colours or flavours.",
    benefits:
      "Supports hydration, helps reduce fatigue and muscle cramps, supports recovery after workouts and maintains energy through the day.",
    howToUse:
      "Empty 1 sachet into a bottle, add 300–350 ml of water, shake to mix and drink. Tastes best chilled.",
    packs: [
      { label: "Starter · 30 sachets · 30 days" },
      { label: "Progress · 60 sachets · 60 days" },
      { label: "Result · 90 sachets · 90 days (with free gift)" },
    ],
  },
  {
    id: "cureveda-himalayan-shilajit",
    name: "Himalayan Shilajit Resin",
    brand: "Cureveda",
    category: "protein-fitness",
    subtitle: "Purified & filtered resin · Sourced from Ladakh",
    description:
      "An Ayurvedic dietary supplement in purified resin form, sourced from Himalayan peaks in Ladakh and purified with Triphala water, with no added fillers or synthetic additives. Marketed for stamina, strength, energy, workout recovery and cognitive support.",
    image: "/img/products/cureveda-himalayan-shilajit.jpg",
    highlights: [
      "Contains up to 90% fulvic acid (as stated by the brand)",
      "Naturally rich in trace minerals such as magnesium and iron",
      "In-house manufacturing, 8-step quality check and batch lab testing for heavy metals",
      "Comes with a measuring spoon",
    ],
    composition:
      "Purified Shilajit resin (Asphaltum punjabianum), Triphala-purified; standardised for fulvic acid.",
    benefits:
      "Traditionally used as a Rasayana (rejuvenator) for energy, stamina, strength, workout recovery and focus. Gradual changes are typically seen over 4–8+ weeks of regular use.",
    howToUse:
      "Dissolve 250 mg (a pea-sized amount using the spoon) in about 200 ml of lukewarm water or milk, once daily, usually in the morning. If the resin stiffens, warm the closed jar in warm water or mild sunlight.",
    packs: [
      { label: "Starter Pack · 20 g (≈ 80 servings)" },
      { label: "Progress Pack · 40 g" },
      { label: "Results Pack · 60 g" },
    ],
  },

  // =========================================================================
  // 3. SKIN & COLLAGEN (11)
  // =========================================================================
  {
    id: "wuw-beauty-collagen",
    name: "Beauty Collagen",
    brand: "What's Up Wellness",
    category: "skin-collagen",
    subtitle: "Titagen® marine collagen Type I & III · 3 flavours · Powder",
    description:
      "A marine collagen powder (Titagen® Type I & III, 5 g per serving) infused with Taurine, Glutathione and Hyaluronic Acid, for men and women who want brighter, firmer and more hydrated skin.",
    image: "/img/products/wuw-beauty-collagen.jpg",
    highlights: [
      "5 g Titagen® marine collagen per serving",
      "Infused with Taurine, Glutathione and Hyaluronic Acid",
      "Also lists Biotin, Vitamin C, Zinc and Vitamin E",
      "Unflavoured version mixes into tea, milk or smoothies",
    ],
    composition:
      "Titagen® Marine Collagen Type I & III (5 g per serving), Taurine, Glutathione, Hyaluronic Acid, Biotin, Vitamin C, Zinc, Vitamin E.",
    benefits:
      "Helps reduce wrinkles and sagginess, improves skin hydration and glow, supports stronger and shinier hair; glutathione helps even skin tone.",
    howToUse:
      "Mix 1 scoop into water or another beverage and take daily. Use for at least 3 months for best results.",
    packs: [
      { label: "Pack of 1 · 25 days" },
      { label: "Pack of 2 · 50 days (with free gift)" },
      { label: "Pack of 3 · 75 days (with free gift)" },
    ],
  },
  {
    id: "wuw-beauty-gummies",
    name: "Beauty Gummies",
    brand: "What's Up Wellness",
    category: "skin-collagen",
    subtitle: "Biotin gummies · Strawberry flavour · No added sugar",
    description:
      "Daily vegan gummies with natural biotin, selenium, grape seed extract and vitamins, made for healthier hair, skin and nails in men and women aged 18–50.",
    image: "/img/products/wuw-beauty-gummies.jpg",
    highlights: [
      "Natural biotin (from Sesbania extract), Selenium, Zinc and Folic Acid",
      "Aloe Vera, Grape Seed Extract and Sea Buckthorn with Vitamins A, B5, B6, B12, C, D & E",
      "100% vegan (pectin-based), gluten-free, no added sugar",
      "No artificial colours, flavours or preservatives · shelf life 18 months",
    ],
    composition:
      "Biotin (natural, Sesbania extract), Selenium, Zinc, Folic Acid, Aloe Vera, Grape Seed Extract, Sea Buckthorn, Vitamins A, B5, B6, B12, C, D and E. Contains about 0.86 g sugar per gummy (mainly from FOS prebiotic fibre).",
    benefits:
      "Helps reduce hair fall and hair thinning, makes hair shinier and skin smoother and softer, strengthens brittle nails, and helps reduce dark spots.",
    howToUse:
      "Take 1 gummy daily after a meal (not on an empty stomach). Use for about 3 months for the full effect.",
    packs: [
      { label: "30 Days · 30 gummies" },
      { label: "60 Days · 60 gummies" },
      { label: "90 Days · 90 gummies" },
    ],
  },
  {
    id: "wn-pure-marine-collagen",
    name: "Pure Marine Collagen Peptides",
    brand: "Wellbeing Nutrition",
    category: "skin-collagen",
    subtitle: "Korean collagen peptides · Type I & III · Unflavoured · 200 g",
    description:
      "100% pure hydrolysed Korean marine collagen peptides – 8 g of collagen per serving, wild-caught and mercury-free – to combat signs of ageing and support skin, hair, nails, bones and joints.",
    image: "/img/products/wn-pure-marine-collagen.jpg",
    highlights: [
      "8 g hydrolysed collagen per serving (about 25 servings)",
      "Type I & Type III collagen (roughly 90% / 10%)",
      "Peptides under 1,000 daltons for absorption",
      "Unflavoured – mixes into water, coffee, smoothies, shakes or oats",
    ],
    composition:
      "100% pure hydrolysed Korean marine collagen peptides (Type I & III), 8 g per serving. No added flavour.",
    benefits:
      "Reduces signs of ageing, enhances skin firmness, elasticity and hydration, refines skin texture and supports collagen density and joint health.",
    howToUse:
      "Mix 1 scoop in 250 ml water, or add to coffee, smoothies, shakes, juices or oats. Use daily for 8–12 weeks for best results.",
    packs: [
      { label: "Pack of 1 · 200 g · ≈ 25 servings" },
      { label: "Pack of 2 · 400 g" },
      { label: "Pack of 3 · 600 g" },
      { label: "Pack of 4 · 800 g" },
    ],
  },
  {
    id: "wn-beauty-collagen",
    name: "Beauty Collagen (Korean Marine)",
    brand: "Wellbeing Nutrition",
    category: "skin-collagen",
    subtitle: "Korean marine collagen peptides · 2 flavours · 250 g",
    description:
      "Korean marine collagen peptides (Type I & III) from wild-caught salmon, nano-hydrolysed below 1,000 daltons, enriched with Hyaluronic Acid, Astaxanthin, Biotin and Vitamins C & E for beauty from within.",
    image: "/img/products/wn-beauty-collagen.jpg",
    highlights: [
      "8 g marine collagen per serving",
      "With Hyaluronic Acid, Astaxanthin, rose hip, acerola cherry (Vitamin C), Vitamin E and biotin",
      "Wild-caught, mercury-free",
      "Two flavours: Mango Peach and Strawberry Watermelon",
    ],
    composition:
      "Marine collagen peptides Types I & III (8,000 mg per serving), Hyaluronic Acid, Rose hip extract, Acerola cherry extract, Sesbania agati leaf extract (biotin), Astaxanthin, Vitamin E; citric & malic acid, steviol glycoside, pink salt.",
    benefits:
      "Improves skin hydration and elasticity, reduces the appearance of fine lines and wrinkles, supports skin evenness, hair texture and fewer brittle nails.",
    howToUse:
      "Mix 1 scoop in 250 ml water, or add to smoothies, shakes, juices or overnight oats. Use daily for 12 weeks for best results.",
    packs: [
      { label: "Mango Peach · 250 g · Pack of 1" },
      { label: "Strawberry Watermelon · 250 g · Pack of 1" },
      { label: "Pack of 2 · 500 g" },
      { label: "Pack of 4 · 1 kg" },
    ],
  },
  {
    id: "oziva-collagen-builder",
    name: "Plant Based Collagen Builder (Vegan Collagen)",
    brand: "OZiva",
    category: "skin-collagen",
    subtitle: "Guava Glow · Classic · Berry Orange · Watermelon",
    description:
      "A vegan collagen-building powder that supports the body’s natural collagen production for youthful, radiant skin. Vegan Society (UK) certified, soy-free, gluten-free, with no added sugar or preservatives.",
    image: "/img/products/oziva-collagen-builder.jpg",
    highlights: [
      "Supports natural collagen production and skin radiance",
      "Per serving: 70 mg Silica, 40 mg Vitamin C, 252 mcg Biotin",
      "8 anti-ageing superfoods, 10 pro-collagen superfoods and 3 standardised wholefood vitamin extracts",
      "Available in 4 flavours",
    ],
    composition:
      "Acai berry, Acerola cherry, Amla, Biotin, Silica and Vitamin C, with anti-ageing and pro-collagen superfoods and standardised wholefood vitamin extracts.",
    benefits:
      "Promotes a youthful, radiant look and supports skin glow and the appearance of fine lines and wrinkles.",
    howToUse:
      "Take 1 scoop daily after dinner or in the evening before bed. Use consistently for about 3 months for visible results.",
    packs: [
      { label: "Starter Pack · 200 g · 33 servings" },
      { label: "Value Pack · 400 g (2 × 200 g) · 66 servings" },
      { label: "Advanced Glow Pack · 200 g Collagen + 15 Gluta Tablets" },
    ],
  },
  {
    id: "oziva-plant-based-biotin",
    name: "Plant Based Biotin 10,000+ mcg",
    brand: "OZiva",
    category: "skin-collagen",
    subtitle: "From natural Sesbania extract · Powder · Classic / Lemon",
    description:
      "A whole-food biotin powder from Sesbania Agati leaves, delivering 10,000+ mcg of biotin for stronger hair, healthier skin and nails.",
    image: "/img/products/oziva-plant-based-biotin.jpg",
    highlights: [
      "10,000+ mcg biotin from Sesbania Agati leaves",
      "Vegan – certified by the Vegan Society (UK)",
      "No artificial flavours, colours or preservatives",
      "Two flavours: Biotin Classic and Biotin Lemon (amla & pomegranate flavour)",
    ],
    composition:
      "Biotin from Sesbania Agati leaf extract (10,000+ mcg), with amla and pomegranate flavouring in the Lemon variant.",
    benefits:
      "Supports hair growth and hair-fall control, healthy skin and nails; also supports energy metabolism, healthy blood cells and neural health.",
    howToUse:
      "Mix 1–2 scoops in 100–150 ml of water once daily, preferably with a meal. Suggested use for 3–6 months.",
    packs: [
      { label: "Starter Pack · 125 g · 15 servings" },
      { label: "Progress Pack · 250 g (2 × 125 g) · 30 servings" },
      { label: "Result Pack · 375 g (3 × 125 g) · 45 servings" },
    ],
  },
  {
    id: "oziva-hair-vitamins",
    name: "Plant Based Hair Vitamins",
    brand: "OZiva",
    category: "skin-collagen",
    subtitle: "With Biotin, Iron & DHT Blocker · 60 vegetarian capsules",
    description:
      "A plant-based hair supplement formulated to support new hair growth, strengthen hair roots and control hair fall, using whole-food sourced nutrients.",
    image: "/img/products/oziva-hair-vitamins.jpg",
    highlights: [
      "Plant-based biotin (SesZenBio®)",
      "Iron from curry leaves (CZen-Iron™) and zinc from guava leaves (GZen-Zinc™)",
      "Vitamin E from sunflower seeds and Brahmi",
      "Supports thickness and density of hair",
    ],
    composition:
      "Plant-based Biotin (SesZenBio®), Iron (CZen-Iron™ from curry leaves), Zinc (GZen-Zinc™ from guava leaves), Vitamin E from sunflower seeds, Brahmi.",
    benefits:
      "Supports new hair growth, stronger roots and improved hair thickness; iron supports hair fall linked to iron deficiency; zinc helps regulate DHT levels.",
    howToUse:
      "Take 2 capsules daily after a meal. Use consistently for about 4 months – results are typically noticed in 3–4 months.",
    packs: [
      { label: "Starter Pack · 1 month · 60 capsules" },
      { label: "Progress Pack · 2 months · 120 capsules (2 × 60)" },
      { label: "Value Pack · 3 months · 180 capsules (3 × 60)" },
    ],
  },
  {
    id: "cureveda-veg-collagen",
    name: "Veg Collagen Peptides",
    brand: "Cureveda",
    category: "skin-collagen",
    subtitle: "Plant-based · Type I, II & III · Unflavoured",
    description:
      "A plant-derived collagen supplement formulated around hydrolyzed vegetable proteins (CollPlant-pur™) to support skin elasticity and hydration, hair and nail strength and joint comfort – without fish or bovine sources.",
    image: "/img/products/cureveda-veg-collagen.jpg",
    highlights: [
      "5000 mg collagen peptides per serving – Type I, II & III",
      "Plant based, with Vitamin C, Vitamin E and grape seed extract",
      "No added sugar",
      "Supports skin, hair, nails and joints",
    ],
    composition:
      "Hydrolyzed vegetable protein peptides (including carrot-derived), broccoli, grape seed extract, orange, Vitamin C and Vitamin E.",
    benefits:
      "Marketed for skin moisture, smoothness and elasticity, softening of fine lines, stronger hair and nails and joint comfort. Visible results are gradual – typically 6–12 weeks of daily use.",
    howToUse:
      "Blend 2 level spoons (8 g) in about 200 ml of water, or mix into milk, smoothies, oatmeal or yoghurt, any time of day. Not heat resistant – do not add to boiling liquids.",
    packs: [{ label: "Starter Pack · 150 g (≈ 15 days)" }],
  },
  {
    id: "cf-multi-collagen-tablets",
    name: "Multi Collagen Complex Tablets",
    brand: "Carbamide Forte",
    category: "skin-collagen",
    subtitle: "5 types of collagen (I, II, III, V, X) + Piperine · 90 tablets",
    description:
      "Collagen tablets combining hydrolyzed and marine collagen peptides across five collagen types, with piperine (black pepper extract) to aid absorption – for skin, hair, nails and joints.",
    image: "/img/products/cf-multi-collagen-tablets.jpg",
    highlights: [
      "Collagen types I, II, III, V and X",
      "Hydrolyzed and marine collagen peptides",
      "With Piperine (Piper nigrum extract) for absorption",
      "Convenient tablets · 90 per bottle",
    ],
    composition:
      "Hydrolyzed collagen peptides, marine collagen peptides (types I, II, III, V, X) and Piper nigrum extract (piperine). Per-tablet amounts are on the pack label.",
    benefits:
      "Supports skin elasticity and radiance, hair and nail strength, joint comfort and mobility, and bone density.",
    howToUse: "Take as directed on the pack label.",
    packs: [
      { label: "Pack of 1 · 90 tablets" },
      { label: "Pack of 2 · 180 tablets" },
      { label: "Pack of 3 · 270 tablets" },
    ],
  },
  {
    id: "cf-multi-collagen-powder",
    name: "Multi Collagen Powder for Skin",
    brand: "Carbamide Forte",
    category: "skin-collagen",
    subtitle: "Types I, II, III, V & X · Watermelon flavour · 200 g",
    description:
      "A hydrolyzed multi-collagen powder with marine collagen peptides, hyaluronic acid, vitamin C, biotin and aloe vera – easy-mix with no added sugar, for skin, hair, nails and joints.",
    image: "/img/products/cf-multi-collagen-powder.jpg",
    highlights: [
      "Collagen types I, II, III, V and X",
      "With Hyaluronic Acid, Vitamin C, Biotin (pack also lists Vitamin E)",
      "Aloe vera powder for digestive support",
      "Watermelon flavour · easy-mix · no added sugar",
    ],
    composition:
      "Hydrolyzed multi-collagen peptides (types I, II, III, V, X), marine collagen, hyaluronic acid, vitamin C, biotin, aloe vera powder.",
    benefits:
      "Supports skin elasticity, firmness and hydration; hair thickness and nail strength; joint comfort, mobility and bone strength.",
    howToUse:
      "Mix 1 serving (scoop) in water or a beverage daily, as directed on the pack label.",
    packs: [
      { label: "Pack of 1 · 200 g" },
      { label: "Pack of 2 · 400 g" },
      { label: "Pack of 3 · 600 g" },
    ],
  },
  {
    id: "cf-marine-collagen-powder",
    name: "Marine Collagen Powder (Type 1)",
    brand: "Carbamide Forte",
    category: "skin-collagen",
    subtitle: "Hydrolyzed fish collagen · Citrus Burst flavour · 200 g",
    description:
      "Type 1 hydrolyzed marine (fish) collagen peptides with hyaluronic acid, vitamins C and E and biotin – highly absorbable and easily digested, for radiant skin, hair and nails.",
    image: "/img/products/cf-marine-collagen-powder.jpg",
    highlights: [
      "Type 1 hydrolyzed marine collagen peptides",
      "With Hyaluronic Acid, Vitamin C, Vitamin E and Biotin",
      "Highly absorbable · easily digested",
      "Flavours on website: Citrus Burst, Watermelon, Green Apple, Mango",
    ],
    composition:
      "Hydrolyzed marine collagen peptides (Type 1), hyaluronic acid, vitamin C, vitamin E, biotin.",
    benefits:
      "Supports skin elasticity and glow, hair thickness and strength, and nail health.",
    howToUse:
      "Follow the serving size on the pack label; mix the powder into water or a drink of your choice.",
    packs: [
      { label: "Pack of 1 · 200 g" },
      { label: "Pack of 2 · 400 g" },
      { label: "Pack of 3 · 600 g" },
    ],
  },

  // =========================================================================
  // 4. MINERALS & WELLNESS (15)
  // =========================================================================
  {
    id: "wuw-magbliss-magnesium",
    name: "MagBliss Magnesium Capsules",
    brand: "What's Up Wellness",
    category: "minerals-wellness",
    subtitle: "High-absorption magnesium · 60 capsules per pack",
    description:
      "A high-absorption magnesium supplement combining Magnesium Bisglycinate and Malate with Vitamin B6, Hops Extract and Zinc – for relaxation, better sleep, reduced fatigue and muscle recovery.",
    image: "/img/products/wuw-magbliss-magnesium.jpg",
    highlights: [
      "Magnesium Bisglycinate (gentle, easy to digest) and Magnesium Malate",
      "Vitamin B6, Hops Extract and Zinc (as Zinc Gluconate)",
      "Vegan, gluten-free and non-GMO",
      "Promotes relaxation · reduces fatigue · recovers muscles",
    ],
    composition:
      "Magnesium Bisglycinate, Magnesium Malate, Vitamin B6, Hops Extract, Zinc (Zinc Gluconate).",
    benefits:
      "Supports deeper sleep and relaxation, reduces stress and fatigue, eases muscle soreness and cramps, and supports focus and mood.",
    howToUse:
      "Take 2 capsules daily with plain water, ideally in the evening after dinner. Use for at least 4–6 weeks.",
    packs: [
      { label: "Starter Pack · 60 capsules · 30 days" },
      { label: "Progress Pack · 120 capsules · 60 days" },
      { label: "Result Pack · 180 capsules · 90 days" },
    ],
  },
  {
    id: "wn-triple-magnesium",
    name: "Triple Magnesium Complex",
    brand: "Wellbeing Nutrition",
    category: "minerals-wellness",
    subtitle: "Slow · Time-release · Mint essenced · 60 capsules",
    description:
      "A time-release capsule combining three forms of magnesium – Magnesium Bisglycinate, Magnesium Threonate and Magnesium Citrate (Aquamin® marine magnesium sourced from Irish seawater) – for relaxation, sleep and healthy muscle function.",
    image: "/img/products/wn-triple-magnesium.jpg",
    highlights: [
      "3 forms of magnesium in one capsule",
      "8-hour time-release nutrition, 2-in-1 nutri-science",
      "Vegan, gluten-free, soy-free, sugar-free and non-GMO",
      "Mint flavour · shelf life 24 months",
    ],
    composition:
      "Magnesium Bisglycinate, Magnesium Threonate and Magnesium Citrate (Aquamin® Marine Magnesium from Irish seawater).",
    benefits:
      "Supports restful sleep and stress relief, cognitive clarity and focus, muscle function and recovery, and bone and joint health.",
    howToUse:
      "Take 2 capsules daily after dinner or 30 minutes before bed.",
    packs: [
      { label: "Pack of 1 · 60 capsules (30 days)" },
      { label: "Pack of 2 · 120 capsules" },
    ],
  },
  {
    id: "cf-magnesium-glycinate",
    name: "Chelated Magnesium Glycinate 2000 mg",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "Magnesium bisglycinate · 60 veg tablets",
    description:
      "Chelated magnesium glycinate (amino-acid bound) that is gentle on the stomach, with higher absorption than oxide, citrate or sulphate forms – for muscle recovery, relaxation and sleep support.",
    image: "/img/products/cf-magnesium-glycinate.jpg",
    highlights: [
      "Magnesium glycinate 2000 mg per serving",
      "440 mg elemental magnesium per serving",
      "Gentle on the stomach, no laxative effect",
      "Vegetarian · unflavoured · no artificial fillers",
    ],
    composition:
      "Magnesium glycinate (bisglycinate, amino-acid chelate) 2000 mg per serving, providing 440 mg elemental magnesium.",
    benefits:
      "Supports muscle relaxation and recovery, reduces cramps, supports sleep quality, nerve function and bone health.",
    howToUse:
      "Take 1 tablet daily after a meal, or as advised by your healthcare professional. Many users take it before bed.",
    packs: [
      { label: "Pack of 1 · 60 tablets" },
      { label: "Pack of 2 · 120 tablets" },
      { label: "Pack of 3 · 180 tablets" },
    ],
  },
  {
    id: "cf-5x-magnesium-complex",
    name: "5X Strength Magnesium Complex 2000 mg",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "5 types of magnesium · 120 tablets",
    description:
      "A multi-form magnesium combining oxide, citrate, glycinate, aspartate and gluconate in one tablet for full-body support – muscles, bones, digestion, energy and nerves.",
    image: "/img/products/cf-5x-magnesium-complex.jpg",
    highlights: [
      "5 forms of magnesium: oxide, citrate, glycinate, aspartate, gluconate",
      "2000 mg magnesium compounds per serving (2 tablets)",
      "Pharma-grade, third-party tested ingredients",
      "Vegetarian · unflavoured",
    ],
    composition:
      "Magnesium oxide, magnesium citrate, magnesium glycinate, magnesium aspartate and magnesium gluconate – 2000 mg per serving (about 350 mg elemental magnesium per 2 tablets).",
    benefits:
      "Oxide: digestion and acidity · Citrate: muscle relaxation and bones · Glycinate: sleep and stress · Aspartate: energy and fatigue · Gluconate: nerve health and balance.",
    howToUse:
      "Serving = 2 tablets. Take as directed on the pack label or by your healthcare professional.",
    packs: [
      { label: "Pack of 1 · 120 tablets" },
      { label: "Pack of 2 · 240 tablets" },
      { label: "Pack of 3 · 360 tablets" },
    ],
  },
  {
    id: "cf-calcium-magnesium-zinc",
    name: "Calcium + Magnesium + Zinc with D3 & K2",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "Calcium citrate malate · Vitamin D3 · K2 (MK7) · B12 · plant-based",
    description:
      "A plant-based bone and joint formula combining calcium with magnesium, zinc, Vitamin D3, Vitamin K2 (MK7) and Vitamin B12. Gentle on the stomach, for men and women.",
    image: "/img/products/cf-calcium-magnesium-zinc.jpg",
    highlights: [
      "Calcium citrate malate 2084 mg per serving (calcium 1200 mg)",
      "Vitamin D3 600 IU · Vitamin K2 (MK7) · Vitamin B12",
      "With Magnesium and Zinc; plant-based alfalfa and moringa",
      "Vegetarian · gentle on the stomach",
    ],
    composition:
      "Calcium citrate malate (2084 mg; ≈1200 mg calcium), Magnesium, Zinc, Vitamin D3 600 IU, Vitamin K2 (MK7), Vitamin B12, alfalfa and moringa.",
    benefits:
      "Supports bone and joint strength, muscle health and immunity; D3 and K2 support calcium absorption; B12 supports energy metabolism.",
    howToUse:
      "Take as directed on the pack label. Keep the bottle tightly closed in a cool, dry place away from sunlight.",
    packs: [
      { label: "Pack of 1 · 120 tablets" },
      { label: "Pack of 2 · 240 tablets" },
      { label: "Pack of 3 · 360 tablets" },
    ],
  },
  {
    id: "wuw-gut-health-gummies",
    name: "Gut Health Gummies",
    brand: "What's Up Wellness",
    category: "minerals-wellness",
    subtitle: "Prebiotics & Probiotics · Alphonso mango flavour · No added sugar",
    description:
      "Probiotic and prebiotic gummies for men and women, formulated to support digestion and relieve constipation, bloating, gas and acidity. Vegetarian, gelatin-free and gluten-free.",
    image: "/img/products/wuw-gut-health-gummies.jpg",
    highlights: [
      "Probiotic: B. coagulans Unique IS-2 (patented strain)",
      "Prebiotic fibre FOS, plus Aloe Vera and Amla",
      "Vegetarian, non-GMO, gluten-free, gelatin-free; no artificial colours or added sugar",
      "Gummy format in Alphonso mango flavour",
    ],
    composition:
      "B. coagulans Unique IS-2 (probiotic), FOS (fructooligosaccharides, prebiotic), Aloe Vera, Amla; Lactulose.",
    benefits:
      "Supports digestion and smoother bowel movements, and helps with gas, bloating and acidity. Acidity may ease in about 2 weeks and regularity by about 8 weeks.",
    howToUse: "Take 1 gummy daily, preferably after a meal.",
    packs: [
      { label: "30 Days · Starter Pack" },
      { label: "60 Days · Progress Pack" },
      { label: "90 Days · Result Pack (with free gift)" },
    ],
  },
  {
    id: "wuw-eye-health-gummies",
    name: "Eye Health Gummies",
    brand: "What's Up Wellness",
    category: "minerals-wellness",
    subtitle: "Zeaxanthin & Lutein gummies · Mixed fruit flavour · 30 gummies",
    description:
      "Flower-shaped, individually wrapped gummies with Lutein, Zeaxanthin, Vitamins A & E and Ginkgo Biloba – made for people with screen-heavy lifestyles to protect vision and reduce eye strain.",
    image: "/img/products/wuw-eye-health-gummies.jpg",
    highlights: [
      "Lutein, Zeaxanthin, Vitamin A, Vitamin E and Ginkgo Biloba extract",
      "Helps filter blue light and reduce eye strain",
      "Vegan, gluten-free, gelatin-free and non-GMO",
      "Mixed fruit flavour; no artificial colours or preservatives",
    ],
    composition:
      "Lutein, Zeaxanthin, Vitamin A, Vitamin E, Ginkgo Biloba extract.",
    benefits:
      "Helps reduce dry eyes, filter blue light and protect against sun damage; long term supports retina and macula health and night vision.",
    howToUse: "Chew 1 gummy daily. Do not exceed one gummy a day.",
    packs: [
      { label: "30 Days · Starter Pack" },
      { label: "60 Days · Most Popular" },
      { label: "90 Days · Recommended" },
    ],
  },
  {
    id: "oziva-multivitamin-women-35",
    name: "Plant Based Multivitamin for Women 35+",
    brand: "OZiva",
    category: "minerals-wellness",
    subtitle: "50 vegetarian tablets · 50 days",
    description:
      "A plant-based multivitamin designed for women over 35 that combines vitamins, minerals and herbal extracts, with no synthetic vitamins or minerals, for hormonal health, energy, skin, hair and bones.",
    image: "/img/products/oziva-multivitamin-women-35.jpg",
    highlights: [
      "Hormonal health: Chasteberry and Shatavari",
      "Skin & hair: 33% Vitamin E from sunflower seed oil, Vitamins C and B3, iron from curry leaf",
      "Bone: vegan Vitamin D3 from lichen",
      "Folate (B9) from lemon rind extract",
    ],
    composition:
      "Chasteberry, Shatavari, Vitamin E (from sunflower seed oil), Vitamin C, Vitamin B3, vegan Vitamin D3 (from lichen), Iron (from curry leaf extract), Folate (from lemon rind extract).",
    benefits:
      "Supports hormonal balance and wellness, reduces fatigue and supports energy, supports skin and hair, and helps calcium absorption and bone strength.",
    howToUse:
      "Take 1 tablet daily after a meal for at least 45–90 days, or as advised by your healthcare professional. Keep a 4–5 hour gap if taking another multivitamin.",
    packs: [
      { label: "Pack of 1 · 50 tablets · 50 days" },
      { label: "Pack of 2 · 100 tablets · 100 days" },
    ],
  },
  {
    id: "oziva-multivitamin-men-35",
    name: "Plant Based Multivitamin for Men 35+",
    brand: "OZiva",
    category: "minerals-wellness",
    subtitle: "50 vegetarian tablets · 50 days",
    description:
      "A plant-based multivitamin designed for men over 35 that combines vitamins, minerals and herbal extracts for heart health, muscle health, stamina and performance.",
    image: "/img/products/oziva-multivitamin-men-35.jpg",
    highlights: [
      "Heart health: Guduchi stem extract",
      "Muscle health: vegan Vitamin D3 from lichen",
      "Stamina & performance: Ginseng root extract",
      "Plant-based formulation with 23 vitamins & minerals and herbs such as Ashwagandha",
    ],
    composition:
      "Guduchi stem extract, Ginseng root extract, vegan Vitamin D3 (from lichen), with a blend of vitamins, minerals and herbal extracts.",
    benefits:
      "Helps boost stamina and performance, and supports heart health, muscle health and everyday energy.",
    howToUse:
      "Take 1 tablet daily after a meal, or as advised by your healthcare professional.",
    packs: [
      { label: "Pack of 1 · 50 tablets · 50 days" },
      { label: "Pack of 2 · 100 tablets · 100 days" },
    ],
  },
  {
    id: "cf-multivitamin-men",
    name: "Multivitamin with Probiotics for Men",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "67 ingredients · 13 blends · 60 veg tablets",
    description:
      "A daily multivitamin for men with 67 ingredients in 13 blends – vitamins, minerals, probiotics, prebiotics, a super-antioxidant blend and a fruit and vegetable blend – for energy, strength and daily nutrition.",
    image: "/img/products/cf-multivitamin-men.jpg",
    highlights: [
      "67 ingredients in 13 vitamin and mineral blends",
      "With probiotics, prebiotics and antioxidants",
      "Fruit and vegetable blend · high absorption",
      "Vegetarian · non-GMO · 1 tablet daily",
    ],
    composition:
      "Multivitamins (incl. B-complex), minerals, probiotics and prebiotics, super-antioxidant blend, fruit and vegetable blend (67 ingredients).",
    benefits:
      "Supports energy, immunity, strength, muscle function and recovery, bone health, brain and eye health, gut health and digestion.",
    howToUse:
      "Take 1 tablet daily, preferably with a meal for better absorption. Store in a cool, dry place with the lid tightly closed.",
    packs: [
      { label: "Pack of 1 · 60 tablets" },
      { label: "Pack of 2 · 120 tablets" },
      { label: "Pack of 3 · 180 tablets" },
    ],
  },
  {
    id: "cf-multivitamin-women",
    name: "Multivitamin with Probiotics for Women",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "43 ingredients · 8 vital blends · 60 veg tablets",
    description:
      "A daily multivitamin for women with 43 ingredients in 8 vital blends, including zinc, prebiotics and a 4-strain probiotic blend (250 million CFU), for daily energy, immunity and balance.",
    image: "/img/products/cf-multivitamin-women.jpg",
    highlights: [
      "43 ingredients in 8 vital blends",
      "100% RDA of essential vitamins and minerals",
      "Probiotic blend: 4 strains, 250 million CFU, plus prebiotics",
      "Vegetarian · no parabens or GMOs",
    ],
    composition:
      "Vitamins, minerals incl. zinc, probiotic blend (4 strains, 250 million CFU) and prebiotics (43 ingredients in 8 blends).",
    benefits:
      "Supports daily energy, immunity and overall balance; also supports skin, hair and digestion.",
    howToUse:
      "Take at any time of day, preferably with a meal for better absorption. Designed for daily, long-term use.",
    packs: [
      { label: "Pack of 1 · 60 tablets" },
      { label: "Pack of 2 · 120 tablets" },
      { label: "Pack of 3 · 180 tablets" },
    ],
  },
  {
    id: "cf-probiotics-50b",
    name: "Probiotics + Prebiotics 50 Billion CFU",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "Up to 20 strains · 150 mg prebiotics (FOS) · 60 veg capsules",
    description:
      "A high-potency probiotic with 50 billion CFU and 150 mg prebiotic fibre (FOS) in protected vegetarian capsules designed to survive stomach acid – for digestion, gut health and immunity.",
    image: "/img/products/cf-probiotics-50b.jpg",
    highlights: [
      "50 billion CFU per serving",
      "20 probiotic strains · 150 mg prebiotics",
      "Protective coating helps survive stomach acid",
      "Shelf-stable, no refrigeration needed · vegetarian",
    ],
    composition:
      "Probiotic blend 50 billion CFU (20 strains), prebiotic FOS 150 mg.",
    benefits:
      "Supports digestion, gut health and immunity; may help with bloating and occasional digestive discomfort.",
    howToUse:
      "Take as directed on the pack label or by your healthcare professional.",
    packs: [
      { label: "Pack of 1 · 60 capsules" },
      { label: "Pack of 2 · 120 capsules" },
      { label: "Pack of 3 · 180 capsules" },
    ],
  },
  {
    id: "cf-probiotics-30b",
    name: "Probiotics 30 Billion CFU with Prebiotics",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "16 strains · Zinc & Vitamin C · 100 veg capsules",
    description:
      "A 30 billion CFU, 16-strain probiotic with prebiotics, zinc and vitamin C in delayed-release vegetarian capsules for digestion, gut health and immunity.",
    image: "/img/products/cf-probiotics-30b.jpg",
    highlights: [
      "30 billion CFU · 16 probiotic strains",
      "With prebiotics (100 mg), Zinc and Vitamin C",
      "Delayed-release, shelf-stable capsules",
      "Vegetarian, gluten-free",
    ],
    composition:
      "Probiotic blend 30 billion CFU (16 strains incl. Lactobacillus reuteri, Bifidobacterium and Lactobacillus species, Saccharomyces boulardii, Akkermansia muciniphila), prebiotics, Zinc and Vitamin C.",
    benefits:
      "Supports digestion, gut health and immunity; may help with gas, bloating and acidity.",
    howToUse:
      "Take 1 capsule daily after breakfast or lunch, or as directed on the pack label.",
    packs: [
      { label: "Pack of 1 · 100 capsules" },
      { label: "Pack of 2 · 200 capsules" },
      { label: "Pack of 3 · 300 capsules" },
    ],
  },
  {
    id: "cf-ashwagandha-ksm66",
    name: "Ashwagandha KSM-66 600 mg",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "Full-spectrum root extract · 60 veg tablets",
    description:
      "KSM-66 is a full-spectrum ashwagandha root extract, alcohol-free and made without synthetic solvents – for stress management, energy, stamina and muscle recovery.",
    image: "/img/products/cf-ashwagandha-ksm66.jpg",
    highlights: [
      "KSM-66® full-spectrum Ashwagandha root extract, 600 mg",
      "Alcohol-free · no synthetic solvents",
      "Supports stress, energy and muscle recovery",
      "Vegetarian · unflavoured",
    ],
    composition:
      "Ashwagandha (Withania somnifera) root extract KSM-66® – 600 mg.",
    benefits:
      "May help with stress and anxiety (cortisol balance), energy, stamina and endurance, strength and muscle recovery, focus and clarity, and hormonal balance.",
    howToUse:
      "Take as directed on the pack label or by your healthcare professional.",
    packs: [
      { label: "Pack of 1 · 60 tablets" },
      { label: "Pack of 2 · 120 tablets" },
      { label: "Pack of 3 · 180 tablets" },
    ],
  },
  {
    id: "cf-organic-spirulina",
    name: "100% Organic Spirulina 2000 mg",
    brand: "Carbamide Forte",
    category: "minerals-wellness",
    subtitle: "Certified organic · 62% protein · 180 veg tablets",
    description:
      "Certified 100% organic spirulina tablets – a naturally rich plant source of protein, B-vitamins, iron and antioxidants such as phycocyanin, for energy, immunity and detox support.",
    image: "/img/products/cf-organic-spirulina.jpg",
    highlights: [
      "2000 mg organic spirulina per serving",
      "Pack states 62% protein",
      "Rich in plant protein, B-vitamins, iron and phycocyanin",
      "Chlorophyll for detox and skin support",
    ],
    composition:
      "100% certified organic Spirulina, 2000 mg per serving. Naturally contains plant protein, B-vitamins, iron and phycocyanin.",
    benefits:
      "Supports energy, immunity and detox; antioxidants support overall health, and amino acids support digestion.",
    howToUse:
      "Take as directed on the pack label or by your healthcare professional.",
    packs: [
      { label: "Pack of 1 · 180 tablets" },
      { label: "Pack of 2 · 360 tablets" },
      { label: "Pack of 3 · 540 tablets" },
    ],
  },
  {
    id: "centrum-women",
    name: "Centrum Women Multivitamin",
    brand: "Centrum",
    category: "minerals-wellness",
    subtitle: "23 vitamins & minerals · Plant-based hyaluronate · 18+ years · 50 tablets",
    description:
      "A mindfully crafted daily multivitamin for women 18+, with 23 essential vitamins and minerals (24 ingredients) including iron, calcium, vitamin D, B-vitamins and plant-based hyaluronate – to support energy, immunity, radiance and strong bones.",
    image: "/img/products/centrum-women.jpg",
    highlights: [
      "23 essential vitamins and minerals; 24 ingredients",
      "Plant-based hyaluronate for skin elasticity",
      "Iron, calcium, vitamins D, K, C, A, E and B-complex",
      "Supports overall health, radiance, bones and immunity",
    ],
    composition:
      "Vitamins A, C, D2, E, K, B1, B2, B3, B5, B6, B12, folate; minerals incl. calcium and iron; plant-based hyaluronate.",
    benefits:
      "Supports energy metabolism (B-vitamins), skin elasticity (hyaluronate), immune health (vitamin C), bone health (vitamins D and K, calcium) and haemoglobin production (iron).",
    howToUse:
      "Take 1 tablet daily with water, with breakfast, preferably at the same time each day.",
    packs: [
      { label: "30 tablets" },
      { label: "50 tablets" },
      { label: "Pack of 2 · 50 + 50 tablets" },
      { label: "120 tablets" },
    ],
  },
  {
    id: "centrum-men",
    name: "Centrum Men Multivitamin",
    brand: "Centrum",
    category: "minerals-wellness",
    subtitle: "23 essential nutrients · 18+ years · 50 tablets",
    description:
      "A daily multivitamin to support the active lifestyle of men 18+, with 23 essential nutrients to help support overall health, strong muscles, heart health and immunity.",
    image: "/img/products/centrum-men.jpg",
    highlights: [
      "23 essential nutrients",
      "Supports overall health and strong muscles",
      "Supports heart health and immunity",
      "Made for men 18+ · one tablet a day",
    ],
    composition:
      "23 essential vitamins and minerals. Full ingredient list and per-tablet amounts are on the pack label.",
    benefits:
      "Supports overall health and energy, muscle function, heart health and immunity for men with an active lifestyle.",
    howToUse:
      "Take 1 tablet daily with or after food, with water. Do not crush or split the tablets.",
    packs: [
      { label: "30 tablets" },
      { label: "50 tablets" },
      { label: "Pack of 2 · 50 + 50 tablets" },
    ],
  },
  {
    id: "centrum-adults-50",
    name: "Centrum Adults 50+ Multivitamin",
    brand: "Centrum",
    category: "minerals-wellness",
    subtitle: "23 essential nutrients + Boswellia serrata · 50 years and above · 50 tablets",
    description:
      "A daily multivitamin formulated for adults aged 50 and above – 23 essential nutrients plus Boswellia serrata extract to support overall health, strong joints, heart health and immunity.",
    image: "/img/products/centrum-adults-50.jpg",
    highlights: [
      "13 vitamins, 10 minerals and Boswellia serrata",
      "Joint and mobility support (Boswellia)",
      "Supports heart health and immunity (C, D, B12, zinc)",
      "No added lactose · no latex",
    ],
    composition:
      "Vitamins A, C, D, E, K, biotin, folate, B1, B2, B3, B5, B6, B12; minerals calcium, iron, zinc, iodine, magnesium, manganese, copper, selenium, chromium, molybdenum; Boswellia serrata extract.",
    benefits:
      "Supports overall health, joint mobility, cardiovascular health and immune function in adults 50+.",
    howToUse:
      "Take 1 tablet daily with or after food, with water, on a continuous daily basis. Do not crush or split the tablets.",
    packs: [
      { label: "30 tablets" },
      { label: "50 tablets" },
      { label: "Pack of 2 · 50 + 50 tablets" },
    ],
  },
  {
    id: "centrum-ostocalcium",
    name: "Centrum OstoCalcium Total Chewable",
    brand: "Centrum",
    category: "minerals-wellness",
    subtitle: "With Vitamin D & Calcium · Mixed Fruit flavour · 60 chewable tablets",
    description:
      "Tasty daily chewable tablets providing the RDA of calcium and vitamin D – to support strong bones and teeth, muscles, joints and immunity. Mixed fruit flavour; suitable from 5+ years.",
    image: "/img/products/centrum-ostocalcium.jpg",
    highlights: [
      "Calcium and Vitamin D (D2) in a chewable tablet",
      "Supports strong bones, teeth and muscle strength",
      "Vitamin D aids calcium absorption and immunity",
      "Mixed fruit flavour · clinically studied ingredients",
    ],
    composition:
      "Calcium and Vitamin D (D2), chewable tablet, mixed fruit flavour.",
    benefits:
      "Supports bone and teeth strength, joint health and mobility, muscle strength and immunity.",
    howToUse: "Chew the tablet(s) as directed on the pack label.",
    packs: [
      { label: "30 chewable tablets" },
      { label: "60 chewable tablets" },
      { label: "Pack of 2 · 60 + 60 tablets" },
    ],
  },
  {
    id: "centrum-kids-recharge",
    name: "Centrum Kids Recharge – Fizzy Drink Mix",
    brand: "Centrum",
    category: "minerals-wellness",
    subtitle: "13 vitamins & minerals · Hydration, Energy, Immunity · Orange flavour",
    description:
      "A tasty orange fizzy drink mix for kids with 13 vitamins and minerals to support hydration, energy and immunity – 100% RDA of zinc (ICMR 2020 for kids 5–18 years).",
    image: "/img/products/centrum-kids-recharge.jpg",
    highlights: [
      "13 vitamins and minerals",
      "Supports hydration, energy and immunity",
      "100% RDA of zinc",
      "Tasty orange flavour · just add water",
    ],
    composition:
      "Magnesium, zinc, vitamin C, vitamin B12, manganese, folic acid (B9), biotin (B7), B5, B3, B2, B1, B6, selenium and sodium (electrolyte).",
    benefits:
      "B12 and magnesium help release energy; vitamin C and zinc support everyday immunity; electrolytes and minerals help restore the body’s water balance.",
    howToUse:
      "Tear open the sachet, mix it in a glass of water, and enjoy.",
    packs: [
      { label: "6 sachets" },
      { label: "36 sachets" },
    ],
  },
  {
    id: "centrum-joint-mobility",
    name: "Centrum Joint & Mobility",
    brand: "Centrum",
    category: "minerals-wellness",
    subtitle: "UC-II® · Calcium · Vitamin D3 & K2 · Minerals · 18+ years",
    description:
      "Joint support capsules with UC-II® undenatured collagen, calcium, vitamins D3 and K2 and minerals – to help you move freely and embrace life with confidence.",
    image: "/img/products/centrum-joint-mobility.jpg",
    highlights: [
      "UC-II® (undenatured type II collagen) – clinically proven",
      "Calcium, Vitamin D3 and Vitamin K2",
      "With minerals for bone and joint support",
      "For adults 18+",
    ],
    composition:
      "UC-II® undenatured type II collagen, calcium, vitamin D3, vitamin K2 and minerals.",
    benefits:
      "Supports joint comfort, flexibility and mobility, and bone health.",
    howToUse: "Take as directed on the pack label.",
    packs: [
      { label: "10 capsules" },
      { label: "30 capsules" },
    ],
  },
  {
    id: "centrum-kids-gummies",
    name: "Centrum Kids Multivitamin Gummies",
    brand: "Centrum",
    category: "minerals-wellness",
    subtitle: "Vitamins, minerals & probiotic · 3–15 years · 30 gummies",
    description:
      "Orange-flavoured multivitamin gummies for kids 3–15 years with vitamins, minerals and an added probiotic – to support holistic growth, healthy digestion, eye health and immunity.",
    image: "/img/products/centrum-kids-gummies.jpg",
    highlights: [
      "Vitamins and minerals with added probiotic",
      "Supports holistic growth and healthy immunity",
      "Supports digestion and eye health",
      "Chewy gummy kids enjoy · 3–15 years",
    ],
    composition:
      "Multivitamins and minerals with added probiotic (per pack label).",
    benefits:
      "Supports holistic growth, healthy digestion, eye health and healthy immunity in children.",
    howToUse: "Take as directed on the pack label.",
    packs: [
      { label: "30 gummies" },
      { label: "50 gummies" },
      { label: "Pack of 2 · 50 + 50 gummies" },
    ],
  },

  // =========================================================================
  // 5. PROTEIN RICH SNACKS (9)
  // =========================================================================
  {
    id: "mp-daily-choco-almond",
    name: "Max Protein Daily Choco Almond Bar",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "10 g protein · 5 g fibre · Zero added sugar · 50 g bar",
    description:
      "A chocolate protein bar with crunchy almond pieces – a balanced everyday snack with 10 g protein, 5 g dietary fibre and 21 vitamins and minerals per bar, for about 2 hours of sustained energy.",
    image: "/img/products/mp-daily-choco-almond.jpg",
    highlights: [
      "10 g protein and 5 g dietary fibre per bar",
      "21 vitamins and minerals",
      "Zero added sugar · about 179 kcal per 50 g bar",
      "Chocolate with crunchy almonds · 100% vegetarian",
    ],
    composition:
      "Protein blend, dietary fibre, almonds, chocolate coating, fortified with 21 vitamins and minerals. Net weight 50 g.",
    benefits:
      "Supports everyday energy as a mid-morning, evening, pre- or post-workout snack; the fibre and protein help you feel fuller for longer.",
    howToUse:
      "Eat 1 bar as a mid-morning, evening or post-workout snack, any time of day.",
    packs: [
      { label: "Single bar · 50 g" },
      { label: "Pack of 6 · 300 g" },
      { label: "Pack of 24 · 1.2 kg" },
    ],
  },
  {
    id: "mp-daily-choco-classic",
    name: "Max Protein Daily Choco Classic Bar",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "10 g protein · Fibre · Omega-3 · 50 g bar",
    description:
      "A classic chocolate protein bar with almonds and cashews – 10 g protein, dietary fibre and 21 vitamins and minerals per bar, with omega-3 and about 2 hours of energy.",
    image: "/img/products/mp-daily-choco-classic.jpg",
    highlights: [
      "10 g protein per bar",
      "Dietary fibre (4–5 g) · Omega-3",
      "21 vitamins and minerals",
      "2 hours of energy · 100% vegetarian",
    ],
    composition:
      "Protein blend, dietary fibre, almonds, cashews, chocolate coating, omega-3, fortified with 21 vitamins and minerals.",
    benefits:
      "A tasty, convenient snack to bridge meals; supports everyday protein and fibre intake and sustained energy.",
    howToUse:
      "Eat 1 bar as a snack at any time of day – mid-morning, evening, or before or after a workout.",
    packs: [
      { label: "Single bar · 50 g" },
      { label: "Pack of 6 · 300 g" },
      { label: "Pack of 24 · 1.2 kg" },
    ],
  },
  {
    id: "mp-daily-choco-berry",
    name: "Max Protein Daily Choco Berry Bar",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "10 g protein · 5 g fibre · Zero added sugar · 50 g bar",
    description:
      "A bar that combines the taste of berries and chocolate – 10 g protein, 5 g dietary fibre and 21 vitamins and minerals per 50 g bar, with zero added sugar and about 2 hours of energy.",
    image: "/img/products/mp-daily-choco-berry.jpg",
    highlights: [
      "10 g protein and 5 g dietary fibre per bar",
      "21 vitamins and minerals",
      "Zero added sugar · 2 hours of energy",
      "Strawberry and cranberry taste with chocolate coating",
    ],
    composition:
      "Protein blend, dietary fibre, berry pieces (strawberry, cranberry), oats, chocolate coating, fortified with 21 vitamins and minerals.",
    benefits:
      "Supports everyday protein and fibre intake as an on-the-go snack for mid-morning, evening, pre- or post-workout.",
    howToUse:
      "Eat 1 bar any time of day as a snack – mid-morning, evening, pre-workout or post-workout.",
    packs: [
      { label: "Single bar · 50 g" },
      { label: "Pack of 6 · 300 g" },
      { label: "Pack of 24 · 1.2 kg" },
    ],
  },
  {
    id: "mp-active-choco-fudge",
    name: "Max Protein Active Choco Fudge Bar",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "20 g protein · 5 g fibre · Omega-3 · 21 vitamins & minerals · 75 g bar",
    description:
      "A fudgy chocolate protein bar with almonds and cashews, made for active lifestyles – 20 g protein, 5 g fibre, omega-3, electrolytes and L-Glutamine, to keep hunger in check and energy up for about 4 hours.",
    image: "/img/products/mp-active-choco-fudge.jpg",
    highlights: [
      "20 g protein and 5 g dietary fibre per bar",
      "21 vitamins and minerals · Omega-3 · electrolytes · L-Glutamine",
      "Prebiotic · about 4 hours of energy",
      "Almonds and cashews · 100% vegetarian · no preservatives",
    ],
    composition:
      "Protein blend, almonds, cashews, chocolate base, dietary fibre, omega-3, L-Glutamine, electrolytes, fortified with 21 vitamins and minerals. Net weight 75 g.",
    benefits:
      "Supports muscle recovery and sustained energy for a workout or a busy day; helps keep hunger in check for about 3–4 hours.",
    howToUse:
      "Eat 1 bar as an on-the-go snack, before or after exercise or between meals.",
    packs: [
      { label: "Single bar · 75 g" },
      { label: "Pack of 6 · 450 g" },
      { label: "Pack of 12 · 900 g" },
    ],
  },
  {
    id: "mp-active-peanut-butter",
    name: "Max Protein Active Peanut Butter Bar",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "20 g protein · 5 g fibre · Zero added sugar · 70 g bar",
    description:
      "A peanut butter bar with plum, cinnamon and dark chocolate, built on a whey, soy and casein protein blend – 20 g protein, 5 g fibre and 21 vitamins and minerals for about 4 hours of sustained energy.",
    image: "/img/products/mp-active-peanut-butter.jpg",
    highlights: [
      "20 g protein and 5 g dietary fibre per bar",
      "Whey, soy and casein protein blend",
      "21 vitamins and minerals · zero added sugar",
      "About 4 hours of sustained energy",
    ],
    composition:
      "Peanut butter, plum, cinnamon, dark chocolate; protein blend of whey, soy and casein; fortified with 21 vitamins and minerals. Net weight 70 g.",
    benefits:
      "Supports muscle recovery and long-lasting energy; a filling snack that also fits weight-management plans.",
    howToUse:
      "Eat 1 bar as a snack, before or after a workout or between meals.",
    packs: [
      { label: "Single bar · 70 g" },
      { label: "Pack of 6 · 420 g" },
      { label: "Pack of 12 · 840 g" },
    ],
  },
  {
    id: "mp-cookie-choco-chips",
    name: "Max Protein 7 Grain Breakfast Cookie – Choco Chips",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "10 g protein · 4 g fibre · Calcium · No maida · 55 g",
    description:
      "A soft and chewy breakfast cookie made with a blend of 7 grains and chocolate chips – 10 g protein, 4 g fibre and calcium, made without maida and without added preservatives.",
    image: "/img/products/mp-cookie-choco-chips.jpg",
    highlights: [
      "10 g protein and 4 g fibre per cookie",
      "Source of calcium",
      "Blend of 7 grains · no maida",
      "GMO-free · no added preservatives · soft and chewy",
    ],
    composition:
      "Seven-grain blend (oats, ragi, quinoa, corn, wheat, Bengal gram, amaranth), chocolate chips, protein and dietary fibre, calcium. Net weight 55 g.",
    benefits:
      "A convenient snack or breakfast option; suitable as part of a meal or between meals, or before a workout.",
    howToUse:
      "Eat 1–2 cookies per day as part of a balanced diet – as a breakfast, between-meal snack or pre-workout.",
    packs: [
      { label: "Pack of 1 · 55 g" },
      { label: "Pack of 6 · 330 g" },
      { label: "Pack of 12 · 660 g" },
    ],
  },
  {
    id: "mp-cookie-choco-almond",
    name: "Max Protein 7 Grain Breakfast Cookie – Choco Almond",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "12 g protein · 8 g fibre · Zero added sugar · 60 g",
    description:
      "A soft and chewy zero-added-sugar cookie with almonds and a seven-grain blend – 12 g protein, 8 g fibre and 300 mg calcium, made without maida, for weight management, cravings and quick breakfasts.",
    image: "/img/products/mp-cookie-choco-almond.jpg",
    highlights: [
      "12 g protein and 8 g fibre",
      "300 mg calcium · zero added sugar",
      "7 grains: oats, ragi, quinoa, corn, wheat, Bengal gram, amaranth",
      "No maida · no preservatives · GMO-free",
    ],
    composition:
      "Seven-grain blend (oats, ragi, quinoa, corn, wheat, Bengal gram, amaranth), almonds, cocoa, protein and dietary fibre, calcium. No added sugar. Net weight 60 g.",
    benefits:
      "Helps keep you full and curb cravings; suited to midnight cravings, pre- or post-workout and quick breakfasts.",
    howToUse:
      "Eat 1 cookie as a breakfast or snack, any time you need a filling, low-sugar bite.",
    packs: [
      { label: "Pack of 1 · 60 g" },
      { label: "Pack of 6 · 360 g" },
      { label: "Pack of 12 · 720 g" },
    ],
  },
  {
    id: "mp-peanut-butter-creamy",
    name: "Max Protein Peanut Butter – Classic Creamy",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "Roasted peanuts · Smooth spread · 340 g / 1 kg",
    description:
      "A smooth and creamy peanut butter made with roasted peanuts, gluten-free and made without added preservatives, artificial flavours or added colours. Use as a spread or in recipes.",
    image: "/img/products/mp-peanut-butter-creamy.jpg",
    highlights: [
      "Made with roasted peanuts",
      "Gluten-free",
      "No added preservatives, artificial flavours or colours",
      "Spread on bread or use in shakes, smoothies and recipes",
    ],
    composition:
      "Roasted peanuts as the primary ingredient.",
    benefits:
      "A tasty, protein-containing spread for toast, rotis, oats, smoothies and snacks; suited to everyday home use.",
    howToUse:
      "Use as a spread or add to recipes, shakes and smoothies as per preference.",
    packs: [
      { label: "Jar · 340 g" },
      { label: "Jar · 1 kg" },
    ],
  },
  {
    id: "mp-peanut-butter-crunchy",
    name: "Max Protein Peanut Butter – Classic Crunchy",
    brand: "RiteBite Max Protein",
    category: "protein-snacks",
    subtitle: "Roasted peanuts with peanut bits · 340 g / 1 kg",
    description:
      "A classic crunchy peanut butter with peanut pieces for texture, made with roasted peanuts – gluten-free and without added preservatives, artificial flavours or added colours.",
    image: "/img/products/mp-peanut-butter-crunchy.jpg",
    highlights: [
      "Made with roasted peanuts · crunchy texture",
      "Gluten-free",
      "No added preservatives, artificial flavours or colours",
      "Spread on bread or use in shakes and recipes",
    ],
    composition:
      "Roasted peanuts and peanut pieces as the primary ingredient.",
    benefits:
      "A crunchy spread for toast, rotis and snacks; a tasty way to add peanut flavour and protein to everyday meals.",
    howToUse:
      "Use as a spread or add to recipes, shakes and smoothies as per preference.",
    packs: [
      { label: "Jar · 340 g" },
      { label: "Jar · 1 kg" },
    ],
  },
];
