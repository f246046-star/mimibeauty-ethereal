import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { products } from "@/lib/products";
import { Magnetic } from "./magnetic";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop", mega: true },
  { to: "/story", label: "Story" },
  { to: "/ingredients", label: "Ingredients" },
  { to: "/routine", label: "Routine" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();
  const { count: wishCount, setOpen: setWishOpen } = useWishlist();
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setOpen(false); setMega(false); }, [path]);

  return (
    <>
      <div className="relative z-50 overflow-hidden bg-[#0a0906] text-beige/80">
        <div className="flex animate-marquee whitespace-nowrap py-2.5 text-[10px] uppercase tracking-[0.4em]">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 gap-12 px-6">
              <span>Complimentary shipping over $75</span><span className="text-gold">◆</span>
              <span>Dermatologist tested</span><span className="text-gold">◆</span>
              <span>Cruelty free & vegan</span><span className="text-gold">◆</span>
              <span>Crafted in small batches</span><span className="text-gold">◆</span>
              <span>The Hálo body oil is here</span><span className="text-gold">◆</span>
            </div>
          ))}
        </div>
      </div>

      <motion.header
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(5,5,5,0.72)" : "rgba(5,5,5,0)",
          borderColor: scrolled ? "rgba(246,240,232,0.08)" : "rgba(246,240,232,0)",
        }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        onMouseLeave={() => setMega(false)}
      >
        <div className="mx-auto grid max-w-[1500px] grid-cols-[auto_1fr_auto] items-center gap-6 px-6 py-4 md:py-5">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40">
              <span className="font-display text-sm text-gold">M</span>
            </span>
            <span className="font-display text-[15px] tracking-[0.35em] md:text-base">
              MIMI <span className="text-gold-gradient">BEAUTY</span>
            </span>
          </Link>

          <nav className="hidden justify-center gap-9 text-[13px] uppercase tracking-[0.18em] lg:flex">
            {nav.map((n) => (
              <div key={n.to} onMouseEnter={() => setMega(!!n.mega)}>
                <Link
                  to={n.to}
                  className="group relative py-1 text-foreground/75 transition hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  {n.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-1 justify-self-end">
            <button onClick={() => setSearchOpen(true)} className="hidden h-10 w-10 place-items-center rounded-full text-foreground/70 hover:text-gold md:grid" aria-label="Search">
              <Search className="h-4 w-4" />
            </button>
            <button onClick={() => setWishOpen(true)} className="relative hidden h-10 w-10 place-items-center rounded-full text-foreground/70 hover:text-gold md:grid" aria-label="Wishlist">
              <Heart className="h-4 w-4" />
              {wishCount > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-ink">{wishCount}</span>}
            </button>
            <Magnetic>
              <button
                onClick={() => setCartOpen(true)}
                className="relative grid h-10 w-10 place-items-center rounded-full text-foreground/70 hover:text-gold"
                aria-label="Cart"
              >
                <ShoppingBag className="h-4 w-4" />
                {count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-ink">
                    {count}
                  </span>
                )}
              </button>
            </Magnetic>
            <button
              onClick={() => setOpen(true)}
              className="ml-1 grid h-10 w-10 place-items-center rounded-full text-foreground/70 lg:hidden"
              aria-label="Menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-x-0 top-full hidden border-t border-border/60 glass-strong lg:block"
            >
              <div className="mx-auto grid max-w-[1500px] grid-cols-[1fr_2fr] gap-10 px-6 py-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Explore</p>
                  <h3 className="mt-3 font-display text-4xl">The Ritual, curated.</h3>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground">Four small-batch objects. Every formula built around one truth: skin thrives on quiet, considered care.</p>
                  <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-gold">Shop all →</Link>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {products.map((p) => (
                    <Link key={p.slug} to="/product/$slug" params={{ slug: p.slug }} className="group">
                      <div className="aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      </div>
                      <p className="mt-3 font-display text-lg">{p.name}</p>
                      <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{p.category}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-start bg-background/85 pt-32 backdrop-blur-2xl"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mx-auto w-full max-w-2xl px-6" onClick={(e) => e.stopPropagation()}>
              <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Search</p>
              <input autoFocus placeholder="What are you searching for?" className="mt-3 w-full border-b border-border bg-transparent pb-4 font-display text-4xl outline-none placeholder:text-muted-foreground md:text-6xl" />
              <p className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">Try — Dew serum · Hálo body oil · Ceramides</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background"
          >
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-5">
              <span className="font-display text-lg tracking-[0.3em]">MIMI <span className="text-gold-gradient">BEAUTY</span></span>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-border">
                <X className="h-4 w-4" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
              className="flex flex-col gap-1 px-8 pt-12"
            >
              {nav.map((n) => (
                <motion.div key={n.to} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
                  <Link to={n.to} onClick={() => setOpen(false)} className="block font-display text-5xl tracking-tight text-foreground/90 py-1 hover:text-gold">
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex gap-3">
                <button onClick={() => { setOpen(false); setWishOpen(true); }} className="rounded-full border border-border px-5 py-3 text-xs uppercase tracking-widest">Wishlist ({wishCount})</button>
                <button onClick={() => { setOpen(false); setCartOpen(true); }} className="rounded-full bg-gold px-5 py-3 text-xs uppercase tracking-widest text-ink">Cart ({count})</button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
