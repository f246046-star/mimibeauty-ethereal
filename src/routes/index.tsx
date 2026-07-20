import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Star, Leaf, Sparkles, Droplet, Sun, Moon, ShieldCheck } from "lucide-react";
import { products, assets, ingredientsShowcase } from "@/lib/products";
import { ProductCard } from "@/components/site/product-card";
import { TextReveal } from "@/components/site/text-reveal";
import { Magnetic } from "@/components/site/magnetic";
import { Particles } from "@/components/site/particles";
import { BeforeAfter } from "@/components/site/before-after";
import { TestimonialCarousel } from "@/components/site/testimonial-carousel";
import { InstagramGrid } from "@/components/site/instagram-grid";
import { Newsletter } from "@/components/site/newsletter";
import { QuickView } from "@/components/site/quick-view";
import type { Product } from "@/lib/products";
import { easeLuxe } from "@/lib/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MIMI Beauty · A quieter luxury" },
      { name: "description", content: "Small-batch luxury skincare. Botanical actives, clinical results, rituals worth returning to." },
      { property: "og:title", content: "MIMI Beauty · A quieter luxury" },
      { property: "og:description", content: "Small-batch luxury skincare. Botanical actives, clinical results." },
      { property: "og:image", content: assets.lineup },
      { name: "twitter:image", content: assets.lineup },
    ],
  }),
  component: Home,
});

