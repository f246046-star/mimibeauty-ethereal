# MIMI Beauty — Full Luxury Redesign

Ground-up redesign of every page. Product catalog (Dew, Veil, Herbé, Hálo — names, taglines, prices, descriptions, images) stays exactly as-is in `src/lib/products.ts`.

## Design system (rewrite `src/styles.css`)

- Palette: bg `#050505`, surface `#111111`, gold `#C8A96A`, beige `#F6F0E8`, white type. Gold→beige gradients, subtle noise, glass surfaces.
- Type: **Fraunces** (display, editorial serif, wide tracking on hero) + **Neue Haas Grotesk / Inter Tight** (body). Very large hero (clamp up to ~10rem), generous letter-spacing on eyebrows.
- Tokens: `--gradient-gold`, `--gradient-editorial`, `--shadow-luxe`, `--glass-*`. Dark-only theme (remove light toggle).

## Global UX

- **Custom luxury cursor** (dot + gold ring, magnetic on CTAs) — `src/components/site/cursor.tsx`.
- **Page transitions**: gold curtain wipe on route change — `src/components/site/page-transition.tsx`.
- **Magnetic button** primitive, **text reveal** (per-word blur/rise), **floating gold particles** on hero.
- Keep Lenis smooth scroll; keep loading screen but restyle.
- Transparent navbar → glass on scroll, mega-menu w/ product previews. Sticky mobile bottom Add-to-Cart on PDPs.
- Wishlist context (`src/lib/wishlist.tsx`) + drawer.

## Pages / routes

New / rewritten:
- `/` Home — 14 sections per brief (hero video, featured grid, brand story split, ingredients interactive orbit, benefits icon cards, 4-step routine, best sellers, before/after slider, lifestyle video, testimonial carousel, Instagram gallery, newsletter, footer).
- `/shop` — sidebar luxury filters, search, sort, pagination, quick-view modal, wishlist heart.
- `/product/$slug` — large gallery + zoom, sticky buy panel, ingredients accordion, reviews, related.
- `/about`, `/story` (Our Story), `/ingredients`, `/routine` (Skin Care Routine), `/reviews`, `/faq`, `/blog`, `/contact`.
- `/cart`, `/wishlist`, `/checkout` (3-step: info → shipping → payment, mock).
- `/privacy`, `/terms`.
- 404 restyled in `__root.tsx`.

## File plan

Rewrite: `src/styles.css`, `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/shop.tsx`, `src/routes/product.$slug.tsx`, `src/routes/about.tsx`, `src/routes/contact.tsx`, `src/routes/blog.tsx`, `src/components/site/{header,footer,cart-drawer,product-card,loading-screen}.tsx`, `src/lib/theme.tsx` (dark-lock).

New: `src/routes/{story,ingredients,routine,reviews,faq,cart,wishlist,checkout,privacy,terms}.tsx`, `src/components/site/{cursor,page-transition,magnetic,text-reveal,particles,quick-view,before-after,testimonial-carousel,instagram-grid,newsletter,mega-menu,sticky-buy-bar,wishlist-drawer}.tsx`, `src/lib/wishlist.tsx`, `src/lib/motion.ts` (shared variants).

Preserve: `src/lib/products.ts`, all `src/assets/*.asset.json`, `src/lib/cart.tsx`, `src/lib/lenis.tsx`, router bootstrap.

## Technical notes

- Sitemap updated with new routes.
- Head metadata per route (title/desc/og) — no og:image on root.
- Fonts via `<link>` in `__root.tsx` head (Fraunces + Inter Tight from Google Fonts).
- Checkout is UI-only (no payments integration).
- Verify with Playwright after major milestones (home, PDP, checkout).

## Out of scope

- Real payments, real auth, real CMS. All content static from `products.ts` + local copy.
- Framework swap to Next.js — staying on TanStack Start (project template).

Confirm and I'll build it in one pass.