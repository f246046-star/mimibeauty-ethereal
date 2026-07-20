import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { easeLuxe } from "@/lib/motion";

export function ProductCard({ product, index = 0, onQuickView }: { product: Product; index?: number; onQuickView?: (p: Product) => void }) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const loved = has(product.slug);
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: index * 0.06, ease: easeLuxe }}
      className="group relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="absolute inset-0">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] group-hover:scale-110 group-hover:opacity-0"
            loading="lazy"
          />
          <img
            src={product.hoverImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-[1200ms] group-hover:opacity-100 group-hover:scale-110"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        </Link>

        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition group-hover:opacity-100">
          <button
            aria-label="Wishlist"
            onClick={(e) => { e.preventDefault(); toggle(product.slug); }}
            className="grid h-10 w-10 place-items-center rounded-full glass-strong text-foreground hover:text-gold"
          >
            <Heart className={`h-4 w-4 ${loved ? "fill-gold text-gold" : ""}`} />
          </button>
          {onQuickView && (
            <button
              aria-label="Quick view"
              onClick={(e) => { e.preventDefault(); onQuickView(product); }}
              className="grid h-10 w-10 place-items-center rounded-full glass-strong text-foreground hover:text-gold"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          onClick={(e) => { e.preventDefault(); add(product); }}
          className="absolute inset-x-3 bottom-3 flex translate-y-4 items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-[11px] font-medium uppercase tracking-[0.3em] text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingBag className="h-3.5 w-3.5" /> Add to bag
        </button>

        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.rating >= 4.9 && (
            <span className="rounded-full bg-black/50 px-3 py-1 text-[9px] uppercase tracking-[0.3em] text-gold backdrop-blur">Best seller</span>
          )}
        </div>
      </div>
      <Link to="/product/$slug" params={{ slug: product.slug }} className="block">
        <div className="mt-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold">{product.category}</p>
            <h3 className="mt-1.5 truncate font-display text-2xl">{product.name}</h3>
            <p className="mt-1 truncate text-xs text-muted-foreground">{product.tagline}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-xl">${product.price}</p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">{product.size}</p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
