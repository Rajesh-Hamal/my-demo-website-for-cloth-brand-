"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import {
  getFeaturedProducts,
  getTrendingProducts,
  products,
} from "@/data/products";

const collections = [
  {
    name: "Sakura Collection",
    theme: "sakura",
    image: "https://images.unsplash.com/photo-1523381213769-7915bb172a42?auto=format&fit=crop&w=800&q=80",
    href: "/shop?collection=sakura",
  },
  {
    name: "Samurai Collection",
    theme: "samurai",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    href: "/shop?collection=samurai",
  },
  {
    name: "Cyber Collection",
    theme: "cyberpunk",
    image: "https://images.unsplash.com/photo-1608231387043-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    href: "/shop?collection=cyber",
  },
];

const reviews = [
  {
    name: "Yuki Tanaka",
    location: "Tokyo, JP",
    text: "The sakura baggy jeans are unreal. Quality feels like a $1000 designer piece. The embroidery is museum-level.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    location: "Los Angeles, US",
    text: "Custom Jordan anime paint job exceeded every expectation. Delivery tracking was flawless.",
    rating: 5,
  },
  {
    name: "Amara Okonkwo",
    location: "London, UK",
    text: "Finally a brand that understands anime streetwear isn't cosplay — it's luxury fashion with soul.",
    rating: 5,
  },
];

export function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 4);
  return (
    <section className="py-32 px-6">
      <SectionHeader
        subtitle="Curated Drops"
        title="Featured Products"
        description="Hand-selected pieces from our latest luxury drops"
      />
      <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

export function TrendingCollections() {
  const trending = getTrendingProducts().slice(0, 3);
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#ff4d8d]/5 to-[#00f5ff]/5" />
      <SectionHeader
        subtitle="Trending Now"
        title="Anime Collections"
        description="The most coveted drops in streetwear culture"
      />
      <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-3">
        {collections.map((col, i) => (
          <motion.div
            key={col.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <Link href={col.href} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={col.image}
                alt={col.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl font-bold">{col.name}</h3>
                <p className="mt-2 text-sm text-foreground/60 group-hover:text-accent transition-colors">
                  Explore →
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-3">
        {trending.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

export function CustomDesignsSection() {
  const handmade = products.filter((p) => p.tags.includes("custom-art") || p.category === "pants").slice(0, 2);
  return (
    <section className="py-32 px-6">
      <SectionHeader
        subtitle="Atelier"
        title="Custom Handmade Designs"
        description="Every stitch tells your story — 1-of-1 pieces made to order"
      />
      <div className="mx-auto mt-16 grid max-w-7xl gap-12 lg:grid-cols-2">
        {handmade.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass flex flex-col overflow-hidden rounded-3xl md:flex-row"
          >
            <div className="relative h-64 md:h-auto md:w-1/2">
              <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col justify-center p-8">
              <span className="text-xs tracking-widest text-accent uppercase">Handmade</span>
              <h3 className="mt-2 text-2xl font-bold">{p.name}</h3>
              <p className="mt-4 text-foreground/60">{p.description}</p>
              <Link
                href={`/product/${p.slug}`}
                className="mt-6 inline-flex w-fit rounded-full border border-accent px-6 py-3 text-sm tracking-wider uppercase hover:bg-accent hover:text-white transition-all"
              >
                Customize Yours
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function CustomizationShowcase() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-changing-lights-1240-large.mp4"
          type="video/mp4"
        />
      </video>
      <div className="absolute inset-0 bg-[#050508]/70" />
      <div className="relative mx-auto max-w-4xl text-center">
        <SectionHeader
          subtitle="Live Preview"
          title="Customization Showcase"
          description="See your design come alive in real-time 3D"
          centered
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Link
            href="/studio"
            className="btn-glow inline-block rounded-full bg-gradient-to-r from-[#00f5ff] to-[#9d4edd] px-12 py-5 text-lg font-bold tracking-wider uppercase"
          >
            Open Design Studio
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export function VideoShowcase() {
  return (
    <section className="py-32 px-6">
      <SectionHeader
        subtitle="Cinematic"
        title="Video Showcase"
        description="Experience our craft in motion"
      />
      <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-3">
        {[
          { title: "Sakura Pants", theme: "Falling cherry blossoms", color: "#ffb7c5" },
          { title: "Samurai Drop", theme: "Red smoke cinematic", color: "#8b0000" },
          { title: "Cyber Runners", theme: "Neon animated environment", color: "#00f5ff" },
        ].map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative aspect-video overflow-hidden rounded-2xl glass"
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: `radial-gradient(circle at center, ${v.color}40, transparent 70%)`,
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-foreground/50">{v.theme}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function CustomerReviews() {
  return (
    <section className="py-32 px-6">
      <SectionHeader subtitle="Voices" title="Customer Reviews" />
      <div className="mx-auto mt-16 grid max-w-7xl gap-8 md:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-8"
          >
            <Quote className="h-8 w-8 text-accent/50" />
            <p className="mt-4 text-foreground/70 italic">&ldquo;{r.text}&rdquo;</p>
            <div className="mt-4 flex gap-1">
              {Array.from({ length: r.rating }).map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <p className="mt-4 font-semibold">{r.name}</p>
            <p className="text-sm text-foreground/40">{r.location}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function BrandStory() {
  return (
    <section className="py-32 px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            subtitle="Our Story"
            title="Born on the Streets of Neo-Tokyo"
          />
          <p className="mt-8 text-foreground/60 leading-relaxed">
            Sakura Street Luxury was founded at the intersection of anime culture,
            Japanese streetwear, and haute couture craftsmanship. We don&apos;t sell
            merchandise — we create wearable art. Every pair of pants and every
            sneaker is a canvas for your identity.
          </p>
          <p className="mt-4 text-foreground/60 leading-relaxed">
            From hand-painted Air Jordan customs to samurai-embroidered cargos,
            our atelier merges traditional Japanese techniques with cyberpunk
            futurism. Welcome to the future of fashion.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-square overflow-hidden rounded-3xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
            alt="Brand story"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#ff4d8d]/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({
  subtitle,
  title,
  description,
  centered = false,
}: {
  subtitle: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="text-xs tracking-[0.4em] text-accent uppercase">{subtitle}</p>
      <h2 className="mt-4 text-4xl font-bold md:text-5xl">{title}</h2>
      {description && (
        <p className={`mt-4 text-foreground/50 ${centered ? "mx-auto max-w-lg" : "max-w-lg"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
