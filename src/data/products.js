export const products = [
  {
    id: "aur-001",
    name: "L'Or Impérial Chronograph",
    price: 1850,
    discount: 10,
    rating: 4.9,
    reviewsCount: 124,
    description: "An elegant, masterfully crafted luxury timepiece featuring an 18k gold bezel, scratch-resistant sapphire crystal, and an Italian hand-stitched alligator leather strap. Designed for those who appreciate the poetry of precision.",
    colors: [
      { name: "Luxury Gold", hex: "#D4AF37" },
      { name: "Obsidian Black", hex: "#121212" },
      { name: "Sterling Silver", hex: "#E5E5E5" }
    ],
    sizes: ["One Size"],
    availability: "Low Stock",
    category: "Watches",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=800"
    ],
    features: [
      "Swiss Quartz Movement",
      "Water Resistant up to 50m",
      "Hand-polished 18K Gold Plated Case",
      "2-Year International Warranty"
    ],
    reviews: [
      {
        id: "rev-1",
        user: "Alexander V.",
        rating: 5,
        date: "May 12, 2026",
        verified: true,
        title: "Absolute Masterpiece",
        comment: "This timepiece is the epitome of understated luxury. The gold luster is warm and pairs perfectly with formal attire. The sweeping seconds hand is hypnotizing.",
        images: ["https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=150"]
      },
      {
        id: "rev-2",
        user: "Serena K.",
        rating: 4.8,
        date: "April 29, 2026",
        verified: true,
        title: "Stunning craftsmanship",
        comment: "Beautiful watch. It attracts compliments everywhere I go. My only minor critique is the leather strap is a bit stiff at first, but it softens up beautifully after a few days.",
        images: []
      }
    ]
  },
  {
    id: "aur-002",
    name: "Sartorial Cashmere Trench",
    price: 1200,
    discount: 0,
    rating: 4.8,
    reviewsCount: 89,
    description: "Tailored to perfection from a sumptuous double-faced cashmere and wool blend. This signature trench coat features a structured silhouette, draped lapels, and an adjustable waist belt for an elegant, modern fit.",
    colors: [
      { name: "Alabaster Beige", hex: "#E8DCC4" },
      { name: "Midnight Navy", hex: "#1D2A44" },
      { name: "Classic Charcoal", hex: "#36454F" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    availability: "In Stock",
    category: "Clothing",
    images: [
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=800"
    ],
    features: [
      "70% Wool, 30% Cashmere",
      "Satin-lined sleeves for smooth layering",
      "Tortoiseshell-patterned custom buttons",
      "Dry clean only"
    ],
    reviews: [
      {
        id: "rev-3",
        user: "Charlotte D.",
        rating: 5,
        date: "June 02, 2026",
        verified: true,
        title: "Unrivaled Softness",
        comment: "The quality of this trench is breathtaking. It is incredibly warm yet surprisingly lightweight. The cashmere drape is gorgeous. Truly an investment piece.",
        images: []
      }
    ]
  },
  {
    id: "aur-003",
    name: "Nero Monarch Leather Jacket",
    price: 950,
    discount: 15,
    rating: 4.7,
    reviewsCount: 142,
    description: "Crafted from ultra-soft, drum-dyed lambskin leather, this jacket blends a heritage biker silhouette with sleek, futuristic clean lines. Custom gold-toned hardware adds a touch of high-contrast rebellion.",
    colors: [
      { name: "Obsidian Black", hex: "#121212" },
      { name: "Chestnut Brown", hex: "#5C4033" }
    ],
    sizes: ["S", "M", "L", "XL"],
    availability: "In Stock",
    category: "Jackets",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800",
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?q=80&w=800"
    ],
    features: [
      "100% Full-Grain Lambskin Leather",
      "Custom YKK Gold Zippers",
      "Silk-blend inner lining",
      "Dual interior breast pockets"
    ],
    reviews: [
      {
        id: "rev-4",
        user: "Marcus G.",
        rating: 5,
        date: "May 20, 2026",
        verified: true,
        title: "Perfection in Leather",
        comment: "Fitted perfectly, the leather feels like butter. Smells amazing too! The gold accent zippers make it stand out without looking flashy.",
        images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=150"]
      }
    ]
  },
  {
    id: "aur-004",
    name: "Apex Elite Runners",
    price: 320,
    discount: 5,
    rating: 4.9,
    reviewsCount: 310,
    description: "Elevate your stride. Designed with a custom carbon-fiber launch plate and responsive nitrogen-infused foam, these trainers deliver unparalleled comfort encased in an ultra-sleek, breathable knit mesh.",
    colors: [
      { name: "Alabaster White", hex: "#FFFFFF" },
      { name: "Neon Citron", hex: "#D2E844" },
      { name: "Mono Black", hex: "#1A1A1A" }
    ],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    availability: "In Stock",
    category: "Sneakers",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800"
    ],
    features: [
      "Proprietary Carbon-Aerodynamic plate",
      "Dynamic adaptive knit upper",
      "Ortholite luxury memory-foam insole",
      "Eco-conscious recycled materials"
    ],
    reviews: []
  },
  {
    id: "aur-005",
    name: "Carrara Gold Sunglasses",
    price: 280,
    discount: 0,
    rating: 4.6,
    reviewsCount: 54,
    description: "An architectural marvel. These geometric sunglasses feature hand-polished acetate frames wrapped around a single continuous bar of 24k gold-plated titanium, fitted with polarized, gradient lenses.",
    colors: [
      { name: "Luxury Gold", hex: "#D4AF37" },
      { name: "Tortoise Shell", hex: "#4E3629" }
    ],
    sizes: ["One Size"],
    availability: "In Stock",
    category: "Sunglasses",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800"
    ],
    features: [
      "100% UVA/UVB Protection",
      "Japanese titanium structural frame",
      "Anti-reflective inner coating",
      "Includes premium leather storage case"
    ],
    reviews: []
  },
  {
    id: "aur-006",
    name: "Signature Saffiano Tote",
    price: 720,
    discount: 10,
    rating: 4.8,
    reviewsCount: 112,
    description: "An iconic accessory designed for structural elegance. Handcrafted from scratch-resistant Italian Saffiano leather, this bag boasts a spacious, suede-lined interior with dedicated slots for digital essentials.",
    colors: [
      { name: "Imperial Red", hex: "#A81E2E" },
      { name: "Camel Tan", hex: "#C59B76" },
      { name: "Nero Black", hex: "#0E0E0E" }
    ],
    sizes: ["Standard"],
    availability: "In Stock",
    category: "Bags",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800"
    ],
    features: [
      "Genuine Saffiano Leather",
      "Dual rolled leather top handles",
      "Protective metal feet at base",
      "Removable cross-body shoulder strap"
    ],
    reviews: []
  },
  {
    id: "aur-007",
    name: "Golden Oud Eau de Parfum",
    price: 245,
    discount: 0,
    rating: 4.9,
    reviewsCount: 198,
    description: "A mysterious, opulent fragrance that opens with sweet saffron and fresh cardamom, deepening into a heart of rich agarwood (oud) and Turkish rose, resting on a base of warm amber and sandalwood.",
    colors: [
      { name: "Liquid Gold", hex: "#E6C687" }
    ],
    sizes: ["50ml", "100ml"],
    availability: "In Stock",
    category: "Perfumes",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800"
    ],
    features: [
      "Highly concentrated Extrait de Parfum",
      "8+ Hours of sillage and longevity",
      "Handmade glass bottle with magnetic gold cap",
      "Top Notes: Saffron, Cardamom; Base Notes: Oud, Amber"
    ],
    reviews: []
  },
  {
    id: "aur-008",
    name: "Suede Chelsea Boots",
    price: 450,
    discount: 12,
    rating: 4.7,
    reviewsCount: 76,
    description: "The quintessential gentleman's boot. Made in Italy with premium calfskin suede, featuring elasticated side panels, a pull tab, and a durable Blake-stitched leather sole for all-day comfort.",
    colors: [
      { name: "Espresso Brown", hex: "#4A3B32" },
      { name: "Sand Beige", hex: "#D2C2B4" }
    ],
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
    availability: "In Stock",
    category: "Shoes",
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800"
    ],
    features: [
      "Premium Italian calf suede",
      "Full leather lining and footbed",
      "Elastic side gores for easy slip-on",
      "Blake construction soles"
    ],
    reviews: []
  },
  {
    id: "aur-009",
    name: "Minimalist Bifold Wallet",
    price: 150,
    discount: 0,
    rating: 4.8,
    reviewsCount: 63,
    description: "Engineered to be incredibly thin without compromising utility. Handcrafted from top-grain vegetable-tanned leather, it holds up to 8 cards and flat bills, incorporating RFID blocking security.",
    colors: [
      { name: "Mahogany Brown", hex: "#4B2D1F" },
      { name: "Stealth Black", hex: "#1C1C1C" }
    ],
    sizes: ["One Size"],
    availability: "In Stock",
    category: "Wallets",
    images: [
      "https://images.unsplash.com/photo-1627124765135-566b5ed51300?q=80&w=800",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800"
    ],
    features: [
      "Top-Grain Vegetable-Tanned Leather",
      "Integrated RFID protection",
      "4 quick-access card slots, 2 inner pockets",
      "Comes in custom gold-embossed presentation box"
    ],
    reviews: []
  },
  {
    id: "aur-010",
    name: "Atelier Heavyweight Hoodie",
    price: 220,
    discount: 10,
    rating: 4.9,
    reviewsCount: 154,
    description: "Crafted from 500GSM organic French terry cotton, this hoodie offers a structured, boxy drape. Designed with dropped shoulders, clean double-lined hood (no drawstrings), and discreet side-seam pockets.",
    colors: [
      { name: "Cream Oatmeal", hex: "#F3EFE9" },
      { name: "Washed Black", hex: "#2B2B2B" },
      { name: "Sage Green", hex: "#8A9A86" }
    ],
    sizes: ["S", "M", "L", "XL"],
    availability: "In Stock",
    category: "Hoodies",
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800"
    ],
    features: [
      "100% Organic Cotton French Terry",
      "Ultra-heavyweight 500GSM fabric",
      "Ribbed side-panels for natural movement",
      "Pre-shrunk to retain shape"
    ],
    reviews: []
  },
  {
    id: "aur-011",
    name: "Luxury Silk Knit Tee",
    price: 130,
    discount: 0,
    rating: 4.7,
    reviewsCount: 41,
    description: "Woven from a fine-gauge mulberry silk and cotton blend, this knit t-shirt offers a subtle sheen and lightweight thermal properties, bridging the gap between casual streetwear and formal tailoring.",
    colors: [
      { name: "Pure White", hex: "#FDFDFD" },
      { name: "Stealth Black", hex: "#1A1A1A" },
      { name: "Champagne Gold", hex: "#DFD2BE" }
    ],
    sizes: ["S", "M", "L", "XL"],
    availability: "In Stock",
    category: "T-Shirts",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800"
    ],
    features: [
      "55% Mulberry Silk, 45% Organic Cotton",
      "Fine-gauge breathable ribbing",
      "Tailored luxury collar stitching",
      "Dry clean recommended"
    ],
    reviews: []
  },
  {
    id: "aur-012",
    name: "Sculpted Gold Signet Ring",
    price: 340,
    discount: 15,
    rating: 4.8,
    reviewsCount: 38,
    description: "A bold, modern interpretation of a classic heirloom. Solidly cast in recycled sterling silver and thick-plated with 24k yellow gold, featuring a flat brushed top face for custom engravings.",
    colors: [
      { name: "24K Gold Plated", hex: "#D4AF37" },
      { name: "Sterling Silver", hex: "#C0C0C0" }
    ],
    sizes: ["7", "8", "9", "10", "11"],
    availability: "Low Stock",
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1624222247344-550fb8ecf7db?q=80&w=800",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800"
    ],
    features: [
      "Solid recycled 925 sterling silver base",
      "3-micron 24K gold vermeil plating",
      "Comfort-fit inner band",
      "Includes velvet pouch and certificate of authenticity"
    ],
    reviews: []
  }
];