function Home() {
  const [qv, setQv] = useState<Product | null>(null);
  return (
    <div className="bg-editorial">
      <Hero />
      <TickerBar />
      <FeaturedCollection onQuickView={setQv} />
      <BrandStory />
      <Ingredients />
      <Benefits />
      <Routine />
      <BestSellers onQuickView={setQv} />
      <BeforeAfterSection />
      <LifestyleVideo />
      <section className="mx-auto max-w-[1500px] px-6 py-24">
        <div className="mb-10">
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Voices</p>
          <h2 className="mt-3 font-display text-5xl md:text-7xl">From ritual, to obsession.</h2>
        </div>
        <TestimonialCarousel />
      </section>
      <InstagramGrid />
      <Newsletter />
      <QuickView product={qv} onClose={() => setQv(null)} />
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={assets.water} alt="" className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(1200px_800px_at_70%_30%,rgba(200,169,106,0.18),transparent_60%)]" />
      </motion.div>
      <Particles count={30} />

      <motion.div style={{ opacity }} className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1500px] grid-rows-[1fr_auto] px-6 pt-24 pb-16">
        <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }} className="flex items-center gap-3">
              <span className="h-px w-14 bg-gold" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold">Est. 2026 · Small batch</span>
            </motion.div>
            <TextReveal as="h1" className="mt-6 font-display text-[clamp(3.5rem,10.5vw,10.5rem)] leading-[0.88] tracking-[-0.03em]">
              A quieter
            </TextReveal>
            <TextReveal as="h1" delay={0.15} className="font-display text-[clamp(3.5rem,10.5vw,10.5rem)] italic leading-[0.88] tracking-[-0.03em] text-gold-gradient">
              luxury.
            </TextReveal>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="mt-8 max-w-md text-base text-foreground/80"
            >
              Small-batch skincare crafted with botanical actives and clinical intent. The result — skin that looks lit from within, and rituals worth returning to.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 1 }} className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link to="/shop" className="group flex items-center gap-3 rounded-full bg-gold-gradient px-8 py-4 text-xs uppercase tracking-[0.3em] text-ink">
                  Shop the ritual
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/story" className="flex items-center gap-3 rounded-full border border-border px-8 py-4 text-xs uppercase tracking-[0.3em] hover:border-gold hover:text-gold">
                  Our story
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, duration: 1.2, ease: easeLuxe }} className="relative hidden md:block">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <img src={assets.lineup} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass-strong rounded-2xl p-5">
                <p className="text-[10px] uppercase tracking-[0.4em] text-gold">The Collection</p>
                <p className="mt-1 font-display text-2xl">Four objects, one ritual</p>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 h-20 w-20 rounded-full border border-gold/30 animate-spin-slow" />
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full border border-gold/30 animate-spin-slow" />
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} className="mt-8 flex items-end justify-between border-t border-border/60 pt-6 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <div>Scroll to discover</div>
          <div className="hidden gap-8 md:flex">
            <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-gold text-gold" /> 4.9 · 1,500+ reviews</span>
            <span>Cruelty-free · Vegan</span>
            <span>Made in small batches</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function TickerBar() {
  return (
    <div className="overflow-hidden border-y border-border/60 bg-[#0a0906] py-8">
      <div className="flex animate-marquee whitespace-nowrap gap-16 font-display text-4xl italic text-beige/40 md:text-6xl">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex shrink-0 items-center gap-16 px-8">
            <span>ritualistic</span><span className="text-gold">✦</span>
            <span>botanical</span><span className="text-gold">✦</span>
            <span>clinical</span><span className="text-gold">✦</span>
            <span>small batch</span><span className="text-gold">✦</span>
            <span>quiet luxury</span><span className="text-gold">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturedCollection({ onQuickView }: { onQuickView: (p: Product) => void }) {
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-24 md:py-40">
      <div className="mb-16 grid gap-6 md:grid-cols-[2fr_1fr] md:items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Collection</p>
          <TextReveal as="h2" className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight">
            Four objects. One ritual.
          </TextReveal>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground md:justify-self-end md:text-right">
          Every formula lives at the intersection of botanical wisdom and dermatological precision. Nothing extra. Nothing missing.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => <ProductCard key={p.slug} product={p} index={i} onQuickView={onQuickView} />)}
      </div>
      <div className="mt-16 text-center">
        <Magnetic>
          <Link to="/shop" className="inline-flex items-center gap-3 rounded-full border border-gold/40 px-8 py-4 text-xs uppercase tracking-[0.3em] text-gold hover:bg-gold hover:text-ink transition">
            View the full ritual <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-24 md:py-40">
      <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-24">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl"
          >
            <img src={assets.stone} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}
            className="absolute -bottom-8 -right-8 hidden aspect-square w-56 overflow-hidden rounded-full border-4 border-background md:block"
          >
            <img src={assets.dew} alt="" className="h-full w-full object-cover" />
          </motion.div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Story</p>
          <TextReveal as="h2" className="mt-4 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
            Skincare, without the noise.
          </TextReveal>
          <p className="mt-8 text-base leading-relaxed text-foreground/80">
            MIMI Beauty was born in a small Los Angeles studio in 2026 — a quiet reaction to shelves full of promises. Our founder, a former biochemist, wanted a shorter list of objects. Real ones. Considered ones. Formulas dosed to work, packaged to last, and slow enough to become ritual.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            Every batch is made in numbered runs, hand-finished, and shipped in glass. Because what touches your skin should feel like something you chose, not something you were sold.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
            <Stat n="42+" label="botanical actives" />
            <Stat n="0" label="parabens, sulfates" />
            <Stat n="98%" label="would repurchase" />
          </div>
          <Link to="/story" className="mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold hover:opacity-80">
            Read the full story <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl text-gold-gradient">{n}</p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</p>
    </div>
  );
}

