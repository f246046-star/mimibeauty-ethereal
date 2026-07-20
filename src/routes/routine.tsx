import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sun, Moon, Droplet, Leaf } from "lucide-react";
import { products } from "@/lib/products";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/routine")({
  head: () => ({ meta: [{ title: "The Ritual · MIMI Beauty" }, { name: "description", content: "A four-step ritual for lit-from-within skin, morning through night." }] }),
  component: Routine,
});

const steps = [
  { i: "01", n: "Morning", icon: Sun, p: products[0], copy: "Cleanse with cool water. Two drops of Dew, pressed — not rubbed — into damp skin. Sunscreen, always." },
  { i: "02", n: "Midday", icon: Droplet, p: products[3], copy: "A satin veil of Hálo through lengths. A whisper on the collarbones. Reset." },
  { i: "03", n: "Pre-wash", icon: Leaf, p: products[2], copy: "Massage Herbé into a dry scalp. Ten unhurried minutes before cleansing. Optional glass of something warm." },
  { i: "04", n: "Evening", icon: Moon, p: products[1], copy: "Double-cleanse. Dew, again. A palmful of Hálo on damp skin — from décolleté down." },
];

function Routine() {
  return (
    <div className="bg-editorial">
      <section className="mx-auto max-w-[1200px] px-6 pt-24 pb-16 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Ritual</p>
        <TextReveal as="h1" className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">Four steps. Twice daily.</TextReveal>
      </section>
      <section className="mx-auto max-w-[1300px] px-6 pb-24">
        <div className="space-y-6">
          {steps.map((s, i) => (
            <motion.div key={s.i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.08 }}
              className="grid gap-6 rounded-3xl border border-border bg-secondary/30 p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10 md:p-12"
            >
              <span className="font-display text-7xl text-gold-gradient">{s.i}</span>
              <div>
                <div className="flex items-center gap-3">
                  <s.icon className="h-4 w-4 text-gold" />
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gold">{s.n}</p>
                </div>
                <h3 className="mt-3 font-display text-4xl">{s.p.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.copy}</p>
              </div>
              <Link to="/product/$slug" params={{ slug: s.p.slug }} className="flex items-center gap-4">
                <img src={s.p.image} className="h-20 w-16 rounded-md object-cover" alt="" />
                <span className="rounded-full border border-gold/40 px-5 py-2.5 text-[10px] uppercase tracking-widest text-gold">Shop</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
