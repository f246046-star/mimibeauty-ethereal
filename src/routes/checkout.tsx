import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Lock } from "lucide-react";
import { useCart } from "@/lib/cart";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout · MIMI Beauty" }] }),
  component: Checkout,
});

const steps = ["Contact", "Delivery", "Payment"] as const;

function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);
  const shipping = subtotal > 75 ? 0 : 8;
  const total = subtotal + shipping + subtotal * 0.08;

  if (placed) {
    return (
      <div className="bg-editorial grid min-h-[80vh] place-items-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold-gradient text-ink"><Check className="h-6 w-6" /></div>
          <p className="mt-8 text-[10px] uppercase tracking-[0.5em] text-gold">Order confirmed</p>
          <h1 className="mt-4 font-display text-6xl">Thank you.</h1>
          <p className="mt-4 text-muted-foreground">Your ritual is on its way. A confirmation is en route to your inbox.</p>
          <Link to="/shop" className="mt-8 inline-block rounded-full border border-gold px-8 py-4 text-xs uppercase tracking-widest text-gold">Continue exploring</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-editorial min-h-[70vh]">
      <section className="mx-auto max-w-[1300px] px-6 pt-16 pb-24">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Checkout</p>
        <TextReveal as="h1" className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9]">A quieter checkout.</TextReveal>

        <div className="mt-10 flex items-center gap-6 text-xs uppercase tracking-[0.3em]">
          {steps.map((s, i) => (
            <div key={s} className={`flex items-center gap-2 ${i === step ? "text-gold" : "text-muted-foreground"}`}>
              <span className={`grid h-7 w-7 place-items-center rounded-full border ${i === step ? "border-gold bg-gold text-ink" : i < step ? "border-gold text-gold" : "border-border"}`}>{i < step ? <Check className="h-3 w-3" /> : i + 1}</span>
              <span className="hidden sm:inline">{s}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <form onSubmit={(e) => { e.preventDefault(); if (step < 2) setStep(step + 1); else { setPlaced(true); clear(); } }} className="space-y-5 rounded-2xl border border-border bg-secondary/30 p-8">
            {step === 0 && (
              <>
                <Field label="Email" type="email" required />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="First name" required />
                  <Field label="Last name" required />
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <Field label="Address" required />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="City" required />
                  <Field label="Postcode" required />
                </div>
                <Field label="Country" defaultValue="United States" />
              </>
            )}
            {step === 2 && (
              <>
                <Field label="Card number" placeholder="•••• •••• •••• 4242" required />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry" placeholder="MM / YY" required />
                  <Field label="CVC" placeholder="•••" required />
                </div>
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground"><Lock className="h-3 w-3 text-gold" /> Encrypted end to end</p>
              </>
            )}
            <div className="flex items-center justify-between pt-4">
              {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="text-[11px] uppercase tracking-widest text-muted-foreground hover:text-gold">← Back</button> : <span />}
              <button type="submit" className="flex items-center gap-3 rounded-full bg-gold-gradient px-8 py-4 text-xs uppercase tracking-[0.3em] text-ink">
                {step === 2 ? "Place order" : "Continue"} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
          <aside className="h-fit rounded-2xl border border-border bg-secondary/30 p-8">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Order</p>
            <ul className="mt-6 space-y-4 border-b border-border pb-6">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-4">
                  <img src={product.image} alt="" className="h-16 w-14 rounded-md object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base">{product.name}</p>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Qty {qty}</p>
                  </div>
                  <p className="text-sm">${(product.price * qty).toFixed(2)}</p>
                </li>
              ))}
              {lines.length === 0 && <p className="text-sm text-muted-foreground">Your bag is empty.</p>}
            </ul>
            <div className="mt-6 flex justify-between font-display text-2xl">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] uppercase tracking-[0.35em] text-gold">{label}</span>
      <input {...rest} className="w-full rounded-full border border-border bg-black/40 px-5 py-3.5 text-sm outline-none focus:border-gold" />
    </label>
  );
}
