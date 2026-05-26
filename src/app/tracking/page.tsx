"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Package, Check } from "lucide-react";
import { getDeliveryEstimate } from "@/lib/utils";

function TrackingContent() {
  const params = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(params.get("order") ?? "");
  const [result, setResult] = useState<{
    order: { orderNumber: string; status: string; trackingNumber?: string; estimatedDelivery?: string };
    timeline: { status: string; label: string; completed: boolean; date: string }[];
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const track = async () => {
    if (!orderNumber) return;
    setLoading(true);
    const res = await fetch(`/api/orders/track?order=${encodeURIComponent(orderNumber)}`);
    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-5xl font-bold">Order Tracking</h1>
        <p className="mt-4 text-foreground/50">
          Enter your order number to see real-time shipping status
        </p>

        <div className="mt-8 flex gap-3">
          <input
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="SSL-XXXXX-XXXX"
            className="flex-1 rounded-xl glass px-4 py-3 outline-none focus:ring-1 focus:ring-accent"
          />
          <button
            onClick={track}
            disabled={loading}
            className="rounded-xl bg-accent px-8 py-3 font-bold disabled:opacity-50"
          >
            {loading ? "..." : "Track"}
          </button>
        </div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 glass rounded-2xl p-8"
          >
            <div className="flex items-center gap-4">
              <Package className="h-8 w-8 text-accent" />
              <div>
                <p className="font-mono font-bold">{result.order.orderNumber}</p>
                <p className="text-sm text-foreground/50 capitalize">
                  Status: {result.order.status}
                </p>
              </div>
            </div>

            {result.order.trackingNumber && (
              <p className="mt-4 text-sm">
                Tracking: <span className="font-mono text-accent">{result.order.trackingNumber}</span>
              </p>
            )}
            <p className="mt-2 text-sm text-foreground/50">
              Est. delivery: {result.order.estimatedDelivery ? new Date(result.order.estimatedDelivery).toLocaleDateString() : getDeliveryEstimate()}
            </p>

            <div className="mt-8 space-y-4">
              {result.timeline.map((step, i) => (
                <div key={step.status} className="flex gap-4">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      step.completed ? "bg-green-500/20 text-green-400" : "glass text-foreground/30"
                    }`}
                  >
                    {step.completed ? <Check className="h-4 w-4" /> : i + 1}
                  </div>
                  <div>
                    <p className={step.completed ? "font-semibold" : "text-foreground/50"}>
                      {step.label}
                    </p>
                    <p className="text-xs text-foreground/30">
                      {new Date(step.date).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense>
      <TrackingContent />
    </Suspense>
  );
}
