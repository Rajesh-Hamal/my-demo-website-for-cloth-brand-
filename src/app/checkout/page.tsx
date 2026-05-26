"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CreditCard, Banknote, Smartphone } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

type PaymentMethod = "stripe" | "cod" | "esewa" | "khalti";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, getSubtotal, couponCode, setCoupon, clearCart } =
    useCartStore();
  const [payment, setPayment] = useState<PaymentMethod>("stripe");
  const [couponInput, setCouponInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    name: "",
    address: "",
    city: "",
    zip: "",
    country: "",
  });

  const applyCoupon = async () => {
    const res = await fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponInput }),
    });
    const data = await res.json();
    if (data.valid) {
      setCoupon(data.code, data.discount);
    } else {
      alert(data.message ?? "Invalid coupon");
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);

    try {
      if (payment === "stripe") {
        const res = await fetch("/api/checkout/stripe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items,
            email: form.email,
            shipping: form,
            couponCode,
          }),
        });
        const data = await res.json();
        if (data.url) {
          window.location.href = data.url;
          return;
        }
        if (data.demo) {
          clearCart();
          router.push(`/checkout/success?order=${data.orderNumber}&demo=1`);
          return;
        }
      } else {
        const res = await fetch("/api/checkout/cod", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items,
            email: form.email,
            shipping: form,
            paymentMethod: payment,
            couponCode,
          }),
        });
        const data = await res.json();
        if (data.success) {
          clearCart();
          router.push(`/checkout/success?order=${data.orderNumber}`);
        }
      }
    } catch (e) {
      console.error(e);
      alert("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Cart is empty</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl font-bold">Checkout</h1>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Shipping Details</h2>
            {(["email", "name", "address", "city", "zip", "country"] as const).map(
              (field) => (
                <input
                  key={field}
                  type={field === "email" ? "email" : "text"}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="w-full rounded-xl glass px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-accent"
                  required
                />
              )
            )}

            <div className="mt-8">
              <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { id: "stripe" as const, label: "Card (Stripe)", icon: CreditCard },
                  { id: "cod" as const, label: "Cash on Delivery", icon: Banknote },
                  { id: "esewa" as const, label: "eSewa (Soon)", icon: Smartphone, disabled: true },
                  { id: "khalti" as const, label: "Khalti (Soon)", icon: Smartphone, disabled: true },
                ].map((m) => (
                  <button
                    key={m.id}
                    disabled={"disabled" in m && m.disabled}
                    onClick={() => !("disabled" in m && m.disabled) && setPayment(m.id)}
                    className={`flex items-center gap-3 rounded-xl p-4 text-left transition-all ${
                      payment === m.id ? "ring-2 ring-accent glass" : "glass opacity-60"
                    } ${"disabled" in m && m.disabled ? "cursor-not-allowed opacity-30" : ""}`}
                  >
                    <m.icon className="h-5 w-5" />
                    <span className="text-sm">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Coupon code"
                className="flex-1 rounded-xl glass px-4 py-3 text-sm outline-none"
              />
              <button
                onClick={applyCoupon}
                className="rounded-xl glass px-6 py-3 text-sm hover:bg-white/10"
              >
                Apply
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass h-fit rounded-2xl p-8"
          >
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="mt-6 space-y-3">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 space-y-2">
              <div className="flex justify-between text-foreground/60">
                <span>Subtotal</span>
                <span>{formatPrice(getSubtotal())}</span>
              </div>
              <div className="flex justify-between text-foreground/60">
                <span>Shipping</span>
                <span>{formatPrice(15)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-2">
                <span>Total</span>
                <span>{formatPrice(getTotal())}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              disabled={loading || !form.email || !form.name}
              className="btn-glow mt-8 w-full rounded-full bg-gradient-to-r from-[#ff4d8d] to-[#00f5ff] py-4 font-bold tracking-wider uppercase disabled:opacity-50"
            >
              {loading ? "Processing..." : `Pay ${formatPrice(getTotal())}`}
            </button>
            <p className="mt-4 text-center text-xs text-foreground/30">
              Secure encrypted checkout · Order confirmation email sent
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
