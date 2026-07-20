import { createFileRoute, Link } from "@tanstack/react-router";
import { useWishlist } from "@/lib/wishlist";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/product-card";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist · MIMI Beauty" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const { products: pick } = useWishlist();
  const items = pick(products);
  return (
    <div className="bg-editorial min-h-[70vh]">
      <section className="mx-auto max-w-[1500px] px-6 pt-16 pb-24">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Loved</p>
        <TextReveal as="h1" className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9]">Your wishlist.</TextReveal>
        {items.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-border bg-secondary/30 p-16 text-center">
            <p className="font-display text-3xl">Nothing loved — yet.</p>
            <Link to="/shop" className="mt-6 inline-block rounded-full bg-gold-gradient px-8 py-4 text-xs uppercase tracking-widest text-ink">Discover</Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        )}
      </section>
    </div>
  );
}
