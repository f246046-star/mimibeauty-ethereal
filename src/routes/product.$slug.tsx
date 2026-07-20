import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Heart, ShoppingBag, Star, Truck, Shield, Leaf, Minus, Plus } from "lucide-react";
import { findProduct, products, assets } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { ProductCard } from "@/components/site/product-card";
import { StickyBuyBar } from "@/components/site/sticky-buy-bar";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const p = findProduct(params.slug);
    return {
      meta: [
        { title: p ? `${p.name} · MIMI Beauty` : "Product · MIMI Beauty" },
        { name: "description", content: p?.description ?? "" },
        { property: "og:title", content: p ? `${p.name} — ${p.tagline}` : "MIMI Beauty" },
        { property: "og:description", content: p?.description ?? "" },
        ...(p ? [{ property: "og:image", content: p.image }, { name: "twitter:image", content: p.image }] : []),
      ],
    };
  },
  loader: ({ params }) => {
    const p = findProduct(params.slug);
    if (!p) throw notFound();
    return p;
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="text-[11px] uppercase tracking-[0.4em] text-gold">Not found</p>
        <h1 className="mt-4 font-display text-5xl">This ritual has drifted.</h1>
        <Link to="/shop" className="mt-8 inline-block rounded-full bg-gold-gradient px-8 py-4 text-xs uppercase tracking-widest text-ink">Return to shop</Link>
      </div>
    </div>
  ),
});

