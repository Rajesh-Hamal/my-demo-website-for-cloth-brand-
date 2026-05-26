"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Truck, Shield, ZoomIn } from "lucide-react";
import { useDropzone } from "react-dropzone";
import dynamic from "next/dynamic";
import type { Product } from "@/types";
import { useCartStore } from "@/store/cart";
import { useCustomizationStore } from "@/store/customization";
import { formatPrice, getDeliveryEstimate, cn } from "@/lib/utils";

const ProductViewer = dynamic(
  () => import("@/components/3d/ProductViewer").then((m) => m.ProductViewer),
  { ssr: false, loading: () => (
    <div className="flex h-full items-center justify-center text-foreground/40">
      Loading 3D preview...
    </div>
  )}
);

const themeBg: Record<string, string> = {
  sakura: "from-[#ffb7c5]/20 via-transparent to-[#050508]",
  samurai: "from-[#8b0000]/30 via-transparent to-[#050508]",
  cyberpunk: "from-[#00f5ff]/20 via-transparent to-[#050508]",
  naruto: "from-[#ff6b00]/25 via-transparent to-[#050508]",
  default: "from-[#ff4d8d]/10 via-transparent to-[#050508]",
};

export function ProductDetailClient({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [customWaist, setCustomWaist] = useState("");
  const [customInseam, setCustomInseam] = useState("");
  const [notes, setNotes] = useState("");
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"image" | "3d">("image");
  const [zoomed, setZoomed] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const { options, setColor, referenceImage, setReferenceImage } =
    useCustomizationStore();

  const onDrop = useCallback((files: File[]) => {
    const file = files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setReferencePreview(url);
      setReferenceImage(url);
    }
  }, [setReferenceImage]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    maxFiles: 1,
  });

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity: 1,
      size: selectedSize,
      customSize: customWaist
        ? { waist: parseFloat(customWaist), inseam: parseFloat(customInseam) || undefined }
        : undefined,
      customization: options,
      notes,
      referenceImage: referenceImage ?? undefined,
    });
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-b pointer-events-none",
          themeBg[product.theme] ?? themeBg.default
        )}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Gallery / 3D */}
          <div>
            <div className="mb-4 flex gap-2">
              <button
                onClick={() => setViewMode("image")}
                className={cn(
                  "rounded-full px-4 py-2 text-xs tracking-wider uppercase",
                  viewMode === "image" ? "bg-accent" : "glass"
                )}
              >
                Gallery
              </button>
              <button
                onClick={() => setViewMode("3d")}
                className={cn(
                  "rounded-full px-4 py-2 text-xs tracking-wider uppercase",
                  viewMode === "3d" ? "bg-accent" : "glass"
                )}
              >
                360° View
              </button>
            </div>

            <div className="glass relative aspect-square overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait">
                {viewMode === "image" ? (
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative h-full w-full cursor-zoom-in"
                    onClick={() => setZoomed(true)}
                  >
                    <Image
                      src={product.images[activeImage]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                    <button className="absolute top-4 right-4 rounded-full glass p-2">
                      <ZoomIn className="h-4 w-4" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="3d"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full min-h-[400px]"
                  >
                    <ProductViewer
                      theme={options.theme}
                      colorHex={options.colorHex}
                      type={product.category === "shoes" ? "shoes" : "pants"}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto scrollbar-hide">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveImage(i);
                    setViewMode("image");
                  }}
                  className={cn(
                    "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                    activeImage === i && viewMode === "image"
                      ? "border-accent"
                      : "border-transparent opacity-60"
                  )}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="text-xs tracking-[0.3em] text-accent uppercase">
              {product.collection}
            </p>
            <h1 className="mt-2 text-4xl font-bold md:text-5xl">{product.name}</h1>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-lg text-foreground/40 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-6 text-foreground/60 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-4 text-sm">
              <span
                className={cn(
                  "rounded-full px-3 py-1",
                  product.stock > 10
                    ? "bg-green-500/20 text-green-400"
                    : "bg-orange-500/20 text-orange-400"
                )}
              >
                {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
              </span>
              <span className="flex items-center gap-1 text-foreground/50">
                <Truck className="h-4 w-4" />
                Est. {getDeliveryEstimate()}
              </span>
            </div>

            {/* Colors */}
            <div className="mt-8">
              <p className="text-xs tracking-widest text-foreground/40 uppercase mb-3">
                Color — Live Preview
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setColor(c.name, c.hex)}
                    className={cn(
                      "h-10 w-10 rounded-full border-2 transition-all",
                      options.colorHex === c.hex
                        ? "border-white scale-110 neon-border"
                        : "border-transparent"
                    )}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-8">
              <p className="text-xs tracking-widest text-foreground/40 uppercase mb-3">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={cn(
                      "rounded-lg px-4 py-2 text-sm transition-all",
                      selectedSize === s
                        ? "bg-accent text-white"
                        : "glass hover:bg-white/10"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom size */}
            {product.category === "pants" && (
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-foreground/40">Custom Waist (in)</label>
                  <input
                    type="number"
                    value={customWaist}
                    onChange={(e) => setCustomWaist(e.target.value)}
                    className="mt-1 w-full rounded-lg glass px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-accent"
                    placeholder="32"
                  />
                </div>
                <div>
                  <label className="text-xs text-foreground/40">Custom Inseam (in)</label>
                  <input
                    type="number"
                    value={customInseam}
                    onChange={(e) => setCustomInseam(e.target.value)}
                    className="mt-1 w-full rounded-lg glass px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-accent"
                    placeholder="34"
                  />
                </div>
              </div>
            )}

            {/* Reference upload */}
            <div className="mt-6">
              <p className="text-xs tracking-widest text-foreground/40 uppercase mb-3">
                Upload Reference Image
              </p>
              <div
                {...getRootProps()}
                className={cn(
                  "cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-colors",
                  isDragActive ? "border-accent bg-accent/10" : "border-white/20 hover:border-accent/50"
                )}
              >
                <input {...getInputProps()} />
                {referencePreview ? (
                  <div className="relative mx-auto h-24 w-24">
                    <Image src={referencePreview} alt="Reference" fill className="rounded-lg object-cover" />
                  </div>
                ) : (
                  <p className="text-sm text-foreground/50">
                    Drop your reference artwork here
                  </p>
                )}
              </div>
            </div>

            {/* Notes */}
            <div className="mt-6">
              <label className="text-xs tracking-widest text-foreground/40 uppercase">
                Custom Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="mt-2 w-full rounded-xl glass px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-accent resize-none"
                placeholder="Describe your custom vision..."
              />
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-glow flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff4d8d] to-[#ff10f0] py-4 font-bold tracking-wider uppercase disabled:opacity-50"
              >
                <ShoppingBag className="h-5 w-5" />
                Add to Cart
              </button>
              <button className="glass rounded-full p-4 hover:bg-white/10">
                <Heart className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex gap-6 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Shield className="h-4 w-4" /> Secure checkout
              </span>
              <span>Free returns within 14 days</span>
            </div>
          </div>
        </div>
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-8"
          onClick={() => setZoomed(false)}
        >
          <div className="relative h-full max-h-[90vh] w-full max-w-4xl">
            <Image
              src={product.images[activeImage]}
              alt=""
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
