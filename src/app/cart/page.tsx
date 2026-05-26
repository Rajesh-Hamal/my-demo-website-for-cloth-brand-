"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal, getTotal, couponCode } =
    useCartStore();

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 pt-20">
        <h1 className="text-4xl font-bold">Your cart is empty</h1>
        <p className="mt-4 text-foreground/50">Discover our premium collections</p>
        <Link
          href="/shop"
          className="btn-glow mt-8 rounded-full bg-accent px-8 py-4 font-bold tracking-wider uppercase"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-5xl font-bold">Cart</h1>
        <p className="mt-2 text-foreground/50">{items.length} items</p>

        <div className="mt-12 space-y-6">
          {items.map((item) => (
            <motion.div
              key={`${item.productId}-${item.size}`}
              layout
              className="glass flex gap-6 rounded-2xl p-6"
            >
              <div className="relative h-32 w-24 flex-shrink-0 overflow-hidden rounded-xl">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  {item.size && (
                    <p className="text-sm text-foreground/50">Size: {item.size}</p>
                  )}
                  {item.customization && (
                    <p className="text-xs text-accent mt-1">
                      {item.customization.color} · {item.customization.fitting}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1, item.size)
                      }
                      className="rounded-full glass p-1"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1, item.size)
                      }
                      className="rounded-full glass p-1"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <button
                      onClick={() => removeItem(item.productId, item.size)}
                      className="text-foreground/40 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 glass rounded-2xl p-8">
          <div className="flex justify-between text-foreground/60">
            <span>Subtotal</span>
            <span>{formatPrice(getSubtotal())}</span>
          </div>
          <div className="mt-2 flex justify-between text-foreground/60">
            <span>Shipping</span>
            <span>{getSubtotal() > 0 ? formatPrice(15) : formatPrice(0)}</span>
          </div>
          {couponCode && (
            <div className="mt-2 flex justify-between text-green-400">
              <span>Coupon ({couponCode})</span>
              <span>Applied</span>
            </div>
          )}
          <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-xl font-bold">
            <span>Total</span>
            <span>{formatPrice(getTotal())}</span>
          </div>
          <Link
            href="/checkout"
            className="btn-glow mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff4d8d] to-[#ff10f0] py-4 font-bold tracking-wider uppercase"
          >
            Checkout
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
