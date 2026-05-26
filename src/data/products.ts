import type { Product } from "@/types";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const products: Product[] = [
  {
    id: "1",
    slug: "sakura-dream-baggy-jeans",
    name: "Sakura Dream Baggy Jeans",
    description:
      "Hand-distressed ultra-wide denim with sakura embroidery and neon pink piping. Japanese streetwear meets luxury tailoring.",
    category: "pants",
    subcategory: "baggy-jeans",
    collection: "Sakura Collection",
    price: 289,
    compareAtPrice: 349,
    theme: "sakura",
    images: [
      img("photo-1542272604-787c3835535d"),
      img("photo-1473966962640-2e3b390e8a88"),
      img("photo-1624378439578-d8545c1d9f0a"),
    ],
    videos: [],
    colors: [
      { name: "Sakura Pink", hex: "#FFB7C5" },
      { name: "Midnight Black", hex: "#0A0A0F" },
      { name: "Ghost White", hex: "#F5F5F0" },
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    stock: 24,
    isFeatured: true,
    isTrending: true,
    tags: ["sakura", "denim", "baggy"],
  },
  {
    id: "2",
    slug: "neon-samurai-cargo-pants",
    name: "Neon Samurai Cargo Pants",
    description:
      "Oversized tactical cargos with reflective samurai kanji panels and crimson smoke-dye finish. Built for the night streets of Tokyo.",
    category: "pants",
    subcategory: "cargo-pants",
    collection: "Samurai Collection",
    price: 319,
    compareAtPrice: 399,
    theme: "samurai",
    images: [
      img("photo-1594938298603-c8148c4dae35"),
      img("photo-1506629082955-511b1aa562c8"),
      img("photo-1552374196-1ab2a1c593e8"),
    ],
    videos: [],
    colors: [
      { name: "Blood Crimson", hex: "#8B0000" },
      { name: "Onyx", hex: "#1A1A1A" },
      { name: "Steel Grey", hex: "#4A4A4A" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 18,
    isFeatured: true,
    isTrending: true,
    tags: ["samurai", "cargo", "reflective"],
  },
  {
    id: "3",
    slug: "cyberpunk-box-pants",
    name: "Cyberpunk Box Pants",
    description:
      "Structured box-fit trousers with holographic trim and LED-reactive thread. Futuristic silhouette for anime luxury streetwear.",
    category: "pants",
    subcategory: "box-pants",
    collection: "Cyber Collection",
    price: 269,
    theme: "cyberpunk",
    images: [
      img("photo-1591195853828-11db59a44f6b"),
      img("photo-1624378515194-6a5b0e0b0b0b"),
      img("photo-1552374196-c4e253ff56f0"),
    ],
    videos: [],
    colors: [
      { name: "Electric Cyan", hex: "#00F5FF" },
      { name: "Void Black", hex: "#050508" },
      { name: "Plasma Purple", hex: "#9D4EDD" },
    ],
    sizes: ["28", "30", "32", "34", "36"],
    stock: 32,
    isFeatured: true,
    isTrending: false,
    tags: ["cyberpunk", "box-fit"],
  },
  {
    id: "4",
    slug: "extra-baggy-anime-wide",
    name: "Extra Baggy Anime Wide",
    description:
      "Maximum stack denim with hand-painted anime panel artwork. Extra-long inseam for dramatic drape.",
    category: "pants",
    subcategory: "extra-baggy-jeans",
    collection: "Anime Legends",
    price: 349,
    theme: "naruto",
    images: [
      img("photo-1603252109303-2751441ddff9"),
      img("photo-1541099649105-f69ad21f3246"),
      img("photo-1582552938352-21b0c4b0b0b0"),
    ],
    videos: [],
    colors: [
      { name: "Orange Blaze", hex: "#FF6B00" },
      { name: "Indigo Raw", hex: "#1E3A5F" },
      { name: "Cloud White", hex: "#FAFAFA" },
    ],
    sizes: ["30", "32", "34", "36", "38", "40"],
    stock: 12,
    isFeatured: false,
    isTrending: true,
    tags: ["naruto", "extra-baggy", "custom-art"],
  },
  {
    id: "5",
    slug: "oversized-streetwear-pants",
    name: "Oversized Streetwear Pants",
    description:
      "Premium cotton-blend wide leg with subtle sakura gradient fade. Everyday luxury for the modern otaku.",
    category: "pants",
    subcategory: "oversized-streetwear",
    collection: "Sakura Collection",
    price: 229,
    theme: "sakura",
    images: [
      img("photo-1591047139829-d91aecb6caea"),
      img("photo-1556906781-9a412961c28c"),
    ],
    videos: [],
    colors: [
      { name: "Blush", hex: "#FFC0CB" },
      { name: "Charcoal", hex: "#36454F" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 45,
    isFeatured: false,
    isTrending: true,
    tags: ["oversized", "sakura"],
  },
  {
    id: "6",
    slug: "custom-air-jordan-anime",
    name: "Custom Air Jordan Anime",
    description:
      "Bespoke high-top silhouette with hand-painted anime panels and premium leather base. 1-of-1 customization available.",
    category: "shoes",
    subcategory: "air-jordan-custom",
    collection: "Sneaker Atelier",
    price: 449,
    compareAtPrice: 549,
    theme: "naruto",
    images: [
      img("photo-1600269452121-4f2417e55c28"),
      img("photo-1549298916-b41d501d3772"),
      img("photo-1606107557195-0a0c4b4b4b4b"),
    ],
    videos: [],
    colors: [
      { name: "Orange Glow", hex: "#FF4500" },
      { name: "Black/Red", hex: "#1A0000" },
      { name: "Triple White", hex: "#FFFFFF" },
    ],
    sizes: ["7", "8", "9", "10", "11", "12", "13"],
    stock: 8,
    isFeatured: true,
    isTrending: true,
    tags: ["jordan", "custom", "anime"],
  },
  {
    id: "7",
    slug: "white-canvas-anime-custom",
    name: "White Canvas Anime Custom",
    description:
      "Pure white premium canvas base ready for your custom artwork. UV-resistant inks and protective clear coat.",
    category: "shoes",
    subcategory: "white-sneaker-custom",
    collection: "Sneaker Atelier",
    price: 299,
    theme: "sakura",
    images: [
      img("photo-1595950653106-6c9ebd614d3a"),
      img("photo-1460353581641-37baddab0fa6"),
    ],
    videos: [],
    colors: [
      { name: "Blank White", hex: "#FFFFFF" },
      { name: "Off White", hex: "#F8F8F8" },
    ],
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    stock: 20,
    isFeatured: true,
    isTrending: false,
    tags: ["custom", "white", "canvas"],
  },
  {
    id: "8",
    slug: "cyberpunk-neon-runners",
    name: "Cyberpunk Neon Runners",
    description:
      "Low-profile runners with reactive neon accents and translucent sole unit. Glows under UV club lighting.",
    category: "shoes",
    subcategory: "anime-shoes",
    collection: "Cyber Collection",
    price: 379,
    theme: "cyberpunk",
    images: [
      img("photo-1608231387043-66d1773070a5"),
      img("photo-1605348532760-675e11be4696"),
    ],
    videos: [],
    colors: [
      { name: "Neon Green", hex: "#39FF14" },
      { name: "Hot Pink", hex: "#FF10F0" },
      { name: "Ice Blue", hex: "#00D4FF" },
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    stock: 15,
    isFeatured: true,
    isTrending: true,
    tags: ["cyberpunk", "neon", "runners"],
  },
  {
    id: "9",
    slug: "samurai-armor-high-tops",
    name: "Samurai Armor High Tops",
    description:
      "Lacquered leather high tops with gold leaf accents and katana-inspired silhouette lines. Limited samurai drop.",
    category: "shoes",
    subcategory: "samurai-collection",
    collection: "Samurai Collection",
    price: 499,
    compareAtPrice: 599,
    theme: "samurai",
    images: [
      img("photo-1556906781-9a412961c28c"),
      img("photo-1606107557195-0a0a0c4b4b4b"),
    ],
    videos: [],
    colors: [
      { name: "Gold/Black", hex: "#D4AF37" },
      { name: "Crimson", hex: "#DC143C" },
    ],
    sizes: ["8", "9", "10", "11", "12"],
    stock: 6,
    isFeatured: true,
    isTrending: true,
    tags: ["samurai", "limited"],
  },
  {
    id: "10",
    slug: "sakura-blossom-lows",
    name: "Sakura Blossom Lows",
    description:
      "Delicate sakura petal embossing on premium suede lows. Seasonal drop with hand-numbered certificate.",
    category: "shoes",
    subcategory: "sakura-collection",
    collection: "Sakura Collection",
    price: 329,
    theme: "sakura",
    images: [
      img("photo-1607522370275-f14206abe5d3"),
      img("photo-1542291026-7eec264c27ff"),
    ],
    videos: [],
    colors: [
      { name: "Petal Pink", hex: "#FFB7C5" },
      { name: "Slate", hex: "#708090" },
    ],
    sizes: ["6", "7", "8", "9", "10", "11"],
    stock: 14,
    isFeatured: false,
    isTrending: true,
    tags: ["sakura", "suede", "seasonal"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category || p.collection.toLowerCase().includes(category));
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getTrendingProducts(): Product[] {
  return products.filter((p) => p.isTrending);
}
