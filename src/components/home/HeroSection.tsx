"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { SakuraPetals } from "@/components/effects/SakuraPetals";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <SakuraPetals count={30} />

      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-30"
          poster="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1920&q=80"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-fashion-model-with-a-black-leather-jacket-39874-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/60 via-[#050508]/40 to-[#050508]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050508_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-jp text-sm tracking-[0.8em] text-sakura"
        >
          桜 · 侍 · サイバー
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 text-5xl font-bold leading-[1.1] tracking-tight md:text-8xl lg:text-9xl"
        >
          <span className="block bg-gradient-to-r from-white via-[#ffb7c5] to-[#00f5ff] bg-clip-text text-transparent">
            ANIME
          </span>
          <span className="block mt-2">STREETWEAR</span>
          <span className="mt-4 block text-2xl font-light tracking-[0.5em] text-foreground/50 md:text-4xl">
            REDEFINED
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mx-auto mt-8 max-w-xl text-foreground/60"
        >
          Custom pants & sneakers crafted for the future. Japanese streetwear
          meets cyberpunk luxury.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/shop"
            className="btn-glow group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff4d8d] to-[#ff10f0] px-8 py-4 text-sm font-bold tracking-wider uppercase"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/studio"
            className="glass flex items-center gap-2 rounded-full px-8 py-4 text-sm tracking-wider uppercase transition-all hover:bg-white/10"
          >
            <Play className="h-4 w-4" />
            Design Studio
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-20 flex justify-center gap-12 text-center"
        >
          {[
            { label: "Custom Designs", value: "10K+" },
            { label: "Handcrafted", value: "100%" },
            { label: "Global Shipping", value: "48H" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-accent md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs tracking-widest text-foreground/40 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="h-12 w-[1px] bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
