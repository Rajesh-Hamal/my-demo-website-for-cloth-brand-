"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";

const themeGlow: Record<string, string> = {
  sakura: "hover:shadow-[0_0_30px_rgba(255,183,197,0.3)]",
  samurai: "hover:shadow-[0_0_30px_rgba(139,0,0,0.4)]",
  cyberpunk: "hover:shadow-[0_0_30px_rgba(0,245,255,0.3)]",
  naruto: "hover:shadow-[0_0_30px_rgba(255,107,0,0.3)]",
  default: "hover:shadow-[0_0_30px_rgba(255,77,141,0.2)]",
};

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div
          className={cn(
            "product-card glass relative overflow-hidden rounded-2xl transition-all duration-500",
            themeGlow[product.theme] ?? themeGlow.default
          )}
        >
          <div className="product-card-shine absolute inset-0 z-10 pointer-events-none" />
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            {product.compareAtPrice && (
              <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-xs font-bold">
                SALE
              </span>
            )}
            <button
              className="absolute top-4 right-4 rounded-full glass p-2 opacity-0 transition-opacity group-hover:opacity-100"
              onClick={(e) => e.preventDefault()}
            >
              <Heart className="h-4 w-4" />
            </button>
          </div>
          <div className="p-5">
            <p className="text-xs tracking-widest text-foreground/40 uppercase">
              {product.collection}
            </p>
            <h3 className="mt-1 text-lg font-semibold group-hover:text-accent transition-colors">
              {product.name}
            </h3>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-lg font-bold">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-foreground/40 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
