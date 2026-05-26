"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

function SuccessContent() {
  const params = useSearchParams();
  const order = params.get("order") ?? "SSL-DEMO";
  const isDemo = params.get("demo");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <CheckCircle className="h-24 w-24 text-green-400" />
      </motion.div>
      <h1 className="mt-8 text-4xl font-bold">Order Confirmed</h1>
      <p className="mt-4 text-foreground/50">
        Order <span className="font-mono text-accent">{order}</span>
      </p>
      {isDemo && (
        <p className="mt-2 text-sm text-foreground/30">
          Demo mode — configure Stripe keys for live payments
        </p>
      )}
      <p className="mt-4 text-foreground/50">
        Confirmation email sent. Track your order anytime.
      </p>
      <div className="mt-12 flex gap-4">
        <Link
          href={`/tracking?order=${order}`}
          className="rounded-full glass px-8 py-4 tracking-wider uppercase"
        >
          Track Order
        </Link>
        <Link
          href="/shop"
          className="btn-glow rounded-full bg-accent px-8 py-4 tracking-wider uppercase"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
