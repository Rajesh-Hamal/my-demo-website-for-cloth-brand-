"use client";

import { useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All" },
  { id: "pants", label: "Pants" },
  { id: "shoes", label: "Shoes" },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "all";
  const collection = searchParams.get("collection");

  const filtered = useMemo(() => {
    let result = products;
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }
    if (collection) {
      const c = collection.toLowerCase();
      result = result.filter(
        (p) =>
          p.collection.toLowerCase().includes(c) ||
          p.theme.includes(c as typeof p.theme)
      );
    }
    return result;
  }, [category, collection]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-7xl"
      >
        <p className="text-xs tracking-[0.4em] text-accent uppercase">Collection</p>
        <h1 className="mt-4 text-5xl font-bold md:text-7xl">Shop</h1>
        <p className="mt-4 max-w-lg text-foreground/50">
          Premium custom anime streetwear — pants, sneakers, and limited collections.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={cat.id === "all" ? "/shop" : `/shop?category=${cat.id}`}
              className={cn(
                "rounded-full px-6 py-2 text-sm tracking-wider uppercase transition-all",
                category === cat.id
                  ? "bg-accent text-white"
                  : "glass hover:bg-white/10"
              )}
            >
              {cat.label}
            </a>
          ))}
        </div>

        <p className="mt-8 text-sm text-foreground/40">
          {filtered.length} products
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 text-center">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
