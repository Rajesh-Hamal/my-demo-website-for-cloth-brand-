export type ProductCategory =
  | "pants"
  | "shoes"
  | "collection";

export type ProductTheme =
  | "sakura"
  | "samurai"
  | "cyberpunk"
  | "naruto"
  | "default";

export type ProductSubcategory =
  | "baggy-jeans"
  | "extra-baggy-jeans"
  | "box-pants"
  | "oversized-streetwear"
  | "cargo-pants"
  | "air-jordan-custom"
  | "white-sneaker-custom"
  | "anime-shoes"
  | "samurai-collection"
  | "sakura-collection";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: ProductCategory;
  subcategory: ProductSubcategory;
  collection: string;
  price: number;
  compareAtPrice?: number;
  theme: ProductTheme;
  images: string[];
  videos: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number;
  isFeatured: boolean;
  isTrending: boolean;
  tags: string[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size?: string;
  customSize?: { waist?: number; inseam?: number; length?: number };
  customization?: CustomizationOptions;
  notes?: string;
  referenceImage?: string;
}

export interface CustomizationOptions {
  color: string;
  colorHex: string;
  theme: ProductTheme;
  animeInspiration: string;
  fitting: "regular" | "oversized" | "extra-long";
  embroideryPlacement: "none" | "left-leg" | "right-leg" | "back-pocket" | "side-panel";
  customArtwork?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: string;
  paymentMethod: string;
  total: number;
  items: CartItem[];
  trackingNumber?: string;
  estimatedDelivery?: string;
  createdAt: string;
}

export interface CustomRequest {
  id: string;
  productType: string;
  theme?: string;
  animeInspiration?: string;
  status: string;
  notes?: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  message: string;
  status: string;
  adminReply?: string;
  createdAt: string;
}
