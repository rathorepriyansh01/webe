export const products = [
  {
    id: 1,
    name: "Aero Luxe Gold Watch",
    price: 1250,
    discount: 10,
    rating: 4.9,
    reviewsCount: 128,
    category: "Watches",
    description: "Indulge in timeless elegance with the Aero Luxe Gold Watch. Meticulously crafted with an 18-karat gold-plated casing and an Italian leather strap, this masterpiece is water-resistant up to 50 meters and features a sophisticated tourbillon movement. Designed for those who value luxury in every second.",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#D4AF37", "#000000", "#C0C0C0"],
    colorNames: ["Luxury Gold", "Obsidian Black", "Classic Silver"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: [
      {
        id: 1,
        user: "Alexander V.",
        rating: 5,
        comment: "Absolutely breathtaking craftsmanship. The gold finish is deep and rich. A perfect addition to my collection.",
        date: "2026-05-10",
        verified: true,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
      },
      {
        id: 2,
        user: "Sophia M.",
        rating: 4.8,
        comment: "Beautiful face and very comfortable strap. Took a couple of days to break in the leather, but it feels like custom fit now.",
        date: "2026-06-01",
        verified: true
      }
    ]
  },
  {
    id: 2,
    name: "Chrono Titan Matte Watch",
    price: 980,
    discount: 5,
    rating: 4.8,
    reviewsCount: 64,
    category: "Watches",
    description: "The Chrono Titan Watch combines aviation-grade titanium with a brushed slate finish. Offering a high-precision mechanical stopwatch chronograph, super-luminova hands, and a heavy rubber deployment band built for active refinement.",
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#1F2937", "#111827"],
    colorNames: ["Titanium Gray", "Matte Charcoal"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 3,
    name: "Monarch Velvet Blazer",
    price: 680,
    discount: 0,
    rating: 4.8,
    reviewsCount: 94,
    category: "Jackets",
    description: "The Monarch Velvet Blazer redefined modern tailoring. Boasting a deep navy Italian velvet pile with silk-satin peak lapels, it offers a slim silhouette that ensures a commanding presence at any high-profile gathering.",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#0A1128", "#121212", "#4A0E17"],
    colorNames: ["Midnight Navy", "Charcoal Black", "Burgundy Velvet"],
    sizes: ["S", "M", "L", "XL"],
    availability: "Low Stock",
    reviews: [
      {
        id: 1,
        user: "Charles D.",
        rating: 5,
        comment: "Fit is perfect right off the hanger. The velvet has a gorgeous luster under evening lighting.",
        date: "2026-04-18",
        verified: true
      }
    ]
  },
  {
    id: 4,
    name: "Atelier Leather Biker Jacket",
    price: 850,
    discount: 15,
    rating: 4.9,
    reviewsCount: 42,
    category: "Jackets",
    description: "Crafted from oiled, heavy-grain lambskin leather, this asymmetrical biker jacket features gold-tone zippers, adjustable side buckles, and a red quilted lining that represents raw luxury and rebellious class.",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#121212", "#3F2314"],
    colorNames: ["Onyx Black", "Vintage Mahogany"],
    sizes: ["XS", "S", "M", "L", "XL"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 5,
    name: "Nova Prime Sneakers",
    price: 340,
    discount: 15,
    rating: 4.7,
    reviewsCount: 245,
    category: "Sneakers",
    description: "Engineered for style, the Nova Prime Sneakers utilize premium calfskin leather overlaid on a responsive, aerodynamic micro-mesh chassis. Fitted with gold-tipped aglets and a signature traction-designed outer sole.",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#FFFFFF", "#000000"],
    colorNames: ["Optic White", "Triple Black"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    availability: "In Stock",
    reviews: [
      {
        id: 1,
        user: "Marcus K.",
        rating: 5,
        comment: "Unmatched comfort. They look even cleaner in person, and the gold details are brilliant.",
        date: "2026-05-24",
        verified: true
      }
    ]
  },
  {
    id: 6,
    name: "Lunar Runner Aero Sneakers",
    price: 295,
    discount: 0,
    rating: 4.6,
    reviewsCount: 110,
    category: "Sneakers",
    description: "Featuring a translucent knit fabric upper and lightweight nitrogen-infused cushioning, the Lunar Runner Aero sneakers are designed for maximum responsiveness. Perfect for active wear and streetwear couture.",
    images: [
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#E5E7EB", "#EF4444", "#3B82F6"],
    colorNames: ["Slate White", "Racing Red", "Electric Blue"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 7,
    name: "Classic Saffiano Leather Wallet",
    price: 210,
    discount: 5,
    rating: 4.9,
    reviewsCount: 89,
    category: "Wallets",
    description: "Meticulously crafted from cross-grained Saffiano calfskin, this bi-fold wallet features eight dedicated card slots, a lined bill compartment, and RFID protection, bound by hand-painted raw edges.",
    images: [
      "https://images.unsplash.com/photo-1627124765135-5657d47340ad?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601342656910-ecb85149e8a7?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#000000", "#4A3B32", "#1F2937"],
    colorNames: ["Matte Black", "Tobacco Brown", "Slate Blue"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 8,
    name: "Minimalist Gold Card Holder",
    price: 140,
    discount: 0,
    rating: 4.8,
    reviewsCount: 37,
    category: "Wallets",
    description: "A card holder built from anodized aerospace-grade gold titanium plates wrapped in fine full-grain leather. Sleek profile with a built-in money strap and quick-access card slide trigger.",
    images: [
      "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1627124765135-5657d47340ad?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#D4AF37", "#000000"],
    colorNames: ["Luxury Gold", "Obsidian Black"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 9,
    name: "Eclipse Acetate Sunglasses",
    price: 280,
    discount: 0,
    rating: 4.6,
    reviewsCount: 67,
    category: "Sunglasses",
    description: "Sculpted from premium Japanese acetate, the Eclipse features gold-tone metal reinforcement throughout, equipped with 100% UVA/UVB protective dark-tinted polarized lenses for sharp outdoor vision.",
    images: [
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#000000", "#A8A29E"],
    colorNames: ["Midnight Obsidian", "Crystal Amber"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 10,
    name: "Signature Aviator Gold",
    price: 320,
    discount: 10,
    rating: 4.8,
    reviewsCount: 52,
    category: "Sunglasses",
    description: "Classic aviator shape defined with premium triple-plated 18k gold frames, dual brow bar styling, and custom gradient polarized lenses, capturing vintage aviation grandeur.",
    images: [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#D4AF37", "#C0C0C0"],
    colorNames: ["Aura Gold", "Sterling Silver"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 11,
    name: "L'Ambre Imperial Perfume",
    price: 195,
    discount: 10,
    rating: 4.9,
    reviewsCount: 154,
    category: "Perfumes",
    description: "An opulent fragrance that opens with vibrant notes of saffron and black pepper, drifting into a heart of velvet rose and settling on a warm base of rare ambergris, organic cedarwood, and Madagascar vanilla.",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#F59E0B"],
    colorNames: ["Amber Nectar"],
    sizes: ["50ml", "100ml"],
    availability: "In Stock",
    reviews: [
      {
        id: 1,
        user: "Juliet R.",
        rating: 5,
        comment: "This has become my signature scent. It lasts all day and leaves a beautiful luxury sillage.",
        date: "2026-05-29",
        verified: true
      }
    ]
  },
  {
    id: 12,
    name: "Oud Nuit Absolute Perfume",
    price: 245,
    discount: 0,
    rating: 5.0,
    reviewsCount: 48,
    category: "Perfumes",
    description: "A mysterious, heavy evening fragrance. Deep smoky oud blends with sweet black cherry, leather notes, and warm tonka bean, bottled in a hand-cut black crystal atomizer.",
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#000000"],
    colorNames: ["Oud Obsidian"],
    sizes: ["100ml"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 13,
    name: "Oxford Calfskin Dress Shoes",
    price: 490,
    discount: 0,
    rating: 4.8,
    reviewsCount: 72,
    category: "Shoes",
    description: "Crafted from hand-burnished European calfskin, this classic Oxford silhouette features a Goodyear-welted leather sole and premium leather lining, optimizing comfort, style, and lifetime durability.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#3F2314", "#000000"],
    colorNames: ["Chestnut Brown", "Gloss Onyx"],
    sizes: ["40", "41", "42", "43", "44"],
    availability: "Low Stock",
    reviews: []
  },
  {
    id: 14,
    name: "Suede Tassel Loafers",
    price: 410,
    discount: 10,
    rating: 4.7,
    reviewsCount: 51,
    category: "Shoes",
    description: "Perfect for smart-casual tailoring, these loafers are cut from water-resistant split suede leather. Decorated with braided tassels and stitched detailing on flexible rubber soles.",
    images: [
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#A855F7", "#B45309"],
    colorNames: ["Royal Purple Suede", "Cognac Suede"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 15,
    name: "Minimalist Linen T-Shirt",
    price: 95,
    discount: 5,
    rating: 4.5,
    reviewsCount: 112,
    category: "T-Shirts",
    description: "Tailored from an organic linen and long-staple cotton blend, this lightweight crewneck features a subtle tailored fit and drop shoulders, delivering effortless luxury for warmer seasons.",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#F3F4F6", "#374151", "#78716C"],
    colorNames: ["Raw Linen", "Slate Gray", "Oasis Sand"],
    sizes: ["S", "M", "L", "XL"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 16,
    name: "Luxury Silk Blend Crewneck",
    price: 150,
    discount: 0,
    rating: 4.8,
    reviewsCount: 31,
    category: "T-Shirts",
    description: "Indulge in absolute softness. A blend of 70% long-staple mulberry silk and 30% fine merino wool, tailored with side slits and flat-lock seams. Holds drape beautifully.",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#FFFFFF", "#000000", "#1E3A8A"],
    colorNames: ["Classic White", "Midnight Black", "Royal Navy"],
    sizes: ["S", "M", "L", "XL"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 17,
    name: "Heritage Cashmere Hoodie",
    price: 320,
    discount: 0,
    rating: 4.9,
    reviewsCount: 143,
    category: "Hoodies",
    description: "Knit from ultra-soft 100% Mongolian cashmere, this luxury hoodie features gold-plated hardware, a double-layered hood, and rib-knit cuffs, offering unparalleled warmth and texture.",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#E5E7EB", "#1F2937"],
    colorNames: ["Heather Gray", "Ink Blue"],
    sizes: ["S", "M", "L", "XL"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 18,
    name: "Premium Loopback Hoodie",
    price: 185,
    discount: 10,
    rating: 4.6,
    reviewsCount: 76,
    category: "Hoodies",
    description: "Crafted from heavy 450GSM loopback organic cotton. Fitted with a clean kangaroo pocket, custom gold metal tip drawstrings, and oversized slouch shoulders for active luxury lounging.",
    images: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1609709295948-17d77597b9a1?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#121212", "#FFFFFF"],
    colorNames: ["Obsidian", "Pearl White"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 19,
    name: "Sovereign Leather Duffle Bag",
    price: 890,
    discount: 20,
    rating: 5.0,
    reviewsCount: 56,
    category: "Bags",
    description: "The Sovereign Duffle is an iconic travel companion. Sculpted from premium full-grain pebble leather, it boasts double reinforced top handles, a detachable shoulder strap, gold hardware, and a fully lined suede interior.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#1A0C00", "#000000"],
    colorNames: ["Cognac Brown", "Pitch Black"],
    sizes: ["One Size"],
    availability: "Low Stock",
    reviews: [
      {
        id: 1,
        user: "Arthur H.",
        rating: 5,
        comment: "Excellent travel bag. The leather smells divine, and it fits easily in overhead compartments.",
        date: "2026-06-03",
        verified: true
      }
    ]
  },
  {
    id: 20,
    name: "Signature Leather Tote",
    price: 520,
    discount: 0,
    rating: 4.8,
    reviewsCount: 29,
    category: "Bags",
    description: "An elegant, structural tote bag crafted from structured saffiano leather. Designed with a zippered center compartment, protective gold feet, and long shoulder straps for everyday workplace refinement.",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#B45309", "#000000"],
    colorNames: ["Chestnut", "Classic Black"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 21,
    name: "Mulberry Silk Scarf",
    price: 180,
    discount: 0,
    rating: 4.7,
    reviewsCount: 42,
    category: "Accessories",
    description: "Woven in Italy from 100% organic mulberry silk, this scarf features a hand-rolled hem and a mesmerizing geometric print in muted gold and deep navy tones, adding instant panache to any outfit.",
    images: [
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#0F172A", "#D4AF37"],
    colorNames: ["Deep Indigo", "Warm Gold"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 22,
    name: "Gold Chain Link Bracelet",
    price: 450,
    discount: 5,
    rating: 4.9,
    reviewsCount: 19,
    category: "Accessories",
    description: "Handmade chunky chain link bracelet, crafted from solid 14-karat yellow gold with a custom safety clasp engraving. Elevates any tailoring effortlessly.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611085583191-a3b1a30a5a40?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#D4AF37"],
    colorNames: ["Solid Gold"],
    sizes: ["S", "M", "L"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 23,
    name: "Luxury Silk Blend Trousers",
    price: 290,
    discount: 10,
    rating: 4.6,
    reviewsCount: 78,
    category: "Clothing",
    description: "These premium trousers combine heavy-drape silk with organic virgin wool, resulting in a trouser that falls beautifully and stays wrinkle-resistant throughout long events.",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#111827", "#F9FAFB"],
    colorNames: ["Midnight Black", "Alabaster White"],
    sizes: ["30", "32", "34", "36"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 24,
    name: "Cashmere Knit Dress",
    price: 540,
    discount: 0,
    rating: 4.9,
    reviewsCount: 22,
    category: "Clothing",
    description: "An elegant, long-sleeve maxi knit dress made from pure ribbed Mongolian cashmere. Hugs contours beautifully, featuring a mock neck and side leg slits for modern sophistication.",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#78716C", "#121212"],
    colorNames: ["Oatmeal Melange", "Noir Carbon"],
    sizes: ["XS", "S", "M", "L"],
    availability: "Low Stock",
    reviews: []
  },
  {
    id: 25,
    name: "Silk Pocket Square Set",
    price: 85,
    discount: 0,
    rating: 4.8,
    reviewsCount: 12,
    category: "Accessories",
    description: "Upgrade your blazer with a triple set of mulberry silk pocket squares. Hand-rolled hems and three classic patterns: paisley gold, pure white, and midnight navy polka dots.",
    images: [
      "https://images.unsplash.com/photo-1598530029337-44c2f259cbd2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#FFFFFF", "#0F172A", "#D4AF37"],
    colorNames: ["Pure Alabaster", "Deep Indigo", "Warm Gold"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 26,
    name: "Atelier Rose Gold Watch",
    price: 1100,
    discount: 15,
    rating: 4.9,
    reviewsCount: 39,
    category: "Watches",
    description: "An elegant slim dress watch featuring a solid 18k rose gold case, minimalist white dial, and a black alligator-pattern leather strap. Elegant and low-profile.",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#FCA5A5", "#000000"],
    colorNames: ["Rose Gold", "Onyx Black Strap"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 27,
    name: "Aviator Classic Acetate",
    price: 295,
    discount: 0,
    rating: 4.7,
    reviewsCount: 22,
    category: "Sunglasses",
    description: "A bold frame sunglasses made from thick polished black acetate, complete with dark olive polarized Carl Zeiss lenses and core-wire temple engraving.",
    images: [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#000000", "#78350F"],
    colorNames: ["Glossy Black", "Tortoise Shell"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 28,
    name: "Bergamote Chic Cologne",
    price: 185,
    discount: 5,
    rating: 4.8,
    reviewsCount: 61,
    category: "Perfumes",
    description: "A fresh citrus splash opening with organic Calabrian bergamot and neroli, drifting into white musk and ocean breeze notes for clean daily luxury.",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#10B981"],
    colorNames: ["Citrus Verde"],
    sizes: ["50ml", "100ml"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 29,
    name: "Double Monk Strap Dress Shoes",
    price: 520,
    discount: 0,
    rating: 4.9,
    reviewsCount: 45,
    category: "Shoes",
    description: "Elegant double monk straps in dark brown hand-painted museum calfskin, fitted with gold-plated buckles and a classic stacked leather sole.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#451A03", "#000000"],
    colorNames: ["Museum Brown", "Gloss Black"],
    sizes: ["40", "41", "42", "43", "44"],
    availability: "Low Stock",
    reviews: []
  },
  {
    id: 30,
    name: "Soft Nappa Leather Clutch",
    price: 450,
    discount: 10,
    rating: 4.8,
    reviewsCount: 20,
    category: "Bags",
    description: "A cloud-like clutch handbag crafted from pleated Italian nappa leather, secured with a magnetic frame closure and an optional gold chain strap.",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#F5E0C3", "#000000"],
    colorNames: ["Buttercream Cream", "Noir Shadow"],
    sizes: ["One Size"],
    availability: "In Stock",
    reviews: []
  },
  {
    id: 31,
    name: "Virgin Wool Overcoat",
    price: 790,
    discount: 0,
    rating: 5.0,
    reviewsCount: 16,
    category: "Clothing",
    description: "A double-breasted tailored overcoat made from heavy-weight organic virgin wool. Fully lined with cupro, featuring horn buttons and structured shoulders.",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#78350F", "#1F2937"],
    colorNames: ["Camel Wool", "Navy Insured"],
    sizes: ["S", "M", "L", "XL"],
    availability: "Low Stock",
    reviews: []
  },
  {
    id: 32,
    name: "High-Top Obsidian Sneaker",
    price: 380,
    discount: 5,
    rating: 4.8,
    reviewsCount: 28,
    category: "Sneakers",
    description: "Padded high-top sneakers cut from matte black full-grain leather, fitted with a heavy rubber white sole, gold eyelets, and raw cotton laces.",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    colors: ["#121212"],
    colorNames: ["Carbon Obsidian"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    availability: "In Stock",
    reviews: []
  }
];
