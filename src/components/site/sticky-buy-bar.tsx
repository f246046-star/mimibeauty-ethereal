import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function StickyBuyBar({ product }: { product: Product }) {
  const [show, setShow] = useState(false);
  const { add } = useCart();
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-[min(700px,95vw)] items-center gap-4 rounded-full glass-strong p-2 pl-4"
        >
          <img src={product.image} alt="" className="h-12 w-12 rounded-full object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-lg">{product.name}</p>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">${product.price} · {product.size}</p>
          </div>
          <button onClick={() => add(product)} className="flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-[11px] uppercase tracking-[0.3em] text-ink">
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
