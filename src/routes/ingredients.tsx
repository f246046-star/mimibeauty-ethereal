import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { ingredientsShowcase } from "@/lib/products";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/ingredients")({
  head: () => ({ meta: [{ title: "Ingredients · MIMI Beauty" }, { name: "description", content: "The botanical actives and clinical molecules behind MIMI Beauty formulas." }] }),
  component: Ingredients,
});

function Ingredients() {
  return (
    <div className="bg-editorial">
      <section className="mx-auto max-w-[1200px] px-6 pt-24 pb-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Library</p>
        <TextReveal as="h1" className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">Botanical. Clinical.</TextReveal>
        <p className="mx-auto mt-6 max-w-lg text-muted-foreground">Every molecule earns its place. Sourced with intention, dosed for effect, and paired with restraint.</p>
      </section>
      <section className="mx-auto grid max-w-[1500px] gap-4 px-6 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {ingredientsShowcase.map((ing, i) => (
          <motion.div key={ing.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.05 }} className="group rounded-2xl border border-border bg-secondary/40 p-8 hover-lift">
            <Leaf className="h-6 w-6 text-gold" />
            <h2 className="mt-6 font-display text-4xl">{ing.name}</h2>
            <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-gold">{ing.note}</p>
            <p className="mt-6 text-sm text-muted-foreground">Sourced from small farms and dosed at the clinically active percentage. Formulated to work in harmony with the skin's natural barrier — never against it.</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
