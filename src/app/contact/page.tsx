"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="mx-auto max-w-6xl grid gap-16 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-5xl font-bold">Contact</h1>
          <p className="mt-4 text-foreground/50">
            Questions about custom orders, sizing, or collaborations? We respond within 24 hours.
          </p>
          <div className="mt-12 space-y-6">
            {[
              { icon: Mail, label: "Email", value: "hello@sakurastreet.luxury" },
              { icon: MapPin, label: "Studio", value: "Shibuya, Tokyo · Los Angeles" },
              { icon: Clock, label: "Hours", value: "Mon–Sat 10AM–8PM JST" },
            ].map((item) => (
              <div key={item.label} className="flex gap-4">
                <item.icon className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs text-foreground/40 uppercase">{item.label}</p>
                  <p className="mt-1">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="glass rounded-3xl p-8 space-y-4"
        >
          {sent ? (
            <p className="text-center py-12 text-accent font-semibold">
              Message sent! We&apos;ll be in touch soon.
            </p>
          ) : (
            <>
              {(["name", "email"] as const).map((f) => (
                <input
                  key={f}
                  type={f === "email" ? "email" : "text"}
                  placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
                  required
                  value={form[f]}
                  onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                  className="w-full rounded-xl bg-white/5 px-4 py-3 outline-none focus:ring-1 focus:ring-accent"
                />
              ))}
              <textarea
                placeholder="Your message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl bg-white/5 px-4 py-3 outline-none resize-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="submit"
                className="btn-glow w-full rounded-full bg-accent py-4 font-bold tracking-wider uppercase"
              >
                Send Message
              </button>
            </>
          )}
        </motion.form>
      </div>
    </div>
  );
}
