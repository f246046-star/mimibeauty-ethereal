import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Link } from "@tanstack/react-router";

export function CartDrawer() {
  const { open, setOpen, lines, remove, setQty, subtotal, count } = useCart();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-md"
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col bg-[#0a0908] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-8 py-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Your Ritual</p>
                <h3 className="font-display text-3xl">Cart · {count}</h3>
              </div>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-gold hover:text-gold">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-8 py-8">
              {lines.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <p className="font-display text-3xl">Your cart is quiet.</p>
                    <p className="mt-3 text-sm text-muted-foreground">Discover a ritual made for you.</p>
                    <Link to="/shop" onClick={() => setOpen(false)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs uppercase tracking-widest text-ink">Shop <ArrowRight className="h-3 w-3" /></Link>
                  </div>
                </div>
              ) : (
                <ul className="space-y-6">
                  {lines.map(({ product, qty }) => (
                    <li key={product.slug} className="flex gap-4 border-b border-border/60 pb-6">
                      <div className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{product.category}</p>
                            <p className="mt-1 truncate font-display text-xl">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.size}</p>
                          </div>
                          <button onClick={() => remove(product.slug)} className="text-muted-foreground hover:text-foreground">
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-border px-1">
                            <button onClick={() => setQty(product.slug, qty - 1)} className="grid h-7 w-7 place-items-center"><Minus className="h-3 w-3" /></button>
                            <span className="w-6 text-center text-sm">{qty}</span>
                            <button onClick={() => setQty(product.slug, qty + 1)} className="grid h-7 w-7 place-items-center"><Plus className="h-3 w-3" /></button>
                          </div>
                          <p className="font-display text-lg">${(product.price * qty).toFixed(2)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {lines.length > 0 && (
              <div className="border-t border-border px-8 py-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground uppercase tracking-widest text-xs">Subtotal</span>
                  <span className="font-display text-2xl">${subtotal.toFixed(2)}</span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">Shipping and taxes calculated at checkout.</p>
                <Link to="/checkout" onClick={() => setOpen(false)} className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-gold-gradient py-4 text-xs uppercase tracking-[0.3em] font-medium text-ink transition hover:opacity-90">
                  Checkout <ArrowRight className="h-3 w-3" />
                </Link>
                <Link to="/cart" onClick={() => setOpen(false)} className="mt-3 block text-center text-[11px] uppercase tracking-widest text-muted-foreground hover:text-gold">View full cart</Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