function Ingredients() {
  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6">
        <div className="mb-16 text-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Actives</p>
          <TextReveal as="h2" className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight">
            Botanically fluent. Clinically dosed.
          </TextReveal>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {ingredientsShowcase.map((ing, i) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-secondary/40 p-5 transition hover:border-gold/60"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex h-full flex-col justify-between">
                <Leaf className="h-5 w-5 text-gold" />
                <div>
                  <p className="font-display text-2xl">{ing.name}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">{ing.note}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/ingredients" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold hover:opacity-80">
            Explore the full library <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { icon: Droplet, title: "72-hour hydration", copy: "Sustained moisture through ceramides and hyaluronic acid at clinically active levels." },
    { icon: Sparkles, title: "Visible luminosity", copy: "Niacinamide and vitamin C work in tandem to unify tone in as little as 14 days." },
    { icon: ShieldCheck, title: "Barrier resilience", copy: "Formulas engineered to reinforce, not disrupt, the skin's microbiome." },
    { icon: Leaf, title: "Botanically true", copy: "Ingredients sourced with intention. Small farms, fair trade, traceable origins." },
  ];
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-24 md:py-32">
      <div className="mb-14 grid gap-6 md:grid-cols-[1fr_2fr] md:items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Why MIMI</p>
          <TextReveal as="h2" className="mt-4 font-display text-5xl leading-[0.95] md:text-6xl">
            Effects you can feel.
          </TextReveal>
        </div>
        <p className="max-w-lg text-sm text-muted-foreground md:justify-self-end">Every promise, backed by science and time. Every formula, tested on humans — never animals — over months, not weeks.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-secondary/30 p-8 hover-lift"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/5 blur-3xl transition group-hover:bg-gold/20" />
            <it.icon className="h-6 w-6 text-gold" />
            <h3 className="mt-6 font-display text-2xl">{it.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{it.copy}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Routine() {
  const steps = [
    { i: "01", icon: Sun, name: "Morning", title: "Awaken", copy: "Cleanse. Two drops of Dew. Sunscreen — always.", product: products[0] },
    { i: "02", icon: Droplet, name: "Midday", title: "Refresh", copy: "A veil of Hálo through lengths, a mist of hydration on skin.", product: products[3] },
    { i: "03", icon: Leaf, name: "Pre-wash", title: "Prepare", copy: "Massage Herbé into the scalp. Ten minutes of quiet.", product: products[2] },
    { i: "04", icon: Moon, name: "Evening", title: "Restore", copy: "Cleanse. Dew again. A palmful of Hálo on damp skin.", product: products[1] },
  ];
  return (
    <section className="relative py-24 md:py-40 bg-[#080706] gold-hairline">
      <div className="mx-auto max-w-[1500px] px-6">
        <div className="mb-16 text-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Ritual</p>
          <TextReveal as="h2" className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95]">
            Four steps to lit-from-within.
          </TextReveal>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-background p-6 hover-lift"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-5xl text-gold/40">{s.i}</span>
                <s.icon className="h-5 w-5 text-gold" />
              </div>
              <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-gold">{s.name}</p>
              <h3 className="mt-2 font-display text-3xl">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.copy}</p>
              <Link to="/product/$slug" params={{ slug: s.product.slug }} className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <img src={s.product.image} alt="" className="h-14 w-12 rounded-md object-cover" />
                <div>
                  <p className="font-display text-base">{s.product.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">${s.product.price}</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 text-gold" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellers({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const bs = [...products].sort((a, b) => b.rating - a.rating).slice(0, 3);
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-24 md:py-32">
      <div className="mb-14 flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Loved most</p>
          <TextReveal as="h2" className="mt-4 font-display text-5xl md:text-7xl">Best sellers.</TextReveal>
        </div>
        <Link to="/shop" className="hidden text-xs uppercase tracking-[0.3em] text-gold hover:opacity-80 md:inline">See all →</Link>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {bs.map((p, i) => <ProductCard key={p.slug} product={p} index={i} onQuickView={onQuickView} />)}
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-24 md:py-32">
      <div className="mb-12 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Proof</p>
          <TextReveal as="h2" className="mt-4 font-display text-5xl md:text-7xl">Four weeks. Real skin.</TextReveal>
        </div>
        <p className="max-w-md text-sm text-muted-foreground md:justify-self-end">Unretouched, in natural light. Sofia, 34 — daily Dew serum + Hálo body oil.</p>
      </div>
      <BeforeAfter before={assets.stone} after={assets.water} />
    </section>
  );
}

function LifestyleVideo() {
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
        className="relative aspect-[21/9] overflow-hidden rounded-3xl"
      >
        <video
          autoPlay muted loop playsInline poster={assets.water}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="https://cdn.pixabay.com/video/2024/03/15/203434-923133925_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Chapter · 01</p>
            <p className="mt-3 font-display text-4xl md:text-6xl">A morning, illuminated.</p>
          </div>
          <button className="hidden h-16 w-16 place-items-center rounded-full bg-gold-gradient text-ink md:grid animate-pulse-gold">
            ▶
          </button>
        </div>
      </motion.div>
    </section>
  );
}
