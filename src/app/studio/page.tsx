"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useCustomizationStore } from "@/store/customization";
import type { ProductTheme } from "@/types";
import { SakuraPetals } from "@/components/effects/SakuraPetals";
import Link from "next/link";

const ProductViewer = dynamic(
  () => import("@/components/3d/ProductViewer").then((m) => m.ProductViewer),
  { ssr: false }
);

const themes: { id: ProductTheme; label: string; jp: string }[] = [
  { id: "sakura", label: "Sakura", jp: "桜" },
  { id: "samurai", label: "Samurai", jp: "侍" },
  { id: "cyberpunk", label: "Cyberpunk", jp: "サイバー" },
  { id: "naruto", label: "Anime Blaze", jp: "炎" },
];

const animeOptions = [
  "Original Design",
  "Naruto",
  "One Piece",
  "Demon Slayer",
  "Attack on Titan",
  "Jujutsu Kaisen",
  "Custom Character",
];

const colors = [
  { name: "Sakura Pink", hex: "#FFB7C5" },
  { name: "Neon Cyan", hex: "#00F5FF" },
  { name: "Samurai Red", hex: "#8B0000" },
  { name: "Orange Blaze", hex: "#FF6B00" },
  { name: "Void Black", hex: "#0A0A0F" },
  { name: "Ghost White", hex: "#F5F5F0" },
];

export default function StudioPage() {
  const {
    options,
    setTheme,
    setColor,
    setAnimeInspiration,
    setFitting,
    setEmbroideryPlacement,
    setCustomArtwork,
  } = useCustomizationStore();

  return (
    <div className="relative min-h-screen pt-28 pb-20">
      {options.theme === "sakura" && <SakuraPetals count={15} />}

      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="font-jp text-sm text-sakura">デザインスタジオ</p>
          <h1 className="mt-2 text-5xl font-bold md:text-7xl">Design Studio</h1>
          <p className="mt-4 max-w-lg text-foreground/50">
            Live preview your custom anime streetwear. Every selection updates in real-time.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="glass relative min-h-[500px] overflow-hidden rounded-3xl">
            <ProductViewer
              theme={options.theme}
              colorHex={options.colorHex}
              type="pants"
            />
            <div className="absolute bottom-4 left-4 glass rounded-lg px-4 py-2 text-xs">
              Live Preview · {options.color} · {options.fitting}
            </div>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-xs tracking-widest text-foreground/40 uppercase mb-4">
                Theme
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`glass rounded-xl p-4 text-left transition-all ${
                      options.theme === t.id ? "ring-2 ring-accent" : ""
                    }`}
                  >
                    <span className="font-jp text-sakura">{t.jp}</span>
                    <p className="mt-1 font-semibold">{t.label}</p>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs tracking-widest text-foreground/40 uppercase mb-4">
                Color
              </h3>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setColor(c.name, c.hex)}
                    className={`h-12 w-12 rounded-full border-2 ${
                      options.colorHex === c.hex ? "border-white scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs tracking-widest text-foreground/40 uppercase mb-4">
                Anime Inspiration
              </h3>
              <select
                value={options.animeInspiration}
                onChange={(e) => setAnimeInspiration(e.target.value)}
                className="w-full rounded-xl glass px-4 py-3 text-sm outline-none"
              >
                {animeOptions.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </section>

            <section>
              <h3 className="text-xs tracking-widest text-foreground/40 uppercase mb-4">
                Fitting
              </h3>
              <div className="flex gap-3">
                {(["regular", "oversized", "extra-long"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFitting(f)}
                    className={`rounded-full px-4 py-2 text-sm capitalize ${
                      options.fitting === f ? "bg-accent" : "glass"
                    }`}
                  >
                    {f.replace("-", " ")}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs tracking-widest text-foreground/40 uppercase mb-4">
                Embroidery Placement
              </h3>
              <div className="flex flex-wrap gap-2">
                {(
                  ["none", "left-leg", "right-leg", "back-pocket", "side-panel"] as const
                ).map((p) => (
                  <button
                    key={p}
                    onClick={() => setEmbroideryPlacement(p)}
                    className={`rounded-lg px-3 py-2 text-xs capitalize ${
                      options.embroideryPlacement === p ? "bg-accent" : "glass"
                    }`}
                  >
                    {p.replace("-", " ")}
                  </button>
                ))}
              </div>
            </section>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={options.customArtwork}
                onChange={(e) => setCustomArtwork(e.target.checked)}
                className="h-5 w-5 rounded accent-accent"
              />
              <span>Request custom artwork (+$75)</span>
            </label>

            <Link
              href="/support"
              className="btn-glow block w-full rounded-full bg-gradient-to-r from-[#ff4d8d] to-[#00f5ff] py-4 text-center font-bold tracking-wider uppercase"
            >
              Submit Custom Request
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
