import Link from "next/link";
import { Share2, Globe, Video } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/40 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold tracking-[0.2em]">SAKURA STREET</h3>
            <p className="font-jp mt-2 text-sm text-sakura">桜ストリートラグジュアリー</p>
            <p className="mt-4 max-w-md text-sm text-foreground/50">
              Premium custom anime streetwear. Handcrafted pants and sneakers
              for those who wear art on the streets of tomorrow.
            </p>
            <div className="mt-6 flex gap-4">
              {[Share2, Globe, Video].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="rounded-full border border-white/10 p-2 transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs tracking-[0.3em] text-foreground/40 uppercase">
              Shop
            </h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li><Link href="/shop?category=pants" className="hover:text-accent">Custom Pants</Link></li>
              <li><Link href="/shop?category=shoes" className="hover:text-accent">Custom Shoes</Link></li>
              <li><Link href="/studio" className="hover:text-accent">Design Studio</Link></li>
              <li><Link href="/shop" className="hover:text-accent">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs tracking-[0.3em] text-foreground/40 uppercase">
              Support
            </h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li><Link href="/faq" className="hover:text-accent">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
              <li><Link href="/support" className="hover:text-accent">Support Tickets</Link></li>
              <li><Link href="/tracking" className="hover:text-accent">Order Tracking</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-foreground/30">
            © {new Date().getFullYear()} Sakura Street Luxury. All rights reserved.
          </p>
          <p className="text-xs text-foreground/30">
            Payments: Stripe · COD · eSewa & Khalti coming soon
          </p>
        </div>
      </div>
    </footer>
  );
}
