import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart · MIMI Beauty" }] }),
  component: CartPage,
});

function CartPage() {
  const { lines, remove, setQty, subtotal } = useCart();
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 8;
  return (
    <div className="bg-editorial min-h-[70vh]">
      <section className="mx-auto max-w-[1300px] px-6 pt-16 pb-24">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Your bag</p>
        <TextReveal as="h1" className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9]">The ritual, gathered.</TextReveal>
        {lines.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-border bg-secondary/30 p-16 text-center">
            <p className="font-display text-3xl">Your bag is quiet.</p>
            <Link to="/shop" className="mt-6 inline-block rounded-full bg-gold-gradient px-8 py-4 text-xs uppercase tracking-widest text-ink">Explore</Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-10 md:grid-cols-[1.6fr_1fr]">
            <ul className="divide-y divide-border rounded-2xl border border-border">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-6 p-6">
                  <img src={product.image} alt="" className="h-32 w-24 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-widest text-gold">{product.category}</p>
                    <p className="mt-1 font-display text-2xl">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.size}</p>
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-border px-1">
                        <button onClick={() => setQty(product.slug, qty - 1)} className="grid h-8 w-8 place-items-center"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-sm">{qty}</span>
                        <button onClick={() => setQty(product.slug, qty + 1)} className="grid h-8 w-8 place-items-center"><Plus className="h-3 w-3" /></button>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-display text-2xl">${(product.price * qty).toFixed(2)}</p>
                        <button onClick={() => remove(product.slug)} className="text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <aside className="h-fit rounded-2xl border border-border bg-secondary/30 p-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Order summary</p>
              <div className="mt-6 space-y-3 border-b border-border pb-6 text-sm">
                <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                <Row label="Shipping" value={shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`} />
                <Row label="Estimated tax" value={`$${(subtotal * 0.08).toFixed(2)}`} />
              </div>
              <div className="mt-6 flex justify-between">
                <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Total</p>
                <p className="font-display text-3xl">${(subtotal + shipping + subtotal * 0.08).toFixed(2)}</p>
              </div>
              <Link to="/checkout" className="mt-8 flex items-center justify-center gap-3 rounded-full bg-gold-gradient py-4 text-xs uppercase tracking-[0.3em] text-ink">
                Checkout <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{label}</span><span>{value}</span></div>;
}