function ProductPage() {
  const p = Route.useLoaderData() as import("@/lib/products").Product;
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"ingredients" | "directions" | "shipping">("ingredients");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const related = products.filter((x) => x.slug !== p.slug);
  const gallery = [p.image, p.hoverImage, assets.water, assets.stone];
  const [main, setMain] = useState(0);

  return (
    <div className="bg-editorial">
      <div className="mx-auto max-w-[1500px] px-6 pt-10">
        <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          <Link to="/" className="hover:text-gold">Home</Link> / <Link to="/shop" className="hover:text-gold">Shop</Link> / <span className="text-gold">{p.name}</span>
        </p>
      </div>

      <section className="mx-auto grid max-w-[1500px] gap-12 px-6 py-12 md:grid-cols-[1.15fr_1fr] md:gap-16 md:py-20">
        <div>
          <div
            onMouseMove={(e) => {
              const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseLeave={() => setZoom(null)}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary cursor-zoom-in"
          >
            <motion.img
              key={main}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: zoom ? 1.6 : 1 }}
              transition={{ duration: zoom ? 0.15 : 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              src={gallery[main]}
              alt={p.name}
              className="h-full w-full object-cover"
              style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
            <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-widest text-gold backdrop-blur">Batch · No. 042</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {gallery.map((g, i) => (
              <button key={i} onClick={() => setMain(i)} className={`aspect-square overflow-hidden rounded-xl border-2 transition ${main === i ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}>
                <img src={g} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="md:sticky md:top-32 md:h-fit">
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">{p.category} · {p.collection}</p>
          <TextReveal as="h1" className="mt-3 font-display text-6xl leading-[0.95] md:text-7xl">
            {p.name}
          </TextReveal>
          <p className="mt-4 font-display text-xl italic text-muted-foreground">{p.tagline}</p>
          <div className="mt-6 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-gold text-gold" /> {p.rating}</span>
            <span className="text-muted-foreground">· {p.reviews} reviews</span>
            <span className="text-muted-foreground">· {p.size}</span>
          </div>
          <p className="mt-8 text-base leading-relaxed text-foreground/80">{p.description}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {p.benefits.map((b) => (
              <span key={b} className="rounded-full border border-gold/40 px-4 py-1.5 text-[11px] uppercase tracking-widest text-gold">{b}</span>
            ))}
          </div>

          <div className="mt-10 flex items-baseline gap-3">
            <p className="font-display text-5xl text-gold-gradient">${p.price}</p>
            <p className="text-sm text-muted-foreground line-through">${(p.price * 1.15).toFixed(0)}</p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-border px-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-10 w-10 place-items-center hover:text-gold"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="grid h-10 w-10 place-items-center hover:text-gold"><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={() => add(p, qty)} className="flex flex-1 items-center justify-center gap-3 rounded-full bg-gold-gradient py-4 text-xs uppercase tracking-[0.3em] text-ink transition hover:opacity-90">
              <ShoppingBag className="h-4 w-4" /> Add to bag
            </button>
            <button onClick={() => toggle(p.slug)} className="grid h-14 w-14 place-items-center rounded-full border border-border hover:border-gold hover:text-gold">
              <Heart className={`h-4 w-4 ${has(p.slug) ? "fill-gold text-gold" : ""}`} />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-2 border-t border-border/60 pt-6">
            <Perk icon={Truck} title="Complimentary" sub="Over $75" />
            <Perk icon={Shield} title="Dermatologist" sub="Tested" />
            <Perk icon={Leaf} title="Cruelty-free" sub="Vegan" />
          </div>

          <div className="mt-10 divide-y divide-border rounded-2xl border border-border">
            {(["ingredients", "directions", "shipping"] as const).map((t) => (
              <div key={t}>
                <button onClick={() => setTab(tab === t ? "shipping" : t)} className="flex w-full items-center justify-between px-5 py-4 text-left">
                  <span className="text-[11px] uppercase tracking-[0.35em] text-gold">{t}</span>
                  <ChevronDown className={`h-4 w-4 transition ${tab === t ? "rotate-180" : ""}`} />
                </button>
                {tab === t && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="px-5 pb-5 text-sm text-muted-foreground">
                    {t === "ingredients" && (
                      <ul className="flex flex-wrap gap-2">
                        {p.ingredients.map((i) => <li key={i} className="rounded-full border border-border px-3 py-1 text-xs">{i}</li>)}
                      </ul>
                    )}
                    {t === "directions" && <p>{p.directions}</p>}
                    {t === "shipping" && <p>Ships in 1–2 business days from our Los Angeles studio. Complimentary carbon-neutral shipping on orders over $75. Free returns within 30 days.</p>}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Reviews · {p.reviews}</p>
            <h2 className="mt-3 font-display text-5xl md:text-6xl">Loved by the ritual-obsessed.</h2>
          </div>
          <div className="hidden text-right md:block">
            <p className="font-display text-6xl text-gold-gradient">{p.rating}</p>
            <div className="mt-1 flex justify-end gap-0.5 text-gold">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-gold" />)}</div>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { n: "Sofia L.", t: "Skin looks lit from within after two weeks. I've replaced three products with this one.", r: 5 },
            { n: "Amara K.", t: "The weight of the bottle alone feels luxurious. And the formula lives up to the packaging.", r: 5 },
            { n: "Elena V.", t: "A quiet ritual I look forward to twice a day. My complexion has never been more even.", r: 5 },
          ].map((r) => (
            <div key={r.n} className="rounded-2xl border border-border bg-secondary/30 p-6">
              <div className="flex gap-0.5 text-gold">{Array.from({ length: r.r }).map((_, i) => <Star key={i} className="h-3 w-3 fill-gold" />)}</div>
              <p className="mt-4 font-display text-lg italic">"{r.t}"</p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">— {r.n}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
        <div className="mb-10">
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Pair with</p>
          <h2 className="mt-3 font-display text-5xl">Complete the ritual.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((r, i) => <ProductCard key={r.slug} product={r} index={i} />)}
        </div>
      </section>

      <StickyBuyBar product={p} />
    </div>
  );
}

function Perk({ icon: Icon, title, sub }: { icon: React.ComponentType<{ className?: string }>; title: string; sub: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <Icon className="h-4 w-4 text-gold" />
      <p className="text-[11px] uppercase tracking-[0.25em]">{title}</p>
      <p className="text-[10px] text-muted-foreground">{sub}</p>
    </div>
  );
}
