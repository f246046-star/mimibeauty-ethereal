import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useWishlist } from "@/lib/wishlist";
import { useCart } from "@/lib/cart";
import { products } from "@/lib/products";

export function WishlistDrawer() {
  const { open, setOpen, toggle } = useWishlist();
  const { products: pick } = useWishlist();
  const { add } = useCart();
  const items = pick(products);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-md" />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col bg-[#0a0908]"
          >
            <div className="flex items-center justify-between border-b border-border px-8 py-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Loved</p>
                <h3 className="font-display text-3xl">Wishlist</h3>
              </div>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-gold hover:text-gold">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-8 py-8">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <Heart className="mx-auto h-6 w-6 text-gold" />
                    <p className="mt-4 font-display text-3xl">Nothing loved — yet.</p>
                    <Link to="/shop" onClick={() => setOpen(false)} className="mt-6 inline-block rounded-full bg-gold px-6 py-3 text-xs uppercase tracking-widest text-ink">Explore</Link>
                  </div>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((p) => (
                    <li key={p.slug} className="flex gap-4">
                      <Link to="/product/$slug" params={{ slug: p.slug }} onClick={() => setOpen(false)} className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{p.category}</p>
                        <p className="mt-1 truncate font-display text-xl">{p.name}</p>
                        <p className="text-xs text-muted-foreground">${p.price}</p>
                        <div className="mt-3 flex gap-2">
                          <button onClick={() => { add(p); toggle(p.slug); }} className="flex items-center gap-1 rounded-full bg-gold px-4 py-2 text-[10px] uppercase tracking-widest text-ink">
                            <ShoppingBag className="h-3 w-3" /> Add
                          </button>
                          <button onClick={() => toggle(p.slug)} className="rounded-full border border-border px-4 py-2 text-[10px] uppercase tracking-widest">Remove</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
