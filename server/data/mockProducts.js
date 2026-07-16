const mockProducts = [
  {
    id: "SKU-001",
    slug: "golden-glow-vitamin-c-serum",
    name: "Golden Glow Vitamin C Serum",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "serums",
    price: 2499,
    compareAtPrice: 3200,
    currency: "INR",
    rating: 4.8,
    reviewCount: 847,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=800&q=80",
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A potent 20% Vitamin C serum with 24K Gold and Saffron extract for visible brightening in 7 days.",
    longDescription: "Introducing the pinnacle of brightening science — our Golden Glow Vitamin C Serum marries the time-tested radiance of Saffron, revered in Indian beauty rituals for centuries, with cutting-edge 20% L-Ascorbic Acid. The result is a luminous elixir that visibly diminishes dark spots, evens skin tone, and delivers a lit-from-within glow.\n\nEnriched with 24K Gold nano-particles that amplify absorption and impart an unmistakable luminosity, alongside triple-weight Hyaluronic Acid that plumps and hydrates for a full 72 hours. Niacinamide at 5% works synergistically to minimize pores and strengthen the skin barrier while Vitamin E provides antioxidant protection against environmental aggressors.\n\nFormulated without parabens, sulfates, or artificial fragrance, this serum is dermatologist-tested and suitable for all skin types. A true daily ritual for anyone who demands the most extraordinary from their skincare.",
    keyBenefits: [
      "Visibly brightens dark spots and hyperpigmentation in 7 days",
      "Boosts natural collagen production for firmer, plumper skin",
      "24K Gold nano-particles amplify radiance and active absorption",
      "Saffron extract delivers traditional Indian brightening wisdom"
    ],
    ingredients: {
      hero: [
        { name: "Vitamin C (L-Ascorbic Acid 20%)", benefit: "Powerful antioxidant brightener that fades dark spots" },
        { name: "24K Gold Nano-Particles", benefit: "Amplifies radiance and enhances active absorption" },
        { name: "Saffron Extract (Crocus Sativus)", benefit: "Traditional Indian brightening remedy for even skin tone" },
        { name: "Hyaluronic Acid (Triple Weight)", benefit: "Intense 72-hour hydration at multiple skin depths" }
      ],
      full: "Aqua, L-Ascorbic Acid (20%), Glycerin, Aurum (24K Gold), Crocus Sativus (Saffron) Extract, Sodium Hyaluronate, Niacinamide (5%), Propanediol, Panthenol, Tocopherol (Vitamin E), Ferulic Acid, Zinc PCA, Allantoin, Xanthan Gum, Citric Acid, Sodium Benzoate, Potassium Sorbate."
    },
    howToUse: "Apply 2–3 drops to cleansed, dry face and neck every morning. Gently pat into skin — never rub. Allow 60 seconds to fully absorb before layering moisturizer. Always follow with SPF 30+ during the day. For best results, use consistently for 4–8 weeks.",
    shades: null,
    sizes: [
      { label: "30ml", ml: 30, price: 2499 },
      { label: "50ml", ml: 50, price: 3799 }
    ],
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening", "pigmentation", "anti-aging"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 120,
    tags: ["vitamin-c", "brightening", "serum", "gold", "saffron"]
  },
  {
    id: "SKU-002",
    slug: "retinol-renewal-night-serum",
    name: "Retinol Renewal Night Serum",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "serums",
    price: 2999,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 562,
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80"
    ],
    badge: "Award Winner",
    shortDescription: "0.5% encapsulated retinol with Blue Lotus and Bakuchiol for overnight cell renewal without irritation.",
    longDescription: "While you sleep, your skin is primed for regeneration — and our Retinol Renewal Night Serum works in perfect harmony with this natural process. Featuring 0.5% encapsulated retinol that releases gradually throughout the night, this formula dramatically reduces fine lines, evens texture, and accelerates cell turnover without the notorious irritation associated with traditional retinol.\n\nWe've paired pharmaceutical-grade retinol with Bakuchiol — the plant-based retinol alternative beloved in Ayurvedic tradition — which amplifies results while soothing sensitive skin. Blue Lotus Extract, sourced from sacred Indian ponds, provides anti-inflammatory benefits and a deeply calming sensory experience.\n\nThis award-winning formula was recognized by Vogue Beauty Awards for its groundbreaking approach to retinol tolerance. Wake up to visibly smoother, firmer, more refined skin from the very first week of use.",
    keyBenefits: [
      "Encapsulated 0.5% retinol for gradual, irritation-free release",
      "Reduces fine lines and wrinkles by up to 42% in 8 weeks",
      "Bakuchiol doubles the anti-aging effect naturally",
      "Blue Lotus soothes and calms while actives work overnight"
    ],
    ingredients: {
      hero: [
        { name: "Encapsulated Retinol (0.5%)", benefit: "Gradual cell renewal without irritation or sensitivity" },
        { name: "Bakuchiol (Psoralea Corylifolia)", benefit: "Plant-based retinol booster from Ayurvedic tradition" },
        { name: "Blue Lotus Extract (Nymphaea Caerulea)", benefit: "Anti-inflammatory, deeply calming overnight recovery" },
        { name: "Peptide Complex (5 peptides)", benefit: "Firms skin and stimulates natural collagen synthesis" }
      ],
      full: "Aqua, Retinol (Encapsulated, 0.5%), Bakuchiol, Nymphaea Caerulea (Blue Lotus) Extract, Palmitoyl Pentapeptide-4, Palmitoyl Tripeptide-1, Acetyl Hexapeptide-3, Squalane, Glycerin, Ceramide NP, Bisabolol, Niacinamide (3%), Xanthan Gum, Sodium Hyaluronate, BHT, Phenoxyethanol."
    },
    howToUse: "Use every night or every other night if new to retinol. Apply 3–4 drops to cleansed face, avoiding the eye area. Gently press into skin. Follow with a rich moisturizer to seal in actives. Do not use with AHA/BHA on the same night. Always wear SPF the following morning.",
    shades: null,
    sizes: [{ label: "30ml", ml: 30, price: 2999 }],
    skinType: ["dry", "combination", "all"],
    concerns: ["anti-aging", "brightening", "pigmentation"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 85,
    tags: ["retinol", "anti-aging", "night-serum", "peptides"]
  },
  {
    id: "SKU-003",
    slug: "niacinamide-10-pore-refining-serum",
    name: "Niacinamide 10% Pore Refining Serum",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "serums",
    price: 1799,
    compareAtPrice: 2200,
    currency: "INR",
    rating: 4.6,
    reviewCount: 1203,
    images: [
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=800&q=80",
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80"
    ],
    badge: "New",
    shortDescription: "10% Niacinamide with Zinc PCA and Turmeric to visibly minimize pores, control oil, and even skin tone.",
    longDescription: "Formulated for those who demand both clarity and radiance, our Niacinamide 10% Pore Refining Serum delivers clinical-strength results in an ultra-lightweight, fast-absorbing texture. At 10% concentration, Niacinamide actively minimizes the appearance of enlarged pores, regulates sebum production, and fades stubborn post-acne marks.\n\nWe've enhanced this formula with Zinc PCA — the gold standard in oil control — and a proprietary Turmeric Complex sourced from high-altitude Kashmiri farms. Turmeric's natural curcumin content provides powerful anti-inflammatory and brightening benefits deeply rooted in Indian skincare heritage.\n\nSuitable as a morning or evening serum, this formula layers beautifully under moisturizer and SPF. Expect visibly tighter pores, a more even complexion, and a matte-yet-luminous finish that lasts throughout the day.",
    keyBenefits: [
      "Visibly minimizes enlarged pores with clinical 10% Niacinamide",
      "Regulates excess sebum for all-day shine control",
      "Kashmiri Turmeric Complex fades dark spots and uneven tone",
      "Zinc PCA controls breakouts and calms active blemishes"
    ],
    ingredients: {
      hero: [
        { name: "Niacinamide (10%)", benefit: "Minimizes pores, controls oil, evens skin tone" },
        { name: "Zinc PCA", benefit: "Regulates sebum and calms blemish-prone skin" },
        { name: "Turmeric Complex (Kashmiri Curcuma Longa)", benefit: "Traditional brightening and anti-inflammatory" },
        { name: "Panthenol (Pro-Vitamin B5)", benefit: "Soothes irritation and reinforces skin barrier" }
      ],
      full: "Aqua, Niacinamide (10%), Zinc PCA, Curcuma Longa (Turmeric) Root Extract, Panthenol, Allantoin, Glycerin, Sodium Hyaluronate, Propanediol, Hydroxyethylcellulose, Azelaic Acid (2%), Salicylic Acid (0.5%), Citric Acid, Phenoxyethanol, Ethylhexylglycerin."
    },
    howToUse: "Apply 3–4 drops to cleansed skin morning and/or evening. Pat gently into face and neck. Allow 30 seconds to absorb. Layer with moisturizer and SPF in the morning. Can be used daily. For maximum pore-refining results, use consistently for 4 weeks.",
    shades: null,
    sizes: [
      { label: "30ml", ml: 30, price: 1799 },
      { label: "50ml", ml: 50, price: 2699 }
    ],
    skinType: ["oily", "combination", "acne-prone"],
    concerns: ["acne", "brightening", "pigmentation"],
    isNew: true,
    isBestseller: false,
    isLimited: false,
    stock: 200,
    tags: ["niacinamide", "pores", "oil-control", "turmeric"]
  },
  {
    id: "SKU-004",
    slug: "peptide-complex-eye-cream",
    name: "Peptide Complex Eye Cream",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "eye creams",
    price: 2299,
    compareAtPrice: 2800,
    currency: "INR",
    rating: 4.9,
    reviewCount: 431,
    images: [
      "https://images.unsplash.com/photo-1583241475880-083f84372725?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "An ultra-rich eye cream with 8 peptides, Caffeine, and 24K Gold to visibly lift, firm, and de-puff the eye area.",
    longDescription: "The delicate eye area demands its own dedicated ritual — and our Peptide Complex Eye Cream delivers the most comprehensive eye treatment in the SiriSkin collection. Eight synergistic peptides work in concert to target every sign of eye-area aging: Acetyl Hexapeptide-3 relaxes expression lines, Palmitoyl Tripeptide-1 stimulates collagen, and Leuphasyl reduces dynamic wrinkles over time.\n\nCaffeine at 3% provides immediate visible de-puffing by constricting blood vessels, while Chrysin and N-Hydroxysuccinimide work together to break down the hemosiderin deposits responsible for dark circles. The formula is finished with 24K Gold micro-flakes that catch the light and impart an instant brightening effect around the eye contour.\n\nApplied morning and night with the fingertip tapping technique, this eye cream absorbs seamlessly under makeup and over time reshapes the entire eye area for a visibly more youthful, rested appearance.",
    keyBenefits: [
      "8-peptide complex lifts, firms, and smooths crow's feet",
      "3% Caffeine instantly de-puffs and reduces eye bags",
      "Chrysin + N-Hydroxysuccinimide visibly lightens dark circles",
      "24K Gold micro-flakes deliver immediate brightening luminosity"
    ],
    ingredients: {
      hero: [
        { name: "Octapeptide Complex (8 peptides)", benefit: "Lifts, firms, and smooths every type of eye-area aging" },
        { name: "Caffeine (3%)", benefit: "Instantly de-puffs by constricting dilated blood vessels" },
        { name: "Chrysin + N-Hydroxysuccinimide", benefit: "Breaks down dark circle deposits for visible lightening" },
        { name: "24K Gold Micro-Flakes", benefit: "Instant brightening luminosity around the eye contour" }
      ],
      full: "Aqua, Glycerin, Caprylic/Capric Triglyceride, Acetyl Hexapeptide-3, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Leuphasyl, Caffeine (3%), Chrysin, N-Hydroxysuccinimide, Aurum (24K Gold), Sodium Hyaluronate, Ceramide NP, Shea Butter, Allantoin, Bisabolol, Carbomer, Phenoxyethanol."
    },
    howToUse: "Using your ring finger, gently tap a small amount around the orbital bone, starting from the inner corner moving outward. Apply morning and night to cleansed skin. Never rub or drag the delicate eye area. For enhanced de-puffing, store in the refrigerator.",
    shades: null,
    sizes: [{ label: "15ml", ml: 15, price: 2299 }],
    skinType: ["dry", "oily", "combination", "sensitive", "all"],
    concerns: ["anti-aging", "brightening", "hydration"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 95,
    tags: ["eye-cream", "peptides", "dark-circles", "anti-aging"]
  },
  {
    id: "SKU-005",
    slug: "barrier-repair-rich-moisturizer",
    name: "Barrier Repair Rich Moisturizer",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "moisturizers",
    price: 2199,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 678,
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=800&q=80",
      "https://images.unsplash.com/photo-1583241475880-083f84372725?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A ceramide-rich moisturizer with Shea Butter and Centella Asiatica to restore and fortify the skin barrier.",
    longDescription: "Inspired by the skin-barrier philosophy central to Korean and Ayurvedic beauty traditions, our Barrier Repair Rich Moisturizer is a deeply nourishing treatment cream designed to restore compromised skin to its optimal state. A trio of ceramides (NP, AP, EOP) mirrors the natural lipid matrix of healthy skin, filling in microscopic gaps in the barrier that lead to dehydration, sensitivity, and irritation.\n\nCentella Asiatica — revered in both Ayurvedic and Korean beauty for its extraordinary healing properties — provides calming, redness-reducing, and barrier-strengthening benefits. Shea Butter from West Africa delivers rich, non-comedogenic emolliency, while a high-concentration Hyaluronic Acid blend (triple molecular weight) ensures lasting, multi-level hydration.\n\nThis rich-yet-fast-absorbing formula is ideal for dry, dehydrated, sensitized, or post-treatment skin. Fragrance-free, hypoallergenic, and ophthalmologist-tested, it works beautifully as the final step in any SiriSkin ritual.",
    keyBenefits: [
      "Triple ceramide complex restores the natural skin lipid barrier",
      "Centella Asiatica calms redness and reduces sensitivity visibly",
      "Non-comedogenic Shea Butter provides rich, lasting moisture",
      "Triple-weight Hyaluronic Acid hydrates at all skin depths"
    ],
    ingredients: {
      hero: [
        { name: "Ceramide Trio (NP, AP, EOP)", benefit: "Restores the natural skin barrier and prevents moisture loss" },
        { name: "Centella Asiatica (Cica)", benefit: "Calms inflammation and strengthens skin resilience" },
        { name: "Shea Butter (Butyrospermum Parkii)", benefit: "Rich, non-comedogenic emolliency and deep nourishment" },
        { name: "Hyaluronic Acid (Triple Weight)", benefit: "Hydration at surface, mid, and deep skin layers" }
      ],
      full: "Aqua, Glycerin, Caprylic/Capric Triglyceride, Butyrospermum Parkii (Shea) Butter, Centella Asiatica Extract, Ceramide NP, Ceramide AP, Ceramide EOP, Sodium Hyaluronate (3 molecular weights), Cholesterol, Phytosphingosine, Niacinamide (3%), Allantoin, Bisabolol, Carbomer, Phenoxyethanol, Ethylhexylglycerin."
    },
    howToUse: "Apply generously to cleansed face and neck as the final step in your morning and evening skincare ritual. For best results, apply onto slightly damp skin to lock in maximum hydration. Can be used as an overnight sleeping mask by applying a thicker layer at bedtime.",
    shades: null,
    sizes: [
      { label: "50ml", ml: 50, price: 2199 },
      { label: "100ml", ml: 100, price: 3699 }
    ],
    skinType: ["dry", "sensitive", "combination"],
    concerns: ["hydration", "anti-aging"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 140,
    tags: ["moisturizer", "ceramides", "barrier", "hydration"]
  },
  {
    id: "SKU-006",
    slug: "squalane-glow-face-oil",
    name: "Squalane Glow Face Oil",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "face oils",
    price: 1999,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.8,
    reviewCount: 324,
    images: [
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80"
    ],
    badge: null,
    shortDescription: "Sugarcane-derived Squalane blended with Rosehip, Sea Buckthorn, and 24K Gold for a luminous, non-greasy glow.",
    longDescription: "Face oils have been central to Indian beauty rituals for millennia — and our Squalane Glow Face Oil reimagines this ancient practice with the most luxurious, science-backed formulation. At its heart is 100% pure sugarcane-derived Squalane, structurally identical to the skin's own natural oils, which absorbs instantly without any greasy residue.\n\nWe've blended this exceptional base with cold-pressed Rosehip Seed Oil — rich in natural retinoids and essential fatty acids for deep skin renewal — and Sea Buckthorn Berry Oil, an Indian super-ingredient packed with beta-carotene and vitamin C precursors for extraordinary radiance. 24K Gold particles are suspended in the formula to catch light and amplify the signature SiriSkin glow.\n\nOne bottle, infinite uses: apply 2 drops alone, mix with moisturizer, blend into foundation for a dewy finish, or press into damp hair ends. This versatile luxury oil earns its place at the top of your vanity.",
    keyBenefits: [
      "100% sugarcane Squalane absorbs instantly, zero greasy residue",
      "Rosehip Oil delivers natural retinoids for cell renewal",
      "Sea Buckthorn provides extraordinary radiance and antioxidant defense",
      "24K Gold particles amplify the signature SiriSkin luminous glow"
    ],
    ingredients: {
      hero: [
        { name: "Squalane (Sugarcane-Derived)", benefit: "Instantly absorbed, skin-identical hydration with zero grease" },
        { name: "Rosehip Seed Oil (Rosa Canina)", benefit: "Natural retinoids and fatty acids for deep skin renewal" },
        { name: "Sea Buckthorn Berry Oil", benefit: "Beta-carotene and Vitamin C for extraordinary radiance" },
        { name: "24K Gold Particles", benefit: "Amplifies luminosity and enhances active delivery" }
      ],
      full: "Squalane (Sugarcane-Derived), Rosa Canina (Rosehip) Seed Oil, Hippophae Rhamnoides (Sea Buckthorn) Fruit Oil, Aurum (24K Gold), Tocopherol (Vitamin E), Helianthus Annuus (Sunflower) Seed Oil, Argania Spinosa (Argan) Kernel Oil, Rosmarinus Officinalis (Rosemary) Leaf Extract, Parfum (Natural)."
    },
    howToUse: "Warm 2–3 drops between your palms and gently press into cleansed face and neck. Use morning or evening, before or after moisturizer. Mix one drop into foundation for a natural, dewy finish. For dry ends, press a single drop through hair. Suitable for face, neck, décolleté, and hair.",
    shades: null,
    sizes: [{ label: "30ml", ml: 30, price: 1999 }],
    skinType: ["dry", "combination", "all"],
    concerns: ["hydration", "brightening", "anti-aging"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 75,
    tags: ["face-oil", "squalane", "glow", "rosehip"]
  },
  {
    id: "SKU-007",
    slug: "spf-50-invisible-sunscreen-fluid",
    name: "SPF 50 PA++++ Invisible Sunscreen Fluid",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "spf",
    price: 1499,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 1543,
    images: [
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "Ultra-light SPF 50 PA++++ with Niacinamide and Hyaluronic Acid. Zero white cast. India-formulated for tropical heat.",
    longDescription: "Sun protection is the single most effective anti-aging step you can take — which is why we've created the most wearable, advanced SPF formula for Indian skin and climate. Our SPF 50 PA++++ Invisible Sunscreen Fluid uses a next-generation hybrid UV filter system (both chemical and mineral) that provides broad-spectrum protection against UVA, UVB, UVC, and visible light, while leaving absolutely zero white cast on all skin tones.\n\nFormulated specifically for India's high-humidity, high-temperature climate, this sunscreen is refreshingly light, oil-free, and completely invisible on skin. Niacinamide at 5% provides simultaneous pore-refining and brightening benefits, while Hyaluronic Acid ensures the skin stays comfortably hydrated throughout even the hottest days.\n\nThe formula is water-resistant for 80 minutes, meaning it holds up through perspiration and light activity. It layers flawlessly under makeup, creating a smooth, pore-blurring base that makes foundation application effortless. Your most important skincare step has never looked this good.",
    keyBenefits: [
      "SPF 50 PA++++ broad-spectrum UVA/UVB/UVC and visible light protection",
      "Zero white cast — formulated for all Indian skin tones",
      "5% Niacinamide refines pores and brightens skin daily",
      "Water-resistant 80 minutes, ideal for India's tropical climate"
    ],
    ingredients: {
      hero: [
        { name: "Hybrid UV Filter System (SPF 50 PA++++)", benefit: "Broad-spectrum protection against all UV and visible light" },
        { name: "Niacinamide (5%)", benefit: "Simultaneous pore-refining and brightening protection" },
        { name: "Sodium Hyaluronate", benefit: "All-day hydration under tropical conditions" },
        { name: "Antioxidant Complex (Vitamin C + E)", benefit: "Neutralizes free radical damage from UV exposure" }
      ],
      full: "Aqua, Ethylhexyl Methoxycinnamate, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Zinc Oxide (Nano), Niacinamide (5%), Sodium Hyaluronate, Tocopheryl Acetate, Ascorbyl Glucoside, Glycerin, Dimethicone, Cyclopentasiloxane, Isododecane, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Phenoxyethanol."
    },
    howToUse: "Apply generously as the final step in your morning skincare routine, at least 15 minutes before sun exposure. Use a full teaspoon (2.5ml) for face and neck. Reapply every 2–3 hours during extended sun exposure, after swimming, or excessive perspiration. Can be used alone or under makeup.",
    shades: null,
    sizes: [
      { label: "50ml", ml: 50, price: 1499 },
      { label: "100ml", ml: 100, price: 2499 }
    ],
    skinType: ["dry", "oily", "combination", "sensitive", "all"],
    concerns: ["brightening", "anti-aging"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 300,
    tags: ["spf", "sunscreen", "invisible", "niacinamide"]
  },
  {
    id: "SKU-008",
    slug: "rose-micellar-cleansing-water",
    name: "Rose Micellar Cleansing Water",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "cleansers",
    price: 999,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.5,
    reviewCount: 892,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80"
    ],
    badge: null,
    shortDescription: "Gentle micellar water with Rosa Damascena and Chamomile to dissolve makeup and impurities — no rinse required.",
    longDescription: "The first step in any SiriSkin ritual begins with the most luxurious cleanse. Our Rose Micellar Cleansing Water harnesses the power of microscopic micellar clusters — molecular magnets that attract and lift makeup, sunscreen, and impurities from the skin without stripping, rubbing, or irritating.\n\nDistilled Rosa Damascena water forms the aqueous base, delivering the legendary toning and anti-inflammatory properties of Damask Rose — the queen of all botanical extracts. Chamomile extract soothes and calms, while a gentle surfactant system dissolves even the most stubborn waterproof makeup without any greasy residue or the need for rinsing.\n\nSuitable for all skin types including sensitive and contact lens wearers. Use it to remove eye makeup, cleanse the face, and refresh skin throughout the day. This is luxury cleansing elevated to a ritual.",
    keyBenefits: [
      "Micellar technology removes all makeup including waterproof formulas",
      "Rosa Damascena water tones and reduces inflammation naturally",
      "No rinse required — skin feels clean without any tightness",
      "Chamomile soothes sensitive and reactive skin types"
    ],
    ingredients: {
      hero: [
        { name: "Rosa Damascena (Damask Rose) Water", benefit: "Toning, anti-inflammatory botanical cleansing base" },
        { name: "Micelle Surfactant Complex", benefit: "Magnetic clusters dissolve all makeup and impurities" },
        { name: "Chamomile Extract (Matricaria Recutita)", benefit: "Soothes sensitive and reactive skin during cleansing" },
        { name: "Glycerin", benefit: "Maintains skin hydration throughout the cleansing process" }
      ],
      full: "Rosa Damascena (Rose) Flower Water, Aqua, Hexylene Glycol, Glycerin, Poloxamer 184, Matricaria Recutita (Chamomile) Extract, Allantoin, Sodium Hyaluronate, Disodium EDTA, Citric Acid, Phenoxyethanol, Ethylhexylglycerin."
    },
    howToUse: "Soak a cotton pad generously with micellar water. Hold gently against closed eyes for 5 seconds to dissolve eye makeup, then wipe away without rubbing. For face, sweep across skin in upward motions. No rinsing needed. Use as step one in your double-cleanse or as a standalone cleanse on no-makeup days.",
    shades: null,
    sizes: [
      { label: "200ml", ml: 200, price: 999 },
      { label: "400ml", ml: 400, price: 1699 }
    ],
    skinType: ["dry", "oily", "combination", "sensitive", "all"],
    concerns: ["hydration"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 250,
    tags: ["cleanser", "micellar", "rose", "gentle"]
  },
  {
    id: "SKU-009",
    slug: "double-cleanse-balm",
    name: "Double Cleanse Balm",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "cleansers",
    price: 1599,
    compareAtPrice: 1900,
    currency: "INR",
    rating: 4.9,
    reviewCount: 1104,
    images: [
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A luxurious oil-to-milk cleansing balm with Jasmine, Sweet Almond, and Jojoba to dissolve SPF and makeup deeply.",
    longDescription: "The cornerstone of a true skincare ritual is the double cleanse — and our Double Cleanse Balm makes this essential step an indulgent sensory experience. The silky balm melts on contact with skin, transforming into a rich oil that bonds to and dissolves sunscreen, foundation, and the most stubborn waterproof formulas without any stripping or irritation.\n\nWith water contact, this luxurious oil emulsifies into a creamy milk that rinses away completely clean, leaving no oily residue and none of the tightness associated with gel cleansers. Jasmine absolute — sustainably sourced from Indian farms — provides a naturally intoxicating fragrance that transforms cleansing into a meditative evening ritual.\n\nSweet Almond Oil nourishes and softens while Jojoba (structurally identical to skin's own sebum) regulates oil production. After use, skin is perfectly prepped, softened, and balanced — ready to receive serums and actives at their maximum efficacy.",
    keyBenefits: [
      "Balm-to-oil-to-milk transformation melts away SPF and makeup",
      "Zero stripping — skin feels soft and balanced, never tight",
      "Jasmine absolute creates a luxurious, meditative evening ritual",
      "Jojoba and Sweet Almond regulate and deeply nourish all skin types"
    ],
    ingredients: {
      hero: [
        { name: "Jasmine Absolute (Jasminum Grandiflorum)", benefit: "Luxurious Indian-farmed fragrance and skin-calming properties" },
        { name: "Sweet Almond Oil (Prunus Amygdalus Dulcis)", benefit: "Deeply nourishing emollient that softens and balances" },
        { name: "Jojoba Esters (Simmondsia Chinensis)", benefit: "Skin-identical wax that regulates sebum naturally" },
        { name: "PEG-20 Glyceryl Triisostearate", benefit: "Creates the luxurious balm-to-milk emulsification" }
      ],
      full: "PEG-20 Glyceryl Triisostearate, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Jasminum Grandiflorum (Jasmine) Absolute, Beeswax (Cera Alba), Caprylic/Capric Triglyceride, Rosa Canina (Rosehip) Seed Oil, Tocopherol, BHT."
    },
    howToUse: "Scoop a small amount with the spatula provided. Warm between dry palms until it melts to an oil. Massage onto dry face in circular motions for 60 seconds, focusing on areas with makeup. Add a small amount of water to emulsify into a milk. Rinse thoroughly. Follow with a water-based cleanser for a complete double cleanse.",
    shades: null,
    sizes: [{ label: "100ml", ml: 100, price: 1599 }],
    skinType: ["dry", "oily", "combination", "sensitive", "all"],
    concerns: ["hydration"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 160,
    tags: ["cleanser", "balm", "double-cleanse", "jasmine"]
  },
  {
    id: "SKU-010",
    slug: "saffron-glow-toner-essence",
    name: "Saffron Glow Toner Essence",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "toners",
    price: 1299,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 437,
    images: [
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80"
    ],
    badge: "New",
    shortDescription: "A lightweight essence-toner hybrid with Saffron, Fermented Rice Water, and Niacinamide to prep and glow.",
    longDescription: "Bridging the gap between Korean essence and Indian traditional toning, our Saffron Glow Toner Essence is the preparatory ritual that amplifies everything that follows. Applied immediately after cleansing on slightly damp skin, this weightless formula floods skin with hydration, active brightening ingredients, and fermentation-derived nutrition to create the perfect canvas.\n\nFermented Rice Water — the ancient beauty secret of Japanese geishas and Indian royalty — provides a rich complex of amino acids, vitamins, and naturally occurring Pitera that visibly improves texture and luminosity with consistent use. Saffron extract at a generous concentration provides the warm, golden brightness associated with the most treasured Indian beauty ritual.\n\nWith a pH of 5.5 — precisely calibrated to the skin's natural acid mantle — this toner also prepares the skin to optimally absorb the serums and treatments that follow, effectively doubling their efficacy.",
    keyBenefits: [
      "Fermented Rice Water delivers deep nutrition and texture refinement",
      "Saffron extract brightens and evens skin tone with traditional wisdom",
      "pH 5.5 restores skin's acid mantle for optimal serum absorption",
      "Instantly hydrates and plumps skin with every application"
    ],
    ingredients: {
      hero: [
        { name: "Fermented Rice Water (Oryza Sativa)", benefit: "Ancient brightening ritual now backed by modern fermentation science" },
        { name: "Saffron Extract (Crocus Sativus)", benefit: "Traditional Indian brightener for warm, golden luminosity" },
        { name: "Niacinamide (4%)", benefit: "Pore-refining and brightening at the toning step" },
        { name: "Beta-Glucan", benefit: "Deeply soothes and reinforces skin barrier function" }
      ],
      full: "Aqua, Oryza Sativa (Fermented Rice) Water, Glycerin, Crocus Sativus (Saffron) Extract, Niacinamide (4%), Beta-Glucan, Sodium Hyaluronate, Allantoin, Panthenol, Galactomyces Ferment Filtrate, PEG-40 Hydrogenated Castor Oil, Citric Acid, Phenoxyethanol."
    },
    howToUse: "After cleansing, pour a generous amount into palms or onto a cotton pad. If using palms, gently press into slightly damp skin using the '3-second rule' — apply within 3 seconds of patting dry for maximum absorption. If using cotton pad, sweep upward across face and neck. Repeat for an extra layer of hydration. Follow with serums.",
    shades: null,
    sizes: [{ label: "150ml", ml: 150, price: 1299 }],
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening", "hydration", "pigmentation"],
    isNew: true,
    isBestseller: false,
    isLimited: false,
    stock: 185,
    tags: ["toner", "essence", "saffron", "rice-water"]
  },
  {
    id: "SKU-011",
    slug: "aha-bha-resurfacing-mask",
    name: "AHA 30% BHA 2% Resurfacing Mask",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "masks",
    price: 1899,
    compareAtPrice: 2400,
    currency: "INR",
    rating: 4.8,
    reviewCount: 769,
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=800&q=80",
      "https://images.unsplash.com/photo-1583241475880-083f84372725?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&q=80"
    ],
    badge: "Award Winner",
    shortDescription: "A clinical 10-minute resurfacing mask with AHA 30% and BHA 2% to visibly resurface, brighten, and unclog pores.",
    longDescription: "Reserve your skin's most transformative weekly treatment for our AHA 30% BHA 2% Resurfacing Mask — a clinical-strength exfoliant that delivers professional-grade results at home. In just 10 minutes, a precisely calibrated combination of Glycolic Acid, Lactic Acid, and Salicylic Acid dissolves the bonds between dead skin cells, unclogs pores, and reveals the fresh, luminous skin underneath.\n\nDistinguished by its intelligent pH system that maximizes acid efficacy while minimizing discomfort, this formula also contains a soothing Aloe and Centella complex to buffer sensitivity. Post-mask, skin is exceptionally smooth, visibly brighter, and perfectly prepped for enhanced serum and moisturizer absorption.\n\nWinner of the Harper's Bazaar Beauty Award for Best Exfoliant, this mask is the weekly ritual trusted by dermatologists and beauty editors alike for maintaining the radiant, refined complexion SiriSkin is celebrated for.",
    keyBenefits: [
      "AHA 30% (Glycolic + Lactic) dissolves dead skin and resurfacing",
      "BHA 2% (Salicylic Acid) deeply unclogs and refines enlarged pores",
      "Visible smoothing and brightening results in just 10 minutes",
      "Aloe and Centella buffer sensitivity without reducing efficacy"
    ],
    ingredients: {
      hero: [
        { name: "Glycolic Acid (AHA)", benefit: "Smallest AHA molecule for deepest surface resurfacing" },
        { name: "Lactic Acid (AHA)", benefit: "Gentle brightening AHA that also deeply hydrates" },
        { name: "Salicylic Acid 2% (BHA)", benefit: "Oil-soluble acid that penetrates and unclogs pores" },
        { name: "Aloe Vera + Centella Complex", benefit: "Buffers acid sensitivity while maintaining efficacy" }
      ],
      full: "Aqua, Glycolic Acid, Lactic Acid, Salicylic Acid (2%), Aloe Barbadensis Leaf Juice, Centella Asiatica Extract, Glycerin, Sodium Hydroxide (pH adjuster), Allantoin, Panthenol, Xanthan Gum, Sodium Benzoate, Potassium Sorbate."
    },
    howToUse: "Use once or twice per week only (not daily). Apply to clean, dry skin avoiding the eye area and lips. Leave on for exactly 10 minutes — do not exceed. Remove thoroughly with cool water. Follow immediately with hydrating toner and rich moisturizer. Always wear SPF the following morning. Patch test before first use.",
    shades: null,
    sizes: [{ label: "75ml", ml: 75, price: 1899 }],
    skinType: ["oily", "combination"],
    concerns: ["brightening", "acne", "pigmentation"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 110,
    tags: ["mask", "aha", "bha", "exfoliant", "resurfacing"]
  },
  {
    id: "SKU-012",
    slug: "blue-lotus-overnight-mask",
    name: "Blue Lotus Overnight Sleeping Mask",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "masks",
    price: 2499,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.9,
    reviewCount: 298,
    images: [
      "https://images.unsplash.com/photo-1583241475880-083f84372725?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80"
    ],
    badge: "Limited",
    shortDescription: "A rare Blue Lotus and Moonstone Complex overnight sleeping mask for extraordinary recovery and luminosity by morning.",
    longDescription: "Only available in limited batches aligned with the seasonal Blue Lotus harvest, our overnight sleeping mask is the ultimate SiriSkin indulgence. Blue Lotus — a sacred flower in Hindu and Buddhist tradition — contains extraordinary concentrations of flavonoids and alkaloids that calm the nervous system and skin simultaneously, enabling the deepest level of overnight recovery.\n\nWe've combined this rare ingredient with a proprietary Moonstone Mineral Complex — micro-particles of iridescent mineral that reflect light from within the skin — and an occlusive but breathable base that seals in all actives during the skin's peak repair cycle (midnight to 4am). The result is skin that wakes up transformed: plumper, more luminous, and visibly renewed.\n\nThe formula also contains a dream-inducing blend of Vetiver and White Musk fragrance designed to promote restful sleep — because the most effective skincare begins with deep rest.",
    keyBenefits: [
      "Blue Lotus extract enables the deepest level of overnight skin recovery",
      "Moonstone Mineral Complex creates inner luminosity by morning",
      "Occlusive base seals actives in during peak skin repair cycle",
      "Vetiver and White Musk fragrance promotes restful, restorative sleep"
    ],
    ingredients: {
      hero: [
        { name: "Blue Lotus Extract (Nymphaea Caerulea)", benefit: "Sacred botanical for extraordinary overnight recovery" },
        { name: "Moonstone Mineral Complex", benefit: "Iridescent minerals for inner luminosity by morning" },
        { name: "Ceramide Occlusive Blend", benefit: "Seals in actives during peak repair cycle 12am–4am" },
        { name: "Bakuchiol + Retinaldehyde", benefit: "Overnight cell renewal without morning irritation" }
      ],
      full: "Aqua, Nymphaea Caerulea (Blue Lotus) Extract, Glycerin, Moonstone Mineral Complex (Proprietary), Ceramide NP, Ceramide AP, Petrolatum (Pharmaceutical Grade), Bakuchiol, Retinaldehyde (0.05%), Sodium Hyaluronate, Squalane, Shea Butter, Vetiveria Zizanoides (Vetiver) Root Oil, Musks, Phenoxyethanol."
    },
    howToUse: "Apply as the very last step in your evening skincare ritual, after all serums and moisturizer. Apply a generous, even layer to face and neck. Do not rinse. Sleep on a silk pillowcase for best results. In the morning, rinse with cool water and follow your usual morning routine. Use 2–3 nights per week.",
    shades: null,
    sizes: [{ label: "50ml", ml: 50, price: 2499 }],
    skinType: ["dry", "sensitive", "all"],
    concerns: ["hydration", "anti-aging", "brightening"],
    isNew: false,
    isBestseller: false,
    isLimited: true,
    stock: 45,
    tags: ["mask", "overnight", "blue-lotus", "limited"]
  },
  {
    id: "SKU-013",
    slug: "hyaluronic-acid-plumping-serum",
    name: "Hyaluronic Acid Plumping Serum",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "serums",
    price: 1699,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 521,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80"
    ],
    badge: null,
    shortDescription: "Five molecular weights of Hyaluronic Acid plus Marine Collagen and Tremella Mushroom for deep, lasting plumpness.",
    longDescription: "Hyaluronic Acid is capable of holding 1,000 times its weight in water — and we've harnessed five distinct molecular weights to deliver hydration to every depth of the skin simultaneously. This multi-dimensional approach means that while standard HA only acts on the skin's surface, our formula plumps from deep within the dermis to the outermost layers of the epidermis.\n\nMarine Collagen peptides provide structural support at the dermis level, while Tremella Mushroom Extract — a traditional East Asian beauty ingredient known as the 'beauty mushroom' — creates a flexible hydrating film on the skin's surface that retains moisture even in low-humidity environments. The result is a visible plumping effect that lasts for a full 72 hours.\n\nThis serum is the essential hydration foundation for any SiriSkin ritual. Layer it under active serums, over toner, and follow with your moisturizer to amplify the hydrating benefits of every product in your routine.",
    keyBenefits: [
      "Five molecular weights of HA hydrate every skin depth simultaneously",
      "Marine Collagen peptides provide structural plumping support",
      "Tremella Mushroom creates moisture-retaining film for 72-hour hydration",
      "Fragrance-free, suitable for the most sensitive skin types"
    ],
    ingredients: {
      hero: [
        { name: "Hyaluronic Acid (5 Molecular Weights)", benefit: "Multi-depth hydration from dermis to skin surface simultaneously" },
        { name: "Marine Collagen Peptides", benefit: "Structural plumping support at the deepest skin level" },
        { name: "Tremella Mushroom Extract", benefit: "Natural hydration film that outperforms HA in dry climates" },
        { name: "Polyglutamic Acid", benefit: "Locks in HA and amplifies hydration retention by 4x" }
      ],
      full: "Aqua, Sodium Hyaluronate (5 MW), Hydrolyzed Collagen (Marine), Tremella Fuciformis (Snow Mushroom) Polysaccharide, Polyglutamic Acid, Glycerin, Panthenol, Allantoin, Madecassoside, Beta-Glucan, Niacinamide (2%), Xanthan Gum, Citric Acid, Phenoxyethanol."
    },
    howToUse: "Apply to damp skin immediately after toner for maximum plumping effect. Warm 3–4 drops in palms and press gently onto face and neck. Allow to absorb before applying additional serums or moisturizer. Can be layered multiple times for extra hydration. Ideal for use morning and evening.",
    shades: null,
    sizes: [
      { label: "30ml", ml: 30, price: 1699 },
      { label: "50ml", ml: 50, price: 2599 }
    ],
    skinType: ["dry", "sensitive", "combination", "all"],
    concerns: ["hydration", "anti-aging"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 175,
    tags: ["hyaluronic-acid", "hydration", "plumping", "serum"]
  },
  {
    id: "SKU-014",
    slug: "gold-lip-treatment-balm",
    name: "Gold Lip Treatment Balm",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "lip treatments",
    price: 799,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.9,
    reviewCount: 2103,
    images: [
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A rich overnight lip treatment with 24K Gold, Squalane, and Peptides to plump, heal, and illuminate the lips.",
    longDescription: "Your lips deserve the same dedicated luxury ritual as your skin — and our Gold Lip Treatment Balm delivers an overnight transformation that rivals professional treatments. With 24K Gold micro-particles suspended in a rich base of Squalane and Shea Butter, this lip balm plumps, hydrates, and illuminates the lip area while you sleep.\n\nHydrolyzed Collagen peptides stimulate lip border definition and reduce the appearance of lip lines, while Vitamin E and Rosehip Oil deliver essential fatty acids for deeply nourishing repair. The formula is lightly scented with natural Rose and Vanilla — a comforting sensory experience that signals the end of the day ritual.\n\nWear alone overnight for maximum treatment results, or apply under lip color during the day for an irresistible plumped, glossy finish. This is the lip balm that replaces every other lip product in your collection.",
    keyBenefits: [
      "24K Gold micro-particles plump and illuminate lips visibly overnight",
      "Squalane and Shea Butter provide 12-hour moisture restoration",
      "Collagen peptides define lip border and reduce lip lines",
      "Natural Rose and Vanilla scent creates a luxurious sensory ritual"
    ],
    ingredients: {
      hero: [
        { name: "24K Gold Micro-Particles", benefit: "Plumps and illuminates lips with visible overnight results" },
        { name: "Squalane (Sugarcane-Derived)", benefit: "Deep, fast-absorbing non-sticky moisture restoration" },
        { name: "Hydrolyzed Collagen Peptides", benefit: "Defines lip border and reduces fine lip lines" },
        { name: "Shea Butter (Unrefined)", benefit: "Rich, lasting emolliency for deeply chapped lips" }
      ],
      full: "Caprylic/Capric Triglyceride, Squalane, Butyrospermum Parkii (Shea) Butter, Aurum (24K Gold), Hydrolyzed Collagen, Rosa Canina (Rosehip) Oil, Tocopherol (Vitamin E), Cera Alba (Beeswax), Hydrogenated Polyisobutene, Rosa Damascena Flower Oil, Vanilla Planifolia Extract."
    },
    howToUse: "Apply a generous layer to clean, dry lips every night before sleep. For daytime use, apply a thin layer under or over lip color. For an intensive lip mask treatment, apply a thick layer and leave on for 20 minutes. Can be used as often as desired — there is no such thing as too much Gold Lip Treatment.",
    shades: null,
    sizes: [{ label: "10ml", ml: 10, price: 799 }],
    skinType: ["all"],
    concerns: ["hydration"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 400,
    tags: ["lip", "balm", "treatment", "gold", "overnight"]
  },

  // ─── SKINCARE continued ───
  {
    id: "SKU-015",
    slug: "turmeric-brightening-clay-mask",
    name: "Turmeric Brightening Clay Mask",
    brand: "SiriSkin",
    category: "skincare",
    subcategory: "masks",
    price: 1199,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.5,
    reviewCount: 634,
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=800&q=80",
      "https://images.unsplash.com/photo-1583241475880-083f84372725?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&q=80"
    ],
    badge: null,
    shortDescription: "Kaolin and Bentonite clay with Kashmiri Turmeric and Rose Kaolin for deep pore cleansing and brightening.",
    longDescription: "Rooted in the Haldi (turmeric) face mask traditions of Indian bridal rituals, our Turmeric Brightening Clay Mask elevates this ancient practice with pharmaceutical-grade ingredients. A dual-clay base of Kaolin and Bentonite draws out impurities, excess sebum, and environmental pollutants from deep within pores, leaving skin extraordinarily clean and refined.\n\nKashmiri Turmeric — the most prized variety for its exceptionally high curcumin content — provides powerful brightening and anti-inflammatory benefits that have been central to Indian beauty for over 5,000 years. Rose Kaolin adds a gentle touch that prevents the over-drying often associated with clay masks, maintaining skin's moisture balance throughout the treatment.\n\nPink in color and silky in texture, this mask transforms cleansing into an aesthetic experience. Use twice weekly as part of your SiriSkin ritual for visibly cleaner, brighter, and more refined skin.",
    keyBenefits: [
      "Dual clay draws out impurities and excess sebum from deep pores",
      "Kashmiri Turmeric brightens and reduces inflammation naturally",
      "Rose Kaolin prevents over-drying for balanced post-mask skin",
      "Visible pore refinement and brightening in just 15 minutes"
    ],
    ingredients: {
      hero: [
        { name: "Kaolin + Bentonite Clay", benefit: "Dual clay draws impurities and refines pores" },
        { name: "Kashmiri Turmeric (Curcuma Longa)", benefit: "5,000-year brightening tradition with the highest curcumin" },
        { name: "Rose Kaolin (French)", benefit: "Prevents over-drying while enhancing clay efficacy" },
        { name: "Niacinamide (3%)", benefit: "Post-cleanse pore minimization and skin tone evening" }
      ],
      full: "Aqua, Kaolin, Bentonite, Rosa Kaolin, Curcuma Longa (Turmeric) Root Powder, Glycerin, Niacinamide (3%), Aloe Barbadensis Leaf Juice, Allantoin, Centella Asiatica Extract, Xanthan Gum, Citric Acid, Phenoxyethanol."
    },
    howToUse: "Apply an even layer to cleansed face, avoiding the eye and lip area. Leave for 10–15 minutes until partially dry — never let it crack completely. Remove with a warm, damp cloth using gentle circular motions. Follow with toner and moisturizer. Use 2 times per week.",
    shades: null,
    sizes: [{ label: "75ml", ml: 75, price: 1199 }],
    skinType: ["oily", "combination"],
    concerns: ["brightening", "acne", "pigmentation"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 145,
    tags: ["mask", "clay", "turmeric", "brightening"]
  },

  // ─── MAKEUP ───
  {
    id: "SKU-016",
    slug: "luminous-skin-tint-foundation",
    name: "Luminous Skin Tint Foundation",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "foundation",
    price: 2799,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A buildable skin-tint foundation with SPF 20, Hyaluronic Acid, and a natural glow finish — available in 25 shades for Indian skin tones.",
    longDescription: "Blurring the line between skincare and makeup, our Luminous Skin Tint Foundation delivers the most natural-looking, skin-perfecting coverage while actively caring for skin beneath. Infused with SPF 20, Hyaluronic Acid, and our patented Glow-Veil complex, this foundation doesn't just cover — it genuinely improves skin with every wear.\n\nFormulated with an unprecedented 25 shades spanning the full spectrum of Indian skin tones — from the fairest porcelain to the deepest espresso — with both neutral, warm, and cool undertone variations. The buildable formula delivers light-to-medium coverage that looks like skin, not makeup, with a natural luminous finish that photographs beautifully in any light.\n\nSkin-care grade ingredients including Ceramides, Niacinamide, and Vitamin C mean that the more you wear it, the better your skin looks over time. This is the foundation that doesn't just sit on your skin — it becomes part of it.",
    keyBenefits: [
      "25 shades including neutral, warm, and cool undertones for all Indian skin",
      "SPF 20 provides daily photo-protection within the foundation",
      "Hyaluronic Acid and Ceramides actively care for skin with every wear",
      "Buildable light-to-medium coverage with a natural luminous finish"
    ],
    ingredients: {
      hero: [
        { name: "Hyaluronic Acid Complex", benefit: "Keeps skin hydrated and plump throughout the day" },
        { name: "Ceramide Blend", benefit: "Strengthens skin barrier with every wear" },
        { name: "Niacinamide (3%)", benefit: "Pore-minimizing and tone-evening skincare benefit" },
        { name: "SPF 20 (UV Filters)", benefit: "Daily photo-protection built into your foundation" }
      ],
      full: "Aqua, Cyclopentasiloxane, Dimethicone, Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, 77492, 77499), Niacinamide (3%), Sodium Hyaluronate, Ceramide NP, Ascorbyl Glucoside, Glycerin, PEG-10 Dimethicone, Dimethicone Crosspolymer, Phenoxyethanol."
    },
    howToUse: "Shake well before use. Apply 1–2 pumps with fingers, a brush, or a damp beauty sponge. Start from the center of the face and blend outward using light, stippling motions. Build coverage by adding a second layer where needed. Set with SiriSkin Featherlight Setting Powder for lasting wear.",
    shades: [
      { name: "Porcelain", hex: "#F5E6D3", available: true },
      { name: "Ivory", hex: "#EDD9C0", available: true },
      { name: "Shell", hex: "#E8D0B0", available: true },
      { name: "Sand", hex: "#D4B896", available: true },
      { name: "Beige", hex: "#C8A882", available: true },
      { name: "Warm Beige", hex: "#C09870", available: true },
      { name: "Honey", hex: "#B8916A", available: true },
      { name: "Golden Honey", hex: "#AC845A", available: false },
      { name: "Caramel", hex: "#A07850", available: true },
      { name: "Warm Caramel", hex: "#967040", available: true },
      { name: "Toffee", hex: "#8B6340", available: true },
      { name: "Warm Toffee", hex: "#7E5535", available: true },
      { name: "Espresso", hex: "#6B4226", available: true },
      { name: "Deep Espresso", hex: "#5A3520", available: true },
      { name: "Mahogany", hex: "#4A2816", available: true }
    ],
    sizes: null,
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 250,
    tags: ["foundation", "skin-tint", "spf", "luminous", "all-shades"]
  },
  {
    id: "SKU-017",
    slug: "full-cover-liquid-concealer",
    name: "Full Cover Liquid Concealer",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "concealers",
    price: 1699,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 987,
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: null,
    shortDescription: "Full-coverage concealer with Vitamin C and Caffeine to cover dark circles, blemishes, and hyperpigmentation.",
    longDescription: "Our Full Cover Liquid Concealer achieves the impossible: full, lasting coverage that doesn't crease, cake, or look cakey — while actively treating dark circles and blemishes with Vitamin C and Caffeine. Available in 20 shades with a precision doe-foot applicator for flawless placement every time.\n\nThe formula combines full-coverage pigment with a skin-caring base that includes Caffeine (3%) to immediately de-puff under-eye bags, and Vitamin C to gradually lighten dark circles and hyperpigmentation with consistent use. The finish is natural-matte — not flat or powdery — with just enough luminosity to avoid the 'mask' effect.\n\nThe long-wearing formula is transfer-resistant and humidity-proof — designed to stand up to India's tropical climate without fading, creasing, or migrating into fine lines.",
    keyBenefits: [
      "Full coverage that doesn't crease or cake even in high humidity",
      "3% Caffeine immediately de-puffs dark circles on application",
      "Vitamin C gradually lightens hyperpigmentation with daily use",
      "20 shades with precision applicator for flawless placement"
    ],
    ingredients: {
      hero: [
        { name: "Full-Coverage Pigment Complex", benefit: "Covers dark circles, blemishes, and uneven tone completely" },
        { name: "Caffeine (3%)", benefit: "Immediate visible de-puffing effect under eyes" },
        { name: "Vitamin C (Ascorbyl Glucoside)", benefit: "Gradual lightening of dark circles and hyperpigmentation" },
        { name: "Hyaluronic Acid", benefit: "Prevents concealer from settling into fine lines" }
      ],
      full: "Aqua, Cyclopentasiloxane, Titanium Dioxide, Iron Oxides, Caffeine (3%), Ascorbyl Glucoside, Sodium Hyaluronate, Glycerin, Dimethicone, Niacinamide (2%), Polymethylsilsesquioxane, Phenoxyethanol."
    },
    howToUse: "Apply directly under eyes or on blemishes using the doe-foot applicator. Blend with a damp beauty sponge using gentle tapping motions — never rub. Build coverage by adding a second thin layer. Set with a translucent powder to extend wear. Can be used over or under foundation.",
    shades: [
      { name: "Porcelain", hex: "#F5E6D3", available: true },
      { name: "Ivory", hex: "#EDD9C0", available: true },
      { name: "Sand", hex: "#D4B896", available: true },
      { name: "Beige", hex: "#C8A882", available: true },
      { name: "Honey", hex: "#B8916A", available: true },
      { name: "Caramel", hex: "#A07850", available: true },
      { name: "Toffee", hex: "#8B6340", available: true },
      { name: "Espresso", hex: "#6B4226", available: true }
    ],
    sizes: null,
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening", "pigmentation"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 180,
    tags: ["concealer", "dark-circles", "vitamin-c", "full-coverage"]
  },
  {
    id: "SKU-018",
    slug: "glow-blush-stick",
    name: "Glow Blush Stick",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "blush",
    price: 1499,
    compareAtPrice: 1800,
    currency: "INR",
    rating: 4.8,
    reviewCount: 1342,
    images: [
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A creamy, buildable blush stick with Squalane and Vitamin E in 6 universally flattering shades — blends to a natural glow.",
    longDescription: "The effortless blush that belongs in every bag — our Glow Blush Stick delivers a naturally flushed, luminous cheek color that blends seamlessly with fingers, a brush, or a beauty sponge. The creamy, skin-like formula glides on effortlessly and sheers out to a buildable, natural-looking flush that lasts all day without creasing or fading.\n\nEnriched with Squalane and Vitamin E, this blush stick not only adds color but actively conditions and nourishes the skin beneath. Six expertly curated shades span from the shearest Champagne Rose for fair skin to the richest Bronze Glow for deeper complexions — each designed to complement Indian skin tones beautifully.\n\nStick format means no brushes required — apply directly to the apples of cheeks and blend with fingers for the most natural, skin-like flush in under 10 seconds.",
    keyBenefits: [
      "Creamy stick formula blends flawlessly with fingers in seconds",
      "Buildable from sheer wash to full flush — one product, all intensities",
      "Squalane and Vitamin E condition skin while you wear it",
      "6 universally flattering shades designed for Indian skin tones"
    ],
    ingredients: {
      hero: [
        { name: "Squalane", benefit: "Ensures effortless, streak-free blending and skin conditioning" },
        { name: "Vitamin E (Tocopherol)", benefit: "Antioxidant protection and nourishment with every wear" },
        { name: "Jojoba Wax", benefit: "Creates the smooth, creamy stick texture" },
        { name: "Buildable Pigment Complex", benefit: "Natural-looking color payoff with no muddiness" }
      ],
      full: "Caprylic/Capric Triglyceride, Squalane, Jojoba Esters, Tocopherol, Mica, Iron Oxides (CI 77491, 77492, 77499), Red 7 Lake (CI 15850), Titanium Dioxide (CI 77891), Carmine (CI 75470), Synthetic Beeswax."
    },
    howToUse: "Smile and apply directly to the apples of the cheeks with the stick. Blend upward toward the temples with fingertips using circular motions. Build by applying a second layer for more intense color. Can also be used on lips and eyelids for a monochromatic look. Remove with any oil-based cleanser.",
    shades: [
      { name: "Champagne Rose", hex: "#E8B4A8", available: true },
      { name: "Coral Crush", hex: "#E8845C", available: true },
      { name: "Berry Kiss", hex: "#9B4468", available: true },
      { name: "Bronze Glow", hex: "#A0724A", available: true },
      { name: "Nude Petal", hex: "#D4A090", available: true },
      { name: "Rose Gold", hex: "#C0807C", available: true }
    ],
    sizes: null,
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 220,
    tags: ["blush", "stick", "cream", "glow"]
  },
  {
    id: "SKU-019",
    slug: "obsidian-precision-kajal",
    name: "Obsidian Precision Kajal",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "eyeliners",
    price: 699,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.9,
    reviewCount: 3241,
    images: [
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "An intensely pigmented, long-wearing Kajal enriched with Almond Oil and Castor Oil. 36-hour wear. Waterproof.",
    longDescription: "Kajal is the oldest beauty tradition in India — used to protect eyes, define the gaze, and invoke beauty rituals passed down through generations. Our Obsidian Precision Kajal honors this heritage while delivering the most intensely pigmented, longest-lasting formula available. A single stroke deposits rich, creamy color that lasts 36 hours without smudging, fading, or transferring.\n\nEnriched with Almond Oil (Badam) and Castor Oil — traditional Indian eye-care ingredients believed to nourish lashes and protect the delicate eye rim — this kajal provides intense color while caring for the eye area. The ultra-smooth, glide-on texture works as a liner on the lashline, a smoky smudge on the waterline, or a smoked-out shadow on the lids.\n\nAvailable in three shades: Obsidian Black for maximum drama, Midnight Navy for a subtle depth, and Deep Plum for an unexpected richness. The precision tip delivers professional-level definition whether you're creating a razor-sharp wing or a smoldering smoky eye.",
    keyBenefits: [
      "Intense, crease-free color with 36-hour waterproof wear",
      "Almond and Castor Oil nourish lashes and the eye rim",
      "Works on lash line, waterline, and as smudged shadow",
      "Precision tip for sharp liner or buildable smoky drama"
    ],
    ingredients: {
      hero: [
        { name: "Intensity Pigment Complex", benefit: "Maximum color payoff in a single stroke" },
        { name: "Almond Oil (Prunus Amygdalus)", benefit: "Traditional Indian nourishment for the delicate eye area" },
        { name: "Castor Oil (Ricinus Communis)", benefit: "Lash-conditioning and eye-rim protecting" },
        { name: "Waterproof Film Former", benefit: "36-hour transfer-resistant and waterproof wear" }
      ],
      full: "Hydrogenated Polyisobutene, Ozokerite, Microcrystalline Wax, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Ricinus Communis (Castor) Seed Oil, Carbon Black (CI 77266), Tocopherol, Propylene Glycol, Phenoxyethanol."
    },
    howToUse: "For a precise line: rest your elbow on a flat surface and use short, controlled strokes along the lash line from inner to outer corner. For a smoky look: apply to lower waterline and smudge immediately with a cotton bud. For shadow: apply on the lid and blend with fingertip. Sharpen regularly for precision.",
    shades: [
      { name: "Obsidian Black", hex: "#0A0A0A", available: true },
      { name: "Midnight Navy", hex: "#1A1A3E", available: true },
      { name: "Deep Plum", hex: "#4A1528", available: true }
    ],
    sizes: null,
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 500,
    tags: ["kajal", "eyeliner", "waterproof", "36-hour"]
  },
  {
    id: "SKU-020",
    slug: "lash-luxe-defining-mascara",
    name: "Lash Luxe Defining Mascara",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "mascaras",
    price: 1299,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 876,
    images: [
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A lengthening, defining mascara with Castor Oil and Biotin for lash health. Flexible fiber formula. No clumping.",
    longDescription: "Our Lash Luxe Defining Mascara was engineered to give every lash — fine, sparse, or full — the defining, lengthening treatment it deserves. The flexible fiber-enriched formula coats each lash from root to tip, adding visible length and definition without the clumping, flaking, or smudging associated with traditional mascaras.\n\nCastor Oil (Ricinus Communis) is the cornerstone of traditional Indian lash-care rituals, known for its ability to nourish and strengthen lashes with consistent use. Combined with Biotin (Vitamin B7) which supports keratin production in the lash follicle, this mascara is the only one that makes your real lashes longer and healthier over time.\n\nThe hourglass-shaped brush separates and lifts from root to tip with a single swipe, making application foolproof. The smudge-resistant, humidity-proof formula holds a curl all day in India's most challenging climates without a lash curler required.",
    keyBenefits: [
      "Flexible fiber formula adds length and definition without clumping",
      "Castor Oil nourishes and strengthens lashes with every application",
      "Biotin supports keratin production for longer real lashes over time",
      "Smudge-resistant and humidity-proof for India's tropical climate"
    ],
    ingredients: {
      hero: [
        { name: "Flexible Fiber Complex", benefit: "Adds visible length and separation without clumping" },
        { name: "Castor Oil (Ricinus Communis)", benefit: "Traditional Indian lash nourishment and strengthening" },
        { name: "Biotin (Vitamin B7)", benefit: "Supports keratin for stronger, longer real lashes" },
        { name: "Flexible Film Former", benefit: "Smudge-resistant, humidity-proof formula" }
      ],
      full: "Aqua, Stearic Acid, Triethanolamine, Hydroxyethylcellulose, Ricinus Communis (Castor) Seed Oil, Biotin, Synthetic Beeswax, Copernicia Cerifera (Carnauba) Wax, Carbon Black (CI 77266), Phenoxyethanol, Chlorphenesin."
    },
    howToUse: "Start at the base of lashes and wiggle the brush side to side to separate, then sweep upward to the tips. For extra length, apply a second coat before the first is fully dry. For lower lashes, use the tip of the wand in small vertical strokes. Remove with any oil-based makeup remover.",
    shades: [{ name: "Blackest Black", hex: "#050505", available: true }],
    sizes: null,
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 195,
    tags: ["mascara", "lashes", "lengthening", "castor-oil"]
  },
  {
    id: "SKU-021",
    slug: "velvet-matte-lip-kit",
    name: "Velvet Matte Lip Kit",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "lip kits",
    price: 1999,
    compareAtPrice: 2500,
    currency: "INR",
    rating: 4.8,
    reviewCount: 2103,
    images: [
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A luxurious Lip Kit pairing a precision liner and matching liquid lipstick — long-wear velvet matte finish in 6 shades.",
    longDescription: "The ultimate lip duo — our Velvet Matte Lip Kit pairs a precision lip liner with a matching long-wear liquid lipstick in six expertly calibrated shades. Together, they create a perfectly defined, long-lasting velvet matte finish that lasts up to 16 hours without feathering, bleeding, or requiring constant touch-ups.\n\nThe liquid lipstick formula is enriched with Vitamin E and Shea Butter to ensure that 'matte' means velvety and comfortable — not dry, cracked, or cakey. The lightweight formula sets to a true matte finish that feels like a second skin and photographs beautifully. The coordinating liner pencil creates a sharp border that prevents feathering while adding definition and longevity.\n\nSix shades designed around the most beloved Indian lip tones: Red Veil for classic drama, Nude Silk for the perfect 'your lips but better', Dusty Rose for effortless romance, Burgundy Noir for deep sophistication, Coral Dream for festive brightness, and Mauve Mystique for wearable everyday elegance.",
    keyBenefits: [
      "16-hour velvet matte formula that doesn't dry or crack",
      "Precision liner prevents feathering and extends wear",
      "Vitamin E and Shea Butter keep lips comfortable all day",
      "6 shades crafted specifically for Indian skin undertones"
    ],
    ingredients: {
      hero: [
        { name: "Velvet Matte Film Former", benefit: "16-hour wear that sets to true matte without drying" },
        { name: "Vitamin E (Tocopherol)", benefit: "Keeps lips comfortable and nourished under matte formula" },
        { name: "Shea Butter", benefit: "Rich emolliency that prevents matte from feeling tight" },
        { name: "Precision Wax Blend (Liner)", benefit: "Sharp definition that lasts and prevents feathering" }
      ],
      full: "Lipstick: Isododecane, Trimethylsiloxyphenyl Dimethicone, Nylon-611/Dimethicone Copolymer, Tocopherol, Butyrospermum Parkii Butter, Mica, Iron Oxides, Red 7 Lake. Liner: Synthetic Beeswax, Candelilla Wax, Iron Oxides, Tocopherol."
    },
    howToUse: "Start with the liner: outline lips precisely, following the natural lip border. Fill in the entire lip with liner for extra longevity. Apply liquid lipstick with the doe-foot applicator from the center outward, pressing lips together. Allow 60 seconds to set before eating or drinking. Touch up liner between wears.",
    shades: [
      { name: "Red Veil", hex: "#8B1A1A", available: true },
      { name: "Nude Silk", hex: "#C4956A", available: true },
      { name: "Dusty Rose", hex: "#C47E88", available: true },
      { name: "Burgundy Noir", hex: "#4A1528", available: true },
      { name: "Coral Dream", hex: "#D4714A", available: true },
      { name: "Mauve Mystique", hex: "#8B6B7A", available: true }
    ],
    sizes: null,
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 320,
    tags: ["lip-kit", "matte", "lip-liner", "liquid-lipstick"]
  },
  {
    id: "SKU-022",
    slug: "glass-lip-gloss",
    name: "Glass Lip Gloss",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "lip glosses",
    price: 999,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 1456,
    images: [
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
    ],
    badge: "New",
    shortDescription: "Non-sticky glass-finish lip gloss with Vitamin E, Hyaluronic Acid, and Castor Oil. Plumping. High-shine.",
    longDescription: "Redefining what a lip gloss can be, our Glass Lip Gloss delivers an extraordinary glass-like, mirror-finish shine that is non-sticky, comfortable, and actively caring for your lips. Unlike traditional glosses that feel tacky and transfer onto everything, our advanced polymer technology creates a flexible, glass-smooth film that stays beautifully in place.\n\nHyaluronic Acid and Castor Oil plump and hydrate lips visibly, while a proprietary Lip-Plump Complex (containing Cinnamon Leaf Extract) creates a gentle, comfortable tingling sensation that visibly enhances lip fullness. Four shades ranging from Crystal Clear to Berry Tint layer beautifully over any lip color or wear alone for a natural, glossy look.\n\nThe oversized cushion applicator deposits the perfect amount with every swipe, providing a professional-looking finish in a single stroke.",
    keyBenefits: [
      "Non-sticky glass finish that stays comfortable for hours",
      "Hyaluronic Acid plumps lips visibly with every application",
      "Lip-Plump Complex with Cinnamon enhances lip volume naturally",
      "Wears alone or layers over any lip color beautifully"
    ],
    ingredients: {
      hero: [
        { name: "Glass-Finish Polymer", benefit: "Creates a non-sticky mirror-shine that lasts" },
        { name: "Sodium Hyaluronate", benefit: "Visible lip plumping and lasting hydration" },
        { name: "Castor Oil (Ricinus Communis)", benefit: "Rich conditioning and natural volume" },
        { name: "Cinnamon Leaf Extract", benefit: "Natural plumping sensation for fuller-looking lips" }
      ],
      full: "Polybutene, Hydrogenated Polyisobutene, Ricinus Communis (Castor) Seed Oil, Sodium Hyaluronate, Cinnamomum Zeylanicum Leaf Extract, Tocopherol, Mica, Iron Oxides, D&C Red No. 7."
    },
    howToUse: "Apply directly to bare lips or over any lip color using the cushion applicator. For maximum plumping, apply a second coat and press lips together gently. Blot lightly with tissue if desired for a lighter finish. Reapply throughout the day as desired. Pairs beautifully with SiriSkin Velvet Matte Lip Kit.",
    shades: [
      { name: "Crystal Clear", hex: "#F5E6D3", available: true },
      { name: "Rose Quartz", hex: "#E8B4B8", available: true },
      { name: "Gold Spell", hex: "#D4A96E", available: true },
      { name: "Berry Tint", hex: "#9B547A", available: true }
    ],
    sizes: null,
    skinType: ["all"],
    concerns: ["hydration"],
    isNew: true,
    isBestseller: false,
    isLimited: false,
    stock: 285,
    tags: ["lip-gloss", "glass", "plumping", "non-sticky"]
  },
  {
    id: "SKU-023",
    slug: "gold-highlighter-powder",
    name: "Gold Radiance Highlighter Powder",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "blush",
    price: 1799,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.9,
    reviewCount: 743,
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: "Limited",
    shortDescription: "A finely milled 24K Gold highlighter with pearl and champagne tones for an otherworldly, lit-from-within glow.",
    longDescription: "Reserved for those who demand the most extraordinary radiance, our Gold Radiance Highlighter Powder is a limited-edition treasure. Finely milled to an extraordinary 5-micron particle size — finer than the most expensive Japanese finishing powders — this highlighter creates a luminosity that appears to come from within the skin rather than sitting on top of it.\n\n24K Gold micro-flakes are blended with Pearl Powder and interference mica to create a champagne-gold glow that flatters every skin tone from the fairest to the deepest. Applied with a fan brush to the high points of the face, it creates the lifted, glowing appearance associated with studio lighting in everyday life.\n\nPackaged in a gold-embossed compact with an ornate mirror, this highlighter is as beautiful to own as it is to use. A collector's item as much as a makeup essential.",
    keyBenefits: [
      "24K Gold micro-flakes create lit-from-within luminosity",
      "Ultra-fine 5-micron milling for invisible powder texture",
      "Pearl and interference mica for multi-dimensional radiance",
      "Flatters every skin tone from fairest to deepest"
    ],
    ingredients: {
      hero: [
        { name: "24K Gold Micro-Flakes", benefit: "Precious metal luminosity that reflects like no other" },
        { name: "Pearl Powder (Margarita)", benefit: "Traditional Indian brightening with iridescent depth" },
        { name: "Interference Mica", benefit: "Multi-dimensional color shift for lit-from-within effect" },
        { name: "Ultra-Fine Talc (5-micron)", benefit: "Invisible skin-blurring base for seamless finish" }
      ],
      full: "Mica, Talc, Titanium Dioxide (CI 77891), Aurum (24K Gold), Margarita (Pearl) Powder, Silica, Caprylic/Capric Triglyceride, Polymethylsilsesquioxane, Phenoxyethanol, Iron Oxides."
    },
    howToUse: "Using a fan brush or large fluffy highlighter brush, lightly swirl across the top of the pan. Tap off excess and sweep onto cheekbones, brow bone, inner corner of eyes, tip of nose, and Cupid's bow. For maximum impact, apply with a damp brush. Use lightly for daytime; intensify for evening.",
    shades: [{ name: "24K Champagne", hex: "#D4AF6E", available: true }],
    sizes: null,
    skinType: ["all"],
    concerns: ["brightening"],
    isNew: false,
    isBestseller: false,
    isLimited: true,
    stock: 60,
    tags: ["highlighter", "gold", "glow", "limited"]
  },
  {
    id: "SKU-024",
    slug: "midnight-eyes-eyeshadow-palette",
    name: "Midnight Eyes Eyeshadow Palette",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "eyeshadow",
    price: 3499,
    compareAtPrice: 4200,
    currency: "INR",
    rating: 4.8,
    reviewCount: 934,
    images: [
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
    ],
    badge: "Award Winner",
    shortDescription: "12 ultra-pigmented eyeshadows in a curated obsidian-to-champagne palette — mattes, satins, and metal foils.",
    longDescription: "Our most award-winning makeup creation, the Midnight Eyes Eyeshadow Palette is a 12-pan masterpiece designed to take you from the most polished daytime look to the most dramatic evening transformation. Each shade was curated by our award-winning makeup artist team around the SiriSkin color philosophy: obsidian and champagne as the twin pillars of luxury.\n\nThe palette features four formula finishes: ultra-matte (zero shimmer, maximum pigment), satin (subtle luminosity), metallic (bold foil effect), and loose-glitter baked (maximum sparkle for occasion looks). Every shade delivers single-swipe color payoff with no fallout, patchy areas, or blending difficulty.\n\nWinner of the Femina Beauty Award for Best Eyeshadow Palette, this is the palette that professional makeup artists and beauty novices alike reach for when perfection is the only option.",
    keyBenefits: [
      "12 shades across matte, satin, metallic, and foil finishes",
      "Single-swipe pigmentation with zero fallout or patchiness",
      "Award-winning formula lasts 18 hours without creasing",
      "Complete range from natural daytime to dramatic evening looks"
    ],
    ingredients: {
      hero: [
        { name: "Ultra-Pigment Complex", benefit: "Single-swipe intensity with zero fallout" },
        { name: "Metallic Foil Binders", benefit: "True foil finish that mirrors molten metal" },
        { name: "Silicone-Coated Pigments", benefit: "Crease-proof wear for 18 hours" },
        { name: "Skin-Blurring Base", benefit: "Smooth application on any eye texture" }
      ],
      full: "Talc, Mica, Magnesium Stearate, Dimethicone, Polymethylsilsesquioxane, Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, 77492, 77499), Carmine (CI 75470), Ultramarines (CI 77007), Ferric Ferrocyanide (CI 77510), Phenoxyethanol."
    },
    howToUse: "Apply matte shades first with a flat brush to the lid as a base. Layer satin shades over matte for dimension. Apply metallic shades with a damp flat brush to the center of lid for maximum impact. Use the deepest matte in the crease for definition. Apply the lightest shade to brow bone and inner corner to open up eyes.",
    shades: null,
    sizes: null,
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 130,
    tags: ["eyeshadow", "palette", "midnight", "pigmented"]
  },
  {
    id: "SKU-025",
    slug: "featherlight-setting-powder",
    name: "Featherlight Setting Powder",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "setting",
    price: 1599,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 654,
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: null,
    shortDescription: "An ultra-fine, translucent setting powder with skin-blurring Silica that sets makeup without flashback or cakiness.",
    longDescription: "Setting powder has one job: to make your makeup last without adding any weight, texture, or unnatural appearance. Our Featherlight Setting Powder does this better than anything else in the market, with a talc-free formula so finely milled that it becomes virtually invisible on skin while extending makeup wear to 16+ hours.\n\nSkin-blurring Silica microspheres fill in the appearance of pores and fine lines, creating a natural soft-focus effect that makes skin look its most perfected. The translucent formula works on all skin tones without flashback in photography — a critical requirement for India's wedding and festive season makeup.\n\nHalf the product of traditional setting powders is wasted in the air during application. Our revolutionary dense puff packaging system delivers precise powder exactly where you press, eliminating waste while ensuring even, buildable coverage.",
    keyBenefits: [
      "Talc-free formula is virtually invisible and weighs nothing",
      "Silica microspheres blur pores and fine lines with a soft-focus effect",
      "Zero flashback — photogenic in all lighting conditions",
      "Extends makeup wear to 16+ hours in humid Indian conditions"
    ],
    ingredients: {
      hero: [
        { name: "Silica Microspheres", benefit: "Blurs pores and fine lines with a soft-focus effect" },
        { name: "Polymethylsilsesquioxane", benefit: "Ultra-fine milling for invisible, weightless coverage" },
        { name: "Skin-Mattifying Complex", benefit: "Controls oil and extends makeup wear to 16 hours" },
        { name: "Anti-Flashback Formula", benefit: "Photogenic in all lighting with zero white cast" }
      ],
      full: "Silica, Polymethylsilsesquioxane, Dimethicone, Nylon-12, Titanium Dioxide (CI 77891, minimal), Bismuth Oxychloride, Tocopherol, Phenoxyethanol."
    },
    howToUse: "Using the included puff, press (not swipe) powder onto set areas of foundation starting with the T-zone. For baking (extra longevity under eyes), press a generous amount and leave for 5–10 minutes before dusting away. Use a large fluffy brush to set the rest of the face lightly. Reapply in T-zone throughout day.",
    shades: [{ name: "Translucent", hex: "#F5F0E8", available: true }],
    sizes: null,
    skinType: ["dry", "oily", "combination", "all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 175,
    tags: ["setting-powder", "translucent", "blurring", "no-flashback"]
  },
  {
    id: "SKU-026",
    slug: "dewy-lock-setting-spray",
    name: "Dewy Lock Setting Spray",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "setting",
    price: 1199,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 1087,
    images: [
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A Hyaluronic Acid and Rose Water setting spray that locks makeup for 16 hours while adding a healthy skin-like dewiness.",
    longDescription: "The final step in every SiriSkin makeup ritual, our Dewy Lock Setting Spray doesn't just set your makeup — it actively refreshes your skin and adds the most beautiful, natural dewiness that makes complexions look genuinely healthy rather than made-up. A fine mist of Hyaluronic Acid and Rose Water fuses makeup to skin and creates a natural luminosity that reads as healthy skin.\n\nThe micro-fine nozzle creates a mist so fine that it doesn't displace powder or disturb foundation — it simply envelops the face in a hydrating, setting veil. A proprietary Lock-Complex polymer forms a breathable film over makeup that protects against humidity, perspiration, and oil breakthrough for a full 16 hours.\n\nUse before and after makeup application: before as a hydrating skin prep, after as a setting step. For a sheerer coverage look, spray before foundation application and blend immediately for a skin-tint effect.",
    keyBenefits: [
      "Micro-fine mist sets without disturbing powder or foundation",
      "Hyaluronic Acid and Rose Water add healthy, natural dewiness",
      "Lock-Complex polymer extends makeup wear to 16 hours",
      "Multi-use: skin prep, makeup setter, and mid-day refresher"
    ],
    ingredients: {
      hero: [
        { name: "Hyaluronic Acid", benefit: "Adds healthy dewiness and hydration to finished makeup" },
        { name: "Rosa Damascena (Rose) Water", benefit: "Toning, brightening mist base for refreshed skin" },
        { name: "Lock-Complex Polymer", benefit: "Breathable film that extends makeup wear to 16 hours" },
        { name: "Glycerin", benefit: "Humectant that draws moisture to skin throughout the day" }
      ],
      full: "Aqua, Rosa Damascena Flower Water, Glycerin, Sodium Hyaluronate, PVP (Lock Polymer), Niacinamide (1%), Panthenol, Aloe Barbadensis Leaf Juice, Phenoxyethanol, Ethylhexylglycerin."
    },
    howToUse: "Hold bottle 20–25cm from face. Close eyes and mouth. Spritz in a figure-8 pattern over entire face. Allow to dry naturally — do not fan or blot. Use as skincare prep before makeup, as a setting step after makeup, or as a mid-day refresh throughout the day. Refrigerate for an extra cooling effect.",
    shades: null,
    sizes: [{ label: "100ml", ml: 100, price: 1199 }],
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["hydration"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 240,
    tags: ["setting-spray", "dewy", "hyaluronic-acid", "long-wear"]
  },
  {
    id: "SKU-027",
    slug: "brow-sculpt-defining-gel",
    name: "Brow Sculpt Defining Gel",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "brow",
    price: 899,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.5,
    reviewCount: 543,
    images: [
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A tinted defining gel that sculpts and sets brows with Castor Oil for lash-nourishing hold that lasts all day.",
    longDescription: "Perfect brows frame the face — and our Brow Sculpt Defining Gel delivers precisely shaped, defined, all-day brows in under 60 seconds. The tinted formula fills sparse areas while the flexible hold polymer keeps every hair in its ideal position from morning to night.\n\nEnriched with Castor Oil and Biotin, this brow gel is the only one that nourishes your brow hairs while it shapes them, promoting thicker, fuller-looking brows with consistent use. Available in three shades — Ash Brown, Dark Brown, and Ebony — each with micro-pigments that mimic real brow hairs for a natural, defined look.\n\nThe precision spoolie brush separates and defines individual hairs while simultaneously depositing tinted gel for a professional result even for beginners.",
    keyBenefits: [
      "All-day flexible hold sculpts and sets brow hairs precisely",
      "Tinted micro-pigments fill sparse areas naturally",
      "Castor Oil and Biotin promote thicker brows with daily use",
      "Precision spoolie for professional results in 60 seconds"
    ],
    ingredients: {
      hero: [
        { name: "Flexible Hold Polymer", benefit: "All-day sculpting without stiffness or flaking" },
        { name: "Tinted Micro-Pigments", benefit: "Natural hair-like fill for sparse brow areas" },
        { name: "Castor Oil (Ricinus Communis)", benefit: "Promotes thicker, fuller brow growth with daily use" },
        { name: "Biotin (Vitamin B7)", benefit: "Strengthens brow hairs and supports growth" }
      ],
      full: "Aqua, PVP, Ricinus Communis (Castor) Seed Oil, Biotin, Iron Oxides (CI 77499, 77491, 77492), Phenoxyethanol, Glycerin, Panthenol."
    },
    howToUse: "Wipe excess gel from brush on the tube rim. Using upward strokes, brush through brows following the natural growth direction. For more defined look, use the tip to add hair-like strokes in sparse areas. Set the arch by brushing upward and outward. Allow 30 seconds to set before touching.",
    shades: [
      { name: "Ash Brown", hex: "#7A5C3C", available: true },
      { name: "Dark Brown", hex: "#4A2C0A", available: true },
      { name: "Ebony", hex: "#1A0A0A", available: true }
    ],
    sizes: null,
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 190,
    tags: ["brow", "gel", "sculpt", "tinted"]
  },
  {
    id: "SKU-028",
    slug: "velvet-skin-primer",
    name: "Velvet Skin Primer",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "primers",
    price: 1499,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 678,
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A pore-blurring, skin-perfecting primer with Hyaluronic Acid and Niacinamide that extends foundation wear by 8 hours.",
    longDescription: "The foundation of every flawless makeup look, our Velvet Skin Primer creates a smooth, perfected canvas that makes foundation application effortless and its wear extraordinary. Silica microspheres blur the appearance of pores and fine lines instantly, creating a soft-focus effect that makes skin look naturally perfect before a single drop of foundation is applied.\n\nHyaluronic Acid creates a moisture-rich base that prevents foundation from oxidizing or settling into fine lines, while Niacinamide minimizes pores and controls excess oil throughout the day. The gel-cream texture melts into skin within 30 seconds, leaving the most velvety, smooth surface for effortless foundation blending.\n\nCompatible with all foundation formulas — liquid, cream, powder, and stick — our primer extends the wear of any product layered on top by up to 8 hours. Consider it the invisible framework that makes every other makeup product perform at its maximum potential.",
    keyBenefits: [
      "Silica microspheres blur pores and fine lines before foundation",
      "Extends foundation wear by up to 8 hours in any climate",
      "Hyaluronic Acid prevents foundation oxidation and settling",
      "Compatible with all foundation types and formulas"
    ],
    ingredients: {
      hero: [
        { name: "Silica Microspheres", benefit: "Instant pore blurring for a naturally perfected surface" },
        { name: "Hyaluronic Acid", benefit: "Moisture-rich base that prevents foundation from oxidizing" },
        { name: "Niacinamide (3%)", benefit: "Minimizes pores and controls oil under makeup" },
        { name: "Dimethicone", benefit: "Smoothing polymer for effortless foundation blending" }
      ],
      full: "Aqua, Cyclopentasiloxane, Dimethicone, Silica, Sodium Hyaluronate, Niacinamide (3%), Polymethylsilsesquioxane, Glycerin, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Phenoxyethanol."
    },
    howToUse: "Apply a pea-sized amount to cleansed, moisturized skin. Using fingertips, gently smooth in circular motions across the entire face, paying extra attention to the T-zone and any visible pores. Allow 30–60 seconds to set before applying foundation. For extra pore-blurring, pat an additional layer over pores.",
    shades: null,
    sizes: [{ label: "30ml", ml: 30, price: 1499 }],
    skinType: ["dry", "oily", "combination", "all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 160,
    tags: ["primer", "pore-blurring", "velvet", "long-wear"]
  },
  {
    id: "SKU-029",
    slug: "bronzed-goddess-bronzer",
    name: "Bronzed Goddess Bronzer",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "blush",
    price: 1999,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 432,
    images: [
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A silky bronzing powder with warm golden undertones — buildable from natural sun-kissed to deep sculpted bronze.",
    longDescription: "Achieving a natural sun-kissed glow without the sun has never looked so authentic as with our Bronzed Goddess Bronzer. Formulated with ultra-fine warm pigments suspended in a skin-like base, this bronzer adds natural-looking warmth and dimension that mimics the glow of the most beautiful golden-hour light.\n\nTwo shades — Sun-Kissed for a subtle, natural warmth and Deep Bronze for a dramatic sculpted look — are both buildable and blendable, meaning a single pan can take you from natural daytime warmth to a full bronzed evening contour. The golden shimmer is so fine and natural-looking that it reads as the skin itself glowing from within.\n\nPerfect for Indian skin tones where standard 'bronzer' shades often look too orange or too muddy — SiriSkin's Bronzed Goddess uses warm golden undertones that complement the natural warmth of Indian complexions beautifully.",
    keyBenefits: [
      "Warm golden undertones designed specifically for Indian skin tones",
      "Buildable from natural warmth to dramatic sculpted bronze",
      "Ultra-fine formula blends seamlessly with zero patchiness",
      "Natural-looking finish that mimics genuine sun-kissed radiance"
    ],
    ingredients: {
      hero: [
        { name: "Ultra-Fine Warm Pigment Complex", benefit: "Natural-looking warmth and depth for every skin tone" },
        { name: "Golden Mica", benefit: "Fine shimmer that reads as natural golden radiance" },
        { name: "Skin-Blurring Base", benefit: "Seamless blending with zero streaking or patchiness" },
        { name: "Vitamin E", benefit: "Antioxidant conditioning within the bronzer formula" }
      ],
      full: "Mica, Talc, Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, 77492, 77499), Silica, Tocopherol, Phenoxyethanol, Dimethicone."
    },
    howToUse: "Using a large, fluffy bronzing brush, swirl lightly in the pan and tap off excess. Apply with a '3' motion — starting at the forehead, down the cheekbones, and along the jawline on each side. For contouring, use a more angled brush under the cheekbones. For an all-over warmth, apply lightly all over the face and neck.",
    shades: [
      { name: "Sun-Kissed", hex: "#C0884A", available: true },
      { name: "Deep Bronze", hex: "#8B5A2B", available: true }
    ],
    sizes: null,
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 140,
    tags: ["bronzer", "glow", "sculpt", "sun-kissed"]
  },
  {
    id: "SKU-030",
    slug: "glossy-lip-butter",
    name: "Glossy Lip Butter",
    brand: "SiriSkin",
    category: "makeup",
    subcategory: "lip glosses",
    price: 799,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.8,
    reviewCount: 876,
    images: [
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
    ],
    badge: "New",
    shortDescription: "A tinted lip butter with Shea, Mango Butter, and Vitamin E for a glossy, nourishing wash of color.",
    longDescription: "When you want color without commitment, our Glossy Lip Butter delivers a sheer, buildable tint with the most nourishing, comfortable formula we've ever created. Rich Shea Butter and Mango Butter melt into lips instantly, delivering intense moisture and a glossy, cushion-like finish that looks and feels like the most luxurious balm.\n\nThree shades — Sheer Blush, Cherry Tint, and Nude Honey — provide a naturally enhanced version of your own lip color, buildable from a barely-there wash to a defined tinted look. The formula is completely fragrance-free and gentle enough for the most sensitive lips.\n\nThis lip butter exists in the perfect space between a lip balm and a lip gloss — more color than a balm, more comfort than a gloss, with the skincare benefits of both. Your everyday lip essential, redefined.",
    keyBenefits: [
      "Shea and Mango Butter deliver intense moisture with glossy finish",
      "Sheer, buildable tint for a natural enhanced lip look",
      "Fragrance-free and gentle for sensitive lips",
      "Cushion-like comfort that lasts for hours"
    ],
    ingredients: {
      hero: [
        { name: "Shea Butter (Butyrospermum Parkii)", benefit: "Rich, lasting moisture for deeply nourished lips" },
        { name: "Mango Butter (Mangifera Indica)", benefit: "Exotic tropical butter for extraordinary softness" },
        { name: "Vitamin E (Tocopherol)", benefit: "Antioxidant protection and conditioning" },
        { name: "Castor Oil", benefit: "Natural glossy finish and plumping effect" }
      ],
      full: "Caprylic/Capric Triglyceride, Butyrospermum Parkii (Shea) Butter, Mangifera Indica (Mango) Seed Butter, Ricinus Communis (Castor) Seed Oil, Tocopherol, Mica, Iron Oxides, Hydrogenated Polyisobutene, Synthetic Beeswax."
    },
    howToUse: "Apply directly from the twist-up bullet to clean lips. Layer for more color intensity. Use alone for a natural, effortless look or under lip gloss for extra shine. Reapply as often as desired — the nourishing formula means there is no such thing as too much.",
    shades: [
      { name: "Sheer Blush", hex: "#E8C0B8", available: true },
      { name: "Cherry Tint", hex: "#C04848", available: true },
      { name: "Nude Honey", hex: "#C49060", available: true }
    ],
    sizes: null,
    skinType: ["all"],
    concerns: ["hydration"],
    isNew: true,
    isBestseller: false,
    isLimited: false,
    stock: 210,
    tags: ["lip-butter", "tinted", "glossy", "shea-butter"]
  },

  // ─── BODY & FRAGRANCE ───
  {
    id: "SKU-031",
    slug: "saffron-radiance-body-serum",
    name: "Saffron Radiance Body Serum",
    brand: "SiriSkin",
    category: "body",
    subcategory: "body serums",
    price: 2299,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.8,
    reviewCount: 543,
    images: [
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "A lightweight body serum with Saffron, Niacinamide, and Vitamin C to brighten, even, and illuminate skin all over.",
    longDescription: "Your face has its brightening serum — now your body gets the same luxury treatment. Our Saffron Radiance Body Serum brings clinical brightening actives to a lightweight, fast-absorbing body formula that transforms dull, uneven body skin to luminous, even-toned perfection. Saffron Extract at a generous concentration provides warm, golden brightening, while Niacinamide and Vitamin C work synergistically to fade body hyperpigmentation and dark knees, elbows, and underarms.\n\nThe texture is revolutionary: as light as water, absorbing in seconds without any greasy or sticky residue — a challenge that has previously made brightening body products impractical for everyday tropical use. Apply after bathing to damp skin for maximum absorption and lasting radiance throughout the day.\n\nWith consistent daily use, skin all over your body achieves the same glowing, luminous tone as your most well-tended facial skin. This is total-body luxury skincare as SiriSkin envisions it.",
    keyBenefits: [
      "Saffron brightens dark knees, elbows, and uneven body tone",
      "Niacinamide fades hyperpigmentation all over the body",
      "Ultra-light formula absorbs in seconds with zero grease",
      "Visible brightening and tone-evening results in 4 weeks"
    ],
    ingredients: {
      hero: [
        { name: "Saffron Extract (Crocus Sativus)", benefit: "Traditional brightening for all-over body luminosity" },
        { name: "Niacinamide (5%)", benefit: "Clinical fading of body hyperpigmentation" },
        { name: "Vitamin C (Ascorbyl Glucoside)", benefit: "Brightening and antioxidant protection for body skin" },
        { name: "Hyaluronic Acid", benefit: "Lightweight body hydration without greasy residue" }
      ],
      full: "Aqua, Glycerin, Crocus Sativus (Saffron) Extract, Niacinamide (5%), Ascorbyl Glucoside, Sodium Hyaluronate, Panthenol, Allantoin, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Sodium Hydroxide, Phenoxyethanol."
    },
    howToUse: "Apply to damp skin immediately after bathing, before fully towel-drying. Massage in circular motions focusing on dark areas — knees, elbows, inner thighs, underarms. Allow 60 seconds to absorb before dressing. Use daily for best results. Follow with SiriSkin Body Butter for extra nourishment.",
    shades: null,
    sizes: [{ label: "150ml", ml: 150, price: 2299 }],
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening", "pigmentation"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 175,
    tags: ["body-serum", "brightening", "saffron", "niacinamide"]
  },
  {
    id: "SKU-032",
    slug: "rose-gold-whipped-body-butter",
    name: "Rose Gold Whipped Body Butter",
    brand: "SiriSkin",
    category: "body",
    subcategory: "body lotions",
    price: 1799,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 876,
    images: [
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A cloud-whipped body butter with Shea, Rose Hip, and 24K Gold for deeply nourished, luminous skin.",
    longDescription: "Whipped to a cloud-like, soufflé texture, our Rose Gold Body Butter transforms the act of moisturizing into the most indulgent daily ritual. Rich Shea Butter and Cocoa Butter form the deeply nourishing base, blended with Rosehip Oil for its natural retinoid content and 24K Gold particles for an unmatched luminosity that makes skin glow visibly.\n\nThe formula melts on contact with skin, absorbing in minutes without any greasy film or sticky residue — a feat achieved through a specialized whipping process that incorporates air into the butter for an extraordinary lightweight texture. Naturally scented with Rose Absolute and a touch of Champagne accord, this body butter transforms the morning or post-bath routine into a luxury spa experience.\n\nFor use from neck to toe, this butter provides 24-hour moisture in even the driest winter conditions, while during warmer months it provides a beautiful, natural-looking sheen that makes skin look and feel extraordinary.",
    keyBenefits: [
      "Cloud-whipped texture absorbs without grease or stickiness",
      "Shea and Cocoa Butter provide 24-hour intense moisturization",
      "Rosehip Oil delivers natural retinoids for body skin renewal",
      "24K Gold creates a luminous glow that lasts all day"
    ],
    ingredients: {
      hero: [
        { name: "Shea Butter (Butyrospermum Parkii)", benefit: "Deep 24-hour body moisturization and barrier repair" },
        { name: "Cocoa Butter (Theobroma Cacao)", benefit: "Rich emolliency and lasting skin softness" },
        { name: "Rosehip Oil (Rosa Canina)", benefit: "Natural retinoids for body skin renewal and brightening" },
        { name: "24K Gold Particles", benefit: "Luminous body glow that lasts throughout the day" }
      ],
      full: "Butyrospermum Parkii (Shea) Butter, Theobroma Cacao (Cocoa) Seed Butter, Rosa Canina (Rosehip) Fruit Oil, Aurum (24K Gold), Caprylic/Capric Triglyceride, Tocopherol, Rosa Damascena Flower Oil, Parfum (Natural Rose + Champagne), Mica (CI 77000)."
    },
    howToUse: "Scoop a generous amount and warm between palms. Massage onto clean, dry or damp skin in long, sweeping strokes from ankles upward. Pay extra attention to dry areas — elbows, knees, heels. For nighttime use, apply before bed and let the formula work overnight. The luxurious rose fragrance provides a final, sensory ritual.",
    shades: null,
    sizes: [{ label: "200ml", ml: 200, price: 1799 }],
    skinType: ["dry", "combination", "all"],
    concerns: ["hydration", "brightening"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 155,
    tags: ["body-butter", "rose-gold", "whipped", "shea"]
  },
  {
    id: "SKU-033",
    slug: "midnight-jasmine-body-butter",
    name: "Midnight Jasmine Body Butter",
    brand: "SiriSkin",
    category: "body",
    subcategory: "body lotions",
    price: 1799,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 543,
    images: [
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A dark, indulgent body butter with Midnight Jasmine Absolute, Black Sesame, and Argan Oil for deeply nourished, sensual skin.",
    longDescription: "An ode to India's most beloved nocturnal flower, our Midnight Jasmine Body Butter is a deeply indulgent, nighttime skin ritual in a jar. Midnight Jasmine Absolute — harvested only at night when the blooms reach their peak fragrance potency — permeates this formula with an intoxicating, complex floral scent that stays on the skin beautifully for hours.\n\nBlack Sesame Oil — a cornerstone of Ayurvedic Abhyanga massage — provides extraordinary nourishment and is naturally rich in lignans and fatty acids that strengthen the skin barrier and promote cellular regeneration. Argan Oil adds lightweight luminosity and Vitamin E ensures antioxidant protection throughout the night.\n\nThis body butter is your evening ritual — apply before bed and let the combination of deeply nourishing oils and the calming jasmine fragrance prepare your body and mind for deep, restorative sleep.",
    keyBenefits: [
      "Midnight Jasmine Absolute for an intoxicating evening ritual",
      "Black Sesame Oil provides Ayurvedic deep nourishment",
      "Argan Oil adds lightweight luminosity overnight",
      "Vitamin E protects and repairs skin during sleep"
    ],
    ingredients: {
      hero: [
        { name: "Midnight Jasmine Absolute (Jasminum Sambac)", benefit: "Night-harvested fragrance for a deeply calming ritual" },
        { name: "Black Sesame Oil (Sesamum Indicum)", benefit: "Ayurvedic deep nourishment and barrier strengthening" },
        { name: "Argan Oil (Argania Spinosa)", benefit: "Lightweight luminosity and vitamin E-rich repair" },
        { name: "Shea Butter", benefit: "Rich overnight moisturization for deeply soft skin" }
      ],
      full: "Butyrospermum Parkii (Shea) Butter, Sesamum Indicum (Black Sesame) Seed Oil, Argania Spinosa (Argan) Kernel Oil, Jasminum Sambac (Midnight Jasmine) Absolute, Tocopherol, Caprylic/Capric Triglyceride, Mica (CI 77000), BHT."
    },
    howToUse: "Apply generously to clean skin every evening before bed. Massage in long, sweeping strokes moving upward toward the heart — a technique inspired by Ayurvedic Abhyanga massage. The Midnight Jasmine fragrance will linger beautifully through the night. Apply extra to feet and wear socks for an intensive overnight heel treatment.",
    shades: null,
    sizes: [{ label: "200ml", ml: 200, price: 1799 }],
    skinType: ["dry", "combination", "all"],
    concerns: ["hydration"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 130,
    tags: ["body-butter", "jasmine", "ayurvedic", "night"]
  },
  {
    id: "SKU-034",
    slug: "sugar-rose-lip-body-scrub",
    name: "Sugar Rose Lip & Body Scrub",
    brand: "SiriSkin",
    category: "body",
    subcategory: "body scrubs",
    price: 1199,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 765,
    images: [
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A dual-use sugar scrub for lips and body with Rose Absolute, Jojoba Beads, and Honey for silky-smooth skin.",
    longDescription: "The most luxurious exfoliation ritual begins with the finest ingredients — and our Sugar Rose Lip & Body Scrub delivers a spa-grade scrubbing experience with fine sugar crystals, Jojoba Beads, and sustainably sourced Rose Absolute. This dual-use formula is gentle enough for the delicate lip area yet effective enough to resurface even the roughest body skin.\n\nRaw Honey acts as a humectant and mild AHA, softening skin during the exfoliation process so that what remains after rinsing is extraordinarily smooth. Coconut Oil and Sweet Almond Oil melt into the skin as you scrub, so moisturization occurs simultaneously with exfoliation — eliminating the need for a separate post-scrub moisturizer.\n\nUse on lips for a kissably smooth pout before applying lip products, or use head-to-toe in the shower for full-body radiance. The Rose Absolute fragrance creates an indulgent, floral shower ritual.",
    keyBenefits: [
      "Dual-use formula for both lips and body exfoliation",
      "Raw Honey provides gentle AHA exfoliation during scrubbing",
      "Coconut and Almond Oils moisturize simultaneously",
      "Fine sugar and Jojoba Beads for polished, smooth skin"
    ],
    ingredients: {
      hero: [
        { name: "Fine Sugar Crystals", benefit: "Gentle physical exfoliation that dissolves on sensitive skin" },
        { name: "Jojoba Beads (Simmondsia Chinensis)", benefit: "Round, non-micro-plastic beads for effective buffing" },
        { name: "Raw Honey", benefit: "Natural AHA and humectant for softening during exfoliation" },
        { name: "Rose Absolute (Rosa Damascena)", benefit: "Luxurious fragrance and skin-calming properties" }
      ],
      full: "Sucrose (Sugar), Cocos Nucifera (Coconut) Oil, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Mel (Honey), Jojoba Beads, Rosa Damascena (Rose) Absolute, Tocopherol, Citric Acid."
    },
    howToUse: "For lips: apply a small amount to lips and massage in circular motions for 30 seconds. Lick away or remove with a damp cloth. For body: apply to damp skin in the shower and massage in circular motions. The sugar dissolves naturally as you scrub. Rinse thoroughly. Use 2–3 times per week.",
    shades: null,
    sizes: [{ label: "150ml", ml: 150, price: 1199 }],
    skinType: ["all"],
    concerns: ["brightening", "hydration"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 195,
    tags: ["scrub", "exfoliant", "rose", "dual-use"]
  },
  {
    id: "SKU-035",
    slug: "saffron-veil-eau-de-parfum",
    name: "Saffron Veil Eau de Parfum 50ml",
    brand: "SiriSkin",
    category: "body",
    subcategory: "fragrance",
    price: 5999,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.9,
    reviewCount: 342,
    images: [
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
    ],
    badge: "Limited",
    shortDescription: "The signature SiriSkin fragrance — warm Saffron, 24K Gold, and Rose on a base of Sandalwood and Amber. A modern Indian luxury icon.",
    longDescription: "Saffron Veil is more than a fragrance — it is the olfactory signature of SiriSkin, the scent of Indian luxury reimagined for the global stage. Developed over three years in collaboration with master perfumers from Grasse, France, and Kannauj, India — the two fragrance capitals of the world — Saffron Veil captures the warm, golden essence of Indian beauty in its most sophisticated form.\n\nThe composition opens with a luminous accord of Saffron Absolute from Kashmir and fresh Pink Pepper, creating an immediately distinctive, warm spice opening. The heart unfolds into a bouquet of Rose Absolue de Grasse, Jasmine Sambac, and a proprietary 24K Gold accord — the latter a unique achievement that captures the metallic warmth of precious gold in olfactory form. The dry-down settles into a deeply sensual base of Mysore Sandalwood, Amber, and Cashmeran — a signature trail that lingers beautifully for 10–12 hours.\n\nBottled in a hand-poured, black crystalline flacon with a gold collar and ribbon, Saffron Veil is as beautiful on the vanity as it is on the skin.",
    keyBenefits: [
      "Kashmir Saffron and 24K Gold accord opening notes",
      "Rose Absolue de Grasse and Jasmine Sambac heart",
      "Mysore Sandalwood base for 10–12 hour longevity",
      "Hand-poured black crystal flacon — a collector's treasure"
    ],
    ingredients: {
      hero: [
        { name: "Kashmir Saffron Absolute", benefit: "World's most precious spice as a fragrance note" },
        { name: "24K Gold Accord (Proprietary)", benefit: "Unique metallic warmth capturing precious gold" },
        { name: "Rose Absolue de Grasse", benefit: "The world's finest rose fragrance material" },
        { name: "Mysore Sandalwood (Santalum Album)", benefit: "Luxurious Indian base with 12-hour lasting power" }
      ],
      full: "Alcohol Denat., Parfum (Fragrance), Aqua. Key notes: Saffron Absolute (Kashmir), 24K Gold Accord, Rosa Centifolia Absolue (Grasse), Jasminum Sambac Absolute, Pink Pepper, Mysore Santalum Album (Sandalwood), Amber, Cashmeran, Musk. Concentration: EDP 22%."
    },
    howToUse: "Spray onto pulse points — wrists, inner elbows, neck, behind knees and ears. Do not rub wrists together as this breaks down fragrance molecules. For maximum longevity, apply to moisturized skin or after SiriSkin Body Butter. Apply to hair for a fragrant trail. Store away from direct sunlight.",
    shades: null,
    sizes: [
      { label: "30ml", ml: 30, price: 3499 },
      { label: "50ml", ml: 50, price: 5999 }
    ],
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: true,
    stock: 50,
    tags: ["fragrance", "edp", "saffron", "luxury", "limited"]
  },
  {
    id: "SKU-036",
    slug: "midnight-jasmine-edp",
    name: "Midnight Jasmine EDP 50ml",
    brand: "SiriSkin",
    category: "body",
    subcategory: "fragrance",
    price: 5499,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.8,
    reviewCount: 234,
    images: [
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
    ],
    badge: null,
    shortDescription: "An intoxicating nocturnal floral — Jasmine Sambac, Tuberose, and Oud — India's most romantic flower captured in luxury.",
    longDescription: "Jasmine blooms only truly reveal their intoxicating depth after sunset — and our Midnight Jasmine EDP captures this magical olfactory truth in a bottle. This is a fragrance for evenings, for celebrations, for moments when you want to be unforgettable.\n\nThe opening is a burst of luminous Bergamot and white Magnolia that clears the air for the extraordinary heart to emerge: a triple-jasmine accord combining Jasmine Sambac Absolute from India, Egyptian Jasmine Grandiflorum, and synthetic Jasmone creates the most complex, multi-faceted jasmine fragrance imaginable. Tuberose adds a heady creamy richness that deepens the floral intensity.\n\nThe base is anchored by Indian Oud — rare, complex, woody, and deeply sensual — with White Musk and Vanilla creating a warm, enveloping foundation that makes this fragrance impossible to put down after the first encounter.",
    keyBenefits: [
      "Triple-jasmine accord — the most complex jasmine in perfumery",
      "Indian Oud base for extraordinary depth and longevity",
      "Tuberose heart for heady, unforgettable florals",
      "EDP concentration for 10–14 hour presence"
    ],
    ingredients: {
      hero: [
        { name: "Jasmine Sambac Absolute (India)", benefit: "The quintessential Indian jasmine at its most potent" },
        { name: "Indian Oud (Aquilaria Malaccensis)", benefit: "Rare, complex resinous wood for extraordinary depth" },
        { name: "Tuberose Absolute", benefit: "Heady, creamy floral richness in the heart" },
        { name: "Bergamot Top Note", benefit: "Luminous citrus opening that frames the florals" }
      ],
      full: "Alcohol Denat., Parfum (Fragrance), Aqua. Key notes: Bergamot, Magnolia, Jasmine Sambac Absolute, Jasmine Grandiflorum Absolute, Jasmone, Tuberose Absolute, Indian Oud, Sandalwood, White Musk, Vanilla. Concentration: EDP 20%."
    },
    howToUse: "Apply to pulse points 20–30 minutes before your evening begins to allow the fragrance to fully bloom. Layer with Midnight Jasmine Body Butter for the most immersive fragrant experience. For a subtle daytime wearing, spray once onto the chest only. Store in a cool, dark place away from humidity.",
    shades: null,
    sizes: [
      { label: "30ml", ml: 30, price: 3199 },
      { label: "50ml", ml: 50, price: 5499 }
    ],
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 65,
    tags: ["fragrance", "edp", "jasmine", "oud", "floral"]
  },
  {
    id: "SKU-037",
    slug: "gold-oud-edp",
    name: "Gold Oud EDP 50ml",
    brand: "SiriSkin",
    category: "body",
    subcategory: "fragrance",
    price: 6499,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.9,
    reviewCount: 187,
    images: [
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
    ],
    badge: "Limited",
    shortDescription: "A rare Indian Oud and 24K Gold fragrance — the most opulent scent in the SiriSkin collection. For those who demand the extraordinary.",
    longDescription: "Gold Oud is SiriSkin's most opulent creation — a fragrance for connoisseurs who understand that true luxury has no substitute. Featuring Indian Oud oil that takes over 40 years to form within the Aquilaria tree, this is one of the rarest and most expensive natural fragrance ingredients on earth. Combined with a 24K Gold accord that captures the metallic warmth of the precious metal in olfactory form, this fragrance is an ode to India's most treasured luxury traditions.\n\nThe composition is a masterclass in Oriental perfumery: the opening showcases the woody, complex Oud against a backdrop of Cardamom and Saffron. The heart reveals Rose and Incense — the two complements that make Oud truly sing. The dry-down is extraordinary: Amber, Ambergris, and a white Musk accord that creates an intimate, personal trail that seems to merge with the wearer's own skin.\n\nAvailable in limited batches twice a year due to the scarcity of natural Indian Oud. Each bottle is hand-numbered.",
    keyBenefits: [
      "40-year aged Indian Oud — the rarest fragrance ingredient",
      "24K Gold accord for unmatched opulent warmth",
      "Saffron and Rose heart for layered Indian luxury",
      "Hand-numbered limited edition with 14-hour longevity"
    ],
    ingredients: {
      hero: [
        { name: "Indian Oud Oil (40-year, Aquilaria)", benefit: "The rarest, most precious natural fragrance ingredient" },
        { name: "24K Gold Accord", benefit: "Proprietary metallic warmth at the fragrance's core" },
        { name: "Kashmir Saffron Absolute", benefit: "Warm spice opening alongside the Oud" },
        { name: "Ambergris Accord", benefit: "Intimate, skin-like trail that lasts 14+ hours" }
      ],
      full: "Alcohol Denat., Parfum (Fragrance), Aqua. Key notes: Cardamom, Saffron Absolute, 24K Gold Accord, Indian Oud Oil, Rose Absolue, Incense, Amber, Ambergris Accord, White Musk. Concentration: EDP 24%. Limited Edition."
    },
    howToUse: "Apply sparingly — this is an intense, powerful fragrance. One spray on the chest and one on the wrist is sufficient for most occasions. The fragrance evolves dramatically over 8 hours — experience the full olfactory journey before judging from the initial spray. Pairs extraordinarily with the Saffron Veil Body Butter.",
    shades: null,
    sizes: [{ label: "50ml", ml: 50, price: 6499 }],
    skinType: ["all"],
    concerns: [],
    isNew: false,
    isBestseller: false,
    isLimited: true,
    stock: 30,
    tags: ["fragrance", "oud", "gold", "limited", "luxury"]
  },
  {
    id: "SKU-038",
    slug: "rose-jasmine-hair-body-mist",
    name: "Rose & Jasmine Hair & Body Mist",
    brand: "SiriSkin",
    category: "body",
    subcategory: "mists",
    price: 1299,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 654,
    images: [
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A lightweight hair and body mist with Rose, Jasmine, and Hyaluronic Acid for all-day fragrance and hydration.",
    longDescription: "The most effortless way to scent both your skin and hair simultaneously, our Rose & Jasmine Hair & Body Mist delivers a delicate, lasting fragrance while actively conditioning both skin and hair. The alcohol-free formula is safe for all hair types — from keratin-treated to color-treated to natural — and won't dry out or damage strands.\n\nHyaluronic Acid provides a light layer of skin hydration with every spritz, while Argan Oil conditions hair without weighing it down. The fragrance accord — fresh Rose with rich Jasmine and a hint of White Musk — is lighter and more versatile than our EDP range, making it perfect for day-to-day wear or as a layering tool under more intense fragrances.\n\nSpray generously on hair, body, and even linens for a luxurious, all-day fragrant experience that travels with you.",
    keyBenefits: [
      "Alcohol-free formula safe for all hair types including color-treated",
      "Hyaluronic Acid provides light skin hydration with every spray",
      "Argan Oil conditions hair without weighing down",
      "Fresh Rose + Jasmine mist for all-day fragrance"
    ],
    ingredients: {
      hero: [
        { name: "Rosa Damascena (Rose) Water", benefit: "Toning, brightening mist base and primary fragrance" },
        { name: "Jasminum Grandiflorum Absolute", benefit: "Rich floral heart for lasting, sensual fragrance" },
        { name: "Sodium Hyaluronate", benefit: "Lightweight skin hydration with each spray" },
        { name: "Argan Oil (Argania Spinosa)", benefit: "Alcohol-free hair conditioning without residue" }
      ],
      full: "Aqua, Rosa Damascena Flower Water, Glycerin, Sodium Hyaluronate, Argania Spinosa (Argan) Kernel Oil, Jasminum Grandiflorum Absolute, Parfum (Rose + Musk Accord), Phenoxyethanol, Ethylhexylglycerin."
    },
    howToUse: "Spray liberally onto hair (focusing on mid-lengths and ends), body, and clothing from 20cm distance. Can be sprayed onto wrists and neck as a lighter alternative to EDP. Reapply throughout the day as desired. Safe for daily use on all hair types. Layer under SiriSkin EDP for a more complex, lasting scent experience.",
    shades: null,
    sizes: [{ label: "150ml", ml: 150, price: 1299 }],
    skinType: ["all"],
    concerns: ["hydration"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 175,
    tags: ["mist", "hair", "body", "rose", "jasmine"]
  },
  {
    id: "SKU-039",
    slug: "gold-hand-nail-cream",
    name: "Gold Hand & Nail Cream",
    brand: "SiriSkin",
    category: "body",
    subcategory: "hand creams",
    price: 999,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.7,
    reviewCount: 432,
    images: [
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A non-greasy hand cream with 24K Gold, Shea Butter, and Keratin to moisturize hands and strengthen nails.",
    longDescription: "Your hands deserve the same luxury as your face — and our Gold Hand & Nail Cream delivers a skincare experience for hands that rivals the most premium facial moisturizers. A 24K Gold-infused formula visibly brightens the backs of hands and reduces the appearance of age spots and veins, while Shea Butter and Glycerin provide intense, lasting hydration.\n\nA proprietary Nail Strengthening Complex featuring Hydrolyzed Keratin and Biotin is absorbed directly into the nail plate and cuticle area with each application, progressively strengthening brittle nails and moisturizing dry, damaged cuticles. With daily use, hands feel softer, look younger, and nails appear longer and healthier.\n\nThe formula absorbs completely within 2 minutes without any greasy or sticky film — making it practical for use throughout the day, even before typing or handling screens.",
    keyBenefits: [
      "24K Gold visibly brightens hands and reduces age spots",
      "Non-greasy Shea Butter formula absorbs in 2 minutes",
      "Hydrolyzed Keratin + Biotin strengthens brittle nails",
      "Moisturizes cuticles and prevents dry, ragged skin"
    ],
    ingredients: {
      hero: [
        { name: "24K Gold Micro-Particles", benefit: "Brightens backs of hands and reduces age spots" },
        { name: "Shea Butter + Glycerin", benefit: "Intense moisture with 2-minute non-greasy absorption" },
        { name: "Hydrolyzed Keratin", benefit: "Nail plate strengthening and cuticle repair" },
        { name: "Biotin (Vitamin B7)", benefit: "Promotes stronger, longer nail growth" }
      ],
      full: "Aqua, Glycerin, Butyrospermum Parkii (Shea) Butter, Aurum (24K Gold), Hydrolyzed Keratin, Biotin, Niacinamide (3%), Sodium Hyaluronate, Tocopherol, Panthenol, Allantoin, Carbomer, Phenoxyethanol."
    },
    howToUse: "Apply a small amount to the back and palm of each hand, massaging thoroughly. Press extra into nails and cuticle area. Reapply after each handwash and before bed. For an intensive nail treatment, apply generously and cover with cotton gloves overnight. Use daily.",
    shades: null,
    sizes: [{ label: "75ml", ml: 75, price: 999 }],
    skinType: ["all"],
    concerns: ["hydration", "anti-aging"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 145,
    tags: ["hand-cream", "nail", "gold", "keratin"]
  },
  {
    id: "SKU-040",
    slug: "turmeric-glow-body-scrub",
    name: "Turmeric Glow Body Scrub",
    brand: "SiriSkin",
    category: "body",
    subcategory: "body scrubs",
    price: 1399,
    compareAtPrice: null,
    currency: "INR",
    rating: 4.6,
    reviewCount: 543,
    images: [
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80"
    ],
    badge: null,
    shortDescription: "A golden Turmeric and Walnut Shell body scrub with Coconut Oil to exfoliate, brighten, and deeply nourish all skin types.",
    longDescription: "Inspired by the Haldi body ritual performed before Indian wedding ceremonies — where turmeric paste is applied all over the body to impart a bright, golden glow — our Turmeric Glow Body Scrub elevates this sacred tradition into an everyday luxury. Walnut Shell powder provides robust physical exfoliation that polishes away dull skin, while Kashmiri Turmeric delivers brightening and anti-inflammatory benefits that go far beyond what a standard scrub provides.\n\nCoconut Oil forms the moisturizing base, ensuring that exfoliated skin is immediately nourished after the dead cells are removed. Vitamin C adds brightening actives to the formula, making this scrub visibly effective for body hyperpigmentation, dark knees, elbows, and uneven skin tone.\n\nUse twice weekly for progressively brighter, smoother, more luminous body skin — the kind of glow that makes people ask what you've been doing differently.",
    keyBenefits: [
      "Walnut Shell powder polishes away dull skin effectively",
      "Kashmiri Turmeric brightens dark knees, elbows, and uneven tone",
      "Coconut Oil moisturizes immediately post-exfoliation",
      "Vitamin C amplifies brightening for all-over body radiance"
    ],
    ingredients: {
      hero: [
        { name: "Walnut Shell Powder (Juglans Regia)", benefit: "Effective physical exfoliation for body skin" },
        { name: "Kashmiri Turmeric (Curcuma Longa)", benefit: "Traditional brightening for all-over body luminosity" },
        { name: "Coconut Oil (Cocos Nucifera)", benefit: "Immediate post-exfoliation moisturization" },
        { name: "Vitamin C (Ascorbyl Glucoside)", benefit: "Brightening actives for hyperpigmentation" }
      ],
      full: "Cocos Nucifera (Coconut) Oil, Sucrose, Juglans Regia (Walnut) Shell Powder, Curcuma Longa (Turmeric) Root Powder, Ascorbyl Glucoside, Tocopherol, Parfum (Citrus + Turmeric), Citric Acid."
    },
    howToUse: "Apply to damp skin in the shower using circular, upward motions. Spend extra time on problem areas — knees, elbows, and feet. The Turmeric may temporarily tint light-toned skin slightly yellow — this fades quickly. Rinse thoroughly with warm water. Pat dry and apply body serum or butter immediately.",
    shades: null,
    sizes: [{ label: "200ml", ml: 200, price: 1399 }],
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening", "hydration"],
    isNew: false,
    isBestseller: false,
    isLimited: false,
    stock: 165,
    tags: ["scrub", "turmeric", "brightening", "exfoliant"]
  },

  // ─── KITS & BUNDLES ───
  {
    id: "SKU-041",
    slug: "starter-skin-ritual-kit",
    name: "The Starter Skin Ritual Kit",
    brand: "SiriSkin",
    category: "kits",
    subcategory: "kits",
    price: 3999,
    compareAtPrice: 5200,
    currency: "INR",
    rating: 4.8,
    reviewCount: 1243,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=800&q=80",
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80"
    ],
    badge: "Bestseller",
    shortDescription: "The complete 4-step SiriSkin morning ritual — Micellar Water, Toner, Vitamin C Serum, and SPF 50. Save 23%.",
    longDescription: "The Starter Skin Ritual Kit is the most intelligent way to begin your SiriSkin journey — a carefully curated 4-step morning routine that covers every fundamental skin concern: cleansing, toning, brightening, and protection. Assembled by our skincare experts, this kit eliminates decision fatigue while ensuring that every product in your routine is formulated to work in synergy with the others.\n\nThe kit includes full-size versions of our bestselling Rose Micellar Cleansing Water, Saffron Glow Toner Essence, Golden Glow Vitamin C Serum, and SPF 50 PA++++ Invisible Sunscreen Fluid — representing a complete brightening, protecting morning ritual designed for all skin types and all climates.\n\nAt ₹3,999 for products worth ₹5,200, this kit represents a 23% saving while delivering your complete morning ritual in a luxurious gift box. The perfect introduction to SiriSkin for yourself or as a thoughtful gift.",
    keyBenefits: [
      "Complete 4-step morning ritual in one box — zero gaps",
      "All bestselling formulas selected by our skincare experts",
      "Full-size products at 23% saving versus individual purchase",
      "Arrives in a luxurious gift box — perfect to give or receive"
    ],
    ingredients: {
      hero: [
        { name: "Rose Micellar Water", benefit: "Luxurious morning cleanse" },
        { name: "Saffron Toner Essence", benefit: "Brightening toning step" },
        { name: "Vitamin C Serum 20%", benefit: "Daily brightening protection" },
        { name: "SPF 50 PA++++ Sunscreen", benefit: "Complete UV protection" }
      ],
      full: "Includes: Rose Micellar Cleansing Water 200ml, Saffron Glow Toner Essence 150ml, Golden Glow Vitamin C Serum 30ml, SPF 50 PA++++ Invisible Sunscreen Fluid 50ml. See individual product ingredient lists."
    },
    howToUse: "Step 1 (AM): Cleanse with Micellar Water. Step 2: Apply Toner Essence to damp skin. Step 3: Apply 2–3 drops of Vitamin C Serum, pat in gently. Step 4: Finish with SPF 50 as the last step. Use this ritual every morning consistently for 4–8 weeks for transformative results.",
    shades: null,
    sizes: null,
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening", "anti-aging", "hydration"],
    isNew: false,
    isBestseller: true,
    isLimited: false,
    stock: 95,
    tags: ["kit", "starter", "ritual", "bundle", "gift"]
  },
  {
    id: "SKU-042",
    slug: "the-bridal-glow-set",
    name: "The Bridal Glow Set",
    brand: "SiriSkin",
    category: "kits",
    subcategory: "kits",
    price: 8999,
    compareAtPrice: 11500,
    currency: "INR",
    rating: 4.9,
    reviewCount: 432,
    images: [
      "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=800&q=80"
    ],
    badge: "Limited",
    shortDescription: "The ultimate pre-bridal skincare ritual — 5 hero products in a premium gold gift box for the most radiant skin of your life.",
    longDescription: "The Bridal Glow Set is SiriSkin's most prestigious gift — a complete pre-bridal skincare ritual designed to deliver the most radiant, luminous skin of a bride's life on her most important day. Assembled in a premium, hand-finished gold gift box with silk tissue lining and a personalized ribbon, this set makes the most extraordinary wedding gift imaginable.\n\nThe ritual includes five of our most powerful brightening and glow-enhancing formulas: Double Cleanse Balm for the most luxurious cleanse, Saffron Glow Toner Essence for daily brightening prep, Golden Glow Vitamin C Serum for clinical brightening, Blue Lotus Overnight Mask for extraordinary overnight recovery, and Squalane Glow Face Oil for lit-from-within luminosity. Used together for 4–8 weeks before a wedding, these products visibly transform skin tone, texture, and radiance.\n\nAvailable in limited quantities with a personalized message card included. The gold gift box alone is a keepsake.",
    keyBenefits: [
      "5 hero brightening products for a complete pre-bridal ritual",
      "Clinical brightening results in 4–8 weeks of consistent use",
      "Premium gold gift box with silk lining and personalized ribbon",
      "Curated by skincare experts specifically for pre-bridal radiance"
    ],
    ingredients: {
      hero: [
        { name: "Double Cleanse Balm 100ml", benefit: "Luxurious cleansing ritual" },
        { name: "Golden Glow Vitamin C Serum 50ml", benefit: "Clinical brightening" },
        { name: "Blue Lotus Overnight Mask 50ml", benefit: "Extraordinary overnight recovery" },
        { name: "Squalane Glow Face Oil 30ml", benefit: "Lit-from-within luminosity" }
      ],
      full: "Includes: Double Cleanse Balm 100ml, Saffron Glow Toner Essence 150ml, Golden Glow Vitamin C Serum 50ml, Blue Lotus Overnight Sleeping Mask 50ml, Squalane Glow Face Oil 30ml. Premium gold gift box included. See individual product ingredient lists."
    },
    howToUse: "Begin the Bridal Ritual 8 weeks before your wedding. Morning: Toner → Vitamin C Serum → SPF. Evening: Double Cleanse → Toner → Face Oil → Overnight Mask (3 nights/week). Week 1–2: Build skin tolerance. Week 3–6: Peak brightening phase. Week 7–8: Glow maintenance before the big day.",
    shades: null,
    sizes: null,
    skinType: ["dry", "oily", "combination", "all"],
    concerns: ["brightening", "anti-aging", "hydration"],
    isNew: false,
    isBestseller: false,
    isLimited: true,
    stock: 40,
    tags: ["kit", "bridal", "gift", "luxury", "limited"]
  }
];

module.exports = { mockProducts };


