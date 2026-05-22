import { MenuItem, AccessoryItem, StoreLocation, ReviewItem, OfferItem } from './types';

export const FOOD_ITEMS: MenuItem[] = [
  {
    id: "f1",
    name: "Truffle Glaze wild Linguine",
    description: "Sautéed exotic forest mushrooms tossed in a luxurious black truffle butter, finished with freshly grated dry Parmigiano and fresh microgreens.",
    price: 249,
    originalPrice: 750,
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1621996346565-e3bb64e4b2fc?auto=format&fit=crop&q=80&w=800",
    category: "trending",
    isInstagrammableSpotlight: true,
    ingredients: ["Truffle Paste", "Handmade Pasta", "Shimeji Mushrooms", "Parmigiano-Reggiano", "Sage Glow Oils"],
    calories: 420
  },
  {
    id: "f2",
    name: "Gold Leaf Double Smash Burger",
    description: "Two crispy beef or premium plant-based patties, melting mature English cheddar, signature smoke garlic sauce, topped with edible 24k gold leaf flakes.",
    price: 299,
    originalPrice: 890,
    rating: 4.8,
    reviewsCount: 204,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    category: "trending",
    isInstagrammableSpotlight: true,
    ingredients: ["Edible Gold Flakes", "Aged Smoked Patty", "Sourdough Brioche", "Veloura Secret Sauce"],
    calories: 640
  },
  {
    id: "f3",
    name: "Burrata & Hot Honey Crisp Pizza",
    description: "A charred artisan sourdough crust, fresh organic sweet cream burrata, spicy Calabrian oil, toasted basil, and generous drizzles of home-infused chilli hot honey.",
    price: 279,
    originalPrice: 680,
    rating: 5.0,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    category: "trending",
    isInstagrammableSpotlight: true,
    ingredients: ["Sourdough Base", "Creamy Burrata", "Calabrian Peppers", "Hot Chilli Honey", "Basil Crisp"],
    calories: 550
  },
  {
    id: "f4",
    name: "Crispy Avocado & Caviar Bites",
    description: "Crispy panko-encrusted high-grade Hass avocado slices, lime zest, whipped cream cheese, crowned with sustainable black caviar imitation pearls.",
    price: 199,
    originalPrice: 480,
    rating: 4.7,
    reviewsCount: 98,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
    category: "combos",
    isInstagrammableSpotlight: false,
    ingredients: ["Hass Avocado", "Panko Shell", "Whipped Cream Cheese", "Artisanal Black Pearls"],
    calories: 290
  },
  {
    id: "f5",
    name: "Charcoal Matcha Glow Ice Cream",
    description: "Visually striking black active charcoal soft serve swirled with Kyoto ceremonial-grade matcha cream, presented in a black waffle crust with gold dustings.",
    price: 149,
    originalPrice: 350,
    rating: 4.9,
    reviewsCount: 185,
    image: "https://images.unsplash.com/photo-1501443762594-e2ad01eb3752?auto=format&fit=crop&q=80&w=800",
    category: "desserts",
    ingredients: ["Kyoto Matcha", "Activated Black Charcoal", "Waffle cone", "Glimmer Gold Dust"],
    calories: 220
  },
  {
    id: "f6",
    name: "Rose Quartz Botanical Elixir",
    description: "A signature floral mocktail crafted with pressed wild rose hydrosol, lychee reduction, sparkling pink tonic, and a floating gold-dusted flower ice cube.",
    price: 129,
    originalPrice: 320,
    rating: 4.8,
    reviewsCount: 220,
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800",
    category: "all",
    ingredients: ["Pressed Rose Petals", "Lychee Nectar", "Carbonated Bitter Tonic", "Shimmer Ice"],
    calories: 95
  }
];

