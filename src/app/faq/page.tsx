"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How long do custom orders take?",
    a: "Custom pants take 2–3 weeks, custom sneakers 3–4 weeks. Rush options available for +$50.",
  },
  {
    q: "Can I upload my own artwork?",
    a: "Yes! Use the Design Studio or product page to upload reference images. Our artists will refine and apply to your piece.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Stripe (cards), Cash on Delivery, and eSewa/Khalti coming soon for Nepal region.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes — we ship worldwide. Standard delivery 5–10 business days, express 2–3 days.",
  },
  {
    q: "What is your return policy?",
    a: "Non-custom items: 14-day returns. Custom pieces are final sale unless defective — we'll remake at no cost.",
  },
  {
    q: "How do I track my order?",
    a: "Use the Order Tracking page with your SSL order number from confirmation email.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-5xl font-bold text-center">FAQ</h1>
        <p className="mt-4 text-center text-foreground/50">
          Everything you need to know about Sakura Street
        </p>

        <div className="mt-16 space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="font-semibold pr-4">{faq.q}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 flex-shrink-0 transition-transform",
                    open === i && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-foreground/60">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
