# Sakura Street Luxury

Premium anime streetwear ecommerce — custom pants, custom sneakers, cinematic UI, 3D previews, and full commerce stack.

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **Framer Motion** — cinematic animations
- **React Three Fiber** — live 3D product preview
- **Supabase** — auth, database, storage (optional for localhost)
- **Stripe** — payments (demo mode without keys)
- **Zustand** — cart & customization state

## Quick Start (Localhost)

```bash
cd ~/Projects/sakura-street-luxury
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Works out of the box with:
- 10 sample products (Unsplash imagery)
- Demo auth (localStorage when Supabase not configured)
- Demo checkout (COD + Stripe demo without keys)
- Coupon codes: `SAKURA10`, `NEON25`

## Environment Setup

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

### Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run migration: `supabase/migrations/001_initial_schema.sql` in SQL Editor
3. Enable Google OAuth in Authentication → Providers
4. Add URL + anon key to `.env.local`

### Stripe

1. Get test keys from [dashboard.stripe.com](https://dashboard.stripe.com)
2. Add `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` and `STRIPE_SECRET_KEY`

## Pages

| Route | Description |
|-------|-------------|
| `/` | Cinematic homepage |
| `/shop` | Product catalog |
| `/product/[slug]` | Product detail + 3D + customization |
| `/studio` | Live Design Studio |
| `/cart` | Shopping cart |
| `/checkout` | Stripe / COD / eSewa & Khalti (coming) |
| `/profile` | Orders, wishlist, measurements |
| `/tracking` | Order tracking |
| `/admin` | Admin dashboard |
| `/auth/login` | Login / signup / Google |
| `/contact` | Contact form |
| `/faq` | FAQ |
| `/support` | Support tickets |

## Product Categories

- Baggy / Extra baggy jeans
- Box pants, cargo, oversized streetwear
- Custom Air Jordan style, white canvas, anime shoes
- Samurai & Sakura collections

## License

Private — Sakura Street Luxury © 2026
# street-wear-website
# street-wear-website