export const SHOP_ITEMS: AccessoryItem[] = [
  {
    id: "s1",
    name: "Celestial Gold Aura Ring",
    description: "A finely molded stainless steel ring plated with premium 18k yellow gold, featuring intricate constellation-inspired star engravings and an orbital micro-gem.",
    price: 899,
    originalPrice: 2499,
    rating: 4.9,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
    category: "rings",
    isHandmade: true,
    material: "18k Yellow Gold Plated, Stainless Steel"
  },
  {
    id: "s2",
    name: "Lunar Silver Heavy Band",
    description: "A heavy, raw-textured organic sterling silver band. Individually hammer-forged by local handcraft artists to ensure a completely unique surface finish.",
    price: 999,
    originalPrice: 2999,
    rating: 4.8,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    category: "rings",
    isHandmade: true,
    material: "925 Oxide Hammered Silver"
  },
  {
    id: "s3",
    name: "Minimalist Sculptural Cuff",
    description: "Fluid architectural lines wrap elegantly around the wrist. Highly durable, hypo-allergenic base with a flawless glowing titanium plating.",
    price: 599,
    originalPrice: 1999,
    rating: 4.7,
    reviewsCount: 74,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
    category: "jewelry",
    isHandmade: false,
    material: "Polished Titanium Plated Alloy"
  },
  {
    id: "s4",
    name: "Midnight Velvet Soy Wax Candle",
    description: "Curated dark violet concrete hand-poured candle infused with luxurious aromatic extracts of roasted oud, pipe tobacco, and rich cream vanilla.",
    price: 450,
    originalPrice: 1200,
    rating: 5.0,
    reviewsCount: 147,
    image: "https://images.unsplash.com/photo-1602872030219-cdebb0f4e2f2?auto=format&fit=crop&q=80&w=800",
    category: "candles",
    isHandmade: true,
    material: "Sustainable Soy Wax, Essential Oils, Reusable concrete vessel"
  },
  {
    id: "s5",
    name: "Santal Glow Pocket Spray",
    description: "An ultra-sleek matte black atomiser filled with woodsy base notes of Australian sandalwood, cardamom, Papyrus reed, and smooth raw leather traces.",
    price: 399,
    originalPrice: 1100,
    rating: 4.8,
    reviewsCount: 63,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800",
    category: "lifestyle",
    isHandmade: false,
    material: "Pure botanical extracts, Sleek glass-aluminum case"
  },
  {
    id: "s6",
    name: "Amber Resin Decorative Obelisk",
    description: "A geometric, hand-cast polished resin block encapsulating gold flakes and raw amber nuggets. Perfect minimalist paperweight or coffee table focal.",
    price: 790,
    originalPrice: 2200,
    rating: 4.9,
    reviewsCount: 41,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800",
    category: "lifestyle",
    isHandmade: true,
    material: "Optical Casting Resin, Pure Amber Flakes"
  }
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "loc1",
    city: "Mumbai",
    branchName: "The Bandra glasshouse",
    address: "Sea Mist Heights, Carter Road, Bandra West, Mumbai, MH - 400050",
    hours: "11:00 AM - 1:00 AM Daily",
    attraction: "Features 360-degree reflective sea vistas, dynamic warm glowing overhead rings, and an custom photo-aesthetic velvet swing.",
    tagline: "Sea Vistas & Amber Moons",
    mapX: 28,
    mapY: 62,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
    instagramVibeImg: "https://images.unsplash.com/photo-1485686531765-ba63b07845a7?auto=format&fit=crop&q=80&w=800",
    instagramHandle: "@veloura.bandra",
    status: "Open Now"
  },
  {
    id: "loc2",
    city: "Bengaluru",
    branchName: "The Indiranagar Arch",
    address: "80 Feet Road, HAL Stage II, Indiranagar, Bengaluru, KA - 560038",
    hours: "12:00 PM - Midnight Daily",
    attraction: "A breathtaking brutalist concrete arch patio with gold-rimmed warm lanterns, lush neon monsteras, and an infinity water mirror.",
    tagline: "Monstera Neon Lanterns",
    mapX: 42,
    mapY: 79,
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
    instagramVibeImg: "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&q=80&w=800",
    instagramHandle: "@veloura.blru",
    status: "Fast Filling"
  },
  {
    id: "loc3",
    city: "New Delhi",
    branchName: "The Cyber Hub Vault",
    address: "DLF Cyber City, Phase 2, Gurugram, NCR - 122002",
    hours: "11:00 AM - 2:00 AM Daily",
    attraction: "Fully soundproofed luxurious dark vault theme. Backlit whiskey glows, warm leather modular seating, and custom projection-mapped ambient tables.",
    tagline: "Soundproof Midnight Vault",
    mapX: 34,
    mapY: 31,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    instagramVibeImg: "https://images.unsplash.com/photo-1574096079513-d8259312b7a3?auto=format&fit=crop&q=80&w=800",
    instagramHandle: "@veloura.delhiglow",
    status: "Exclusive Event"
  }
];

export const TESTIMONIALS: ReviewItem[] = [
  {
    id: "r1",
    name: "Ayesha Khan",
    handle: "@ayeshak_stg",
    text: "Finally, a spot in Bandra that looks and feels like a million bucks but serves amazing Burrata pizza for literally 279 Rupees! Legit cheat-code for broke aesthetic lovers.",
    rating: 5,
    profileImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    platform: "instagram",
    date: "1 day ago"
  },
  {
    id: "r2",
    name: "Rohan Advani",
    handle: "@rohan_advan",
    text: "The heavy silver lunar band feels heavy, raw and real. Pair it with the double gold smash burger under ₹299, and the lighting is perfect for tiktok reels. A complete gamechanger.",
    rating: 5,
    profileImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    platform: "tiktok",
    date: "3 days ago"
  },
  {
    id: "r3",
    name: "Ananya Deshmukh",
    handle: "@ananya_minimal",
    text: "I bought the celestial gold ring and came for their charcoal matcha glow cone. The candle soy wax smell was already in the air, creating the ultimate luxurious vibe.",
    rating: 4.8,
    profileImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    platform: "instagram",
    date: "1 week ago"
  },
  {
    id: "r4",
    name: "Vikram Malhotra",
    handle: "@vikram_mal",
    text: "Amazing combination of custom lifestyle design and fast dining. We reserved tables for our team party under very budget-friendly rates. Highly recommended!",
    rating: 5,
    profileImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    platform: "google",
    date: "2 weeks ago"
  }
];

export const SPECIAL_OFFERS: OfferItem[] = [
  {
    id: "o1",
    title: "Golden Hour Match",
    subtitle: "Get free custom Rose Quartz Botanicals on bills above ₹499.",
    code: "GOLDENHOURS",
    discount: "FREE MOCKTAIL",
    tag: "HAPPY HOUR: 4PM - 7PM",
    expiresIn: "DAILY SPECIAL"
  },
  {
    id: "o2",
    title: "Double Social Combo",
    subtitle: "Get 2 Gold Smash Burgers + Signature Pizza + 2 Matcha Cones at a shocking budget bundle.",
    code: "VELOURACOMBO",
    discount: "Flat ₹210 OFF",
    tag: "TRENDING COMBO",
    expiresIn: "LIMITED SLOTS"
  },
  {
    id: "o3",
    title: "Student Gold Pass",
    subtitle: "Verify your social profile or student card to get direct flat discounts on rings and cafes.",
    code: "STUDENTGOLD",
    discount: "EXTRA 15% OFF",
    tag: "ACCREDITED UNIQUE",
    expiresIn: "ONGOING PERK"
  }
];
