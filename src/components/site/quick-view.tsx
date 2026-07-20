import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Heart, Star } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { Link } from "@tanstack/react-router";

export function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md" />
          <motion.div
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed left-1/2 top-1/2 z-[91] w-[min(1100px,95vw)] max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl glass-strong"
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-border bg-background/60 hover:text-gold">
              <X className="h-4 w-4" />
            </button>
            <div className="grid gap-0 md:grid-cols-2">
              <div className="relative aspect-square bg-secondary md:aspect-auto">
                <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center gap-5 p-10 md:p-14">
                <p className="text-[10px] uppercase tracking-[0.4em] text-gold">{product.category}</p>
                <h2 className="font-display text-5xl leading-none">{product.name}</h2>
                <p className="text-sm text-muted-foreground">{product.description}</p>
                <div className="flex items-center gap-3 text-sm">
                  <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-gold text-gold" /> {product.rating}</span>
                  <span className="text-muted-foreground">· {product.reviews} reviews</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.benefits.map((b) => (
                    <span key={b} className="rounded-full border border-border px-3 py-1 text-[10px] uppercase tracking-widest">{b}</span>
                  ))}
                </div>
                <p className="font-display text-3xl">${product.price} <span className="text-sm text-muted-foreground">· {product.size}</span></p>
                <div className="flex gap-3">
                  <button onClick={() => { add(product); onClose(); }} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient py-4 text-xs uppercase tracking-[0.3em] text-ink">
                    <ShoppingBag className="h-3.5 w-3.5" /> Add to bag
                  </button>
                  <button onClick={() => toggle(product.slug)} className="grid h-14 w-14 place-items-center rounded-full border border-border hover:border-gold">
                    <Heart className={`h-4 w-4 ${has(product.slug) ? "fill-gold text-gold" : ""}`} />
                  </button>
                </div>
                <Link to="/product/$slug" params={{ slug: product.slug }} onClick={onClose} className="text-center text-[11px] uppercase tracking-widest text-gold hover:opacity-80">View full details →</Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
