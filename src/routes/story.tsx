import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TextReveal } from "@/components/site/text-reveal";
import { assets } from "@/lib/products";

export const Route = createFileRoute("/story")({
  head: () => ({ meta: [{ title: "Our Story · MIMI Beauty" }, { name: "description", content: "The story behind MIMI Beauty — a quieter luxury born in a Los Angeles studio." }] }),
  component: Story,
});

function Story() {
  return (
    <div className="bg-editorial">
      <section className="mx-auto max-w-[1200px] px-6 pt-24 pb-16 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Our Story</p>
        <TextReveal as="h1" className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">A quieter beginning.</TextReveal>
      </section>
      <section className="mx-auto grid max-w-[1300px] gap-12 px-6 pb-24 md:grid-cols-2 md:gap-16">
        <motion.img initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} src={assets.stone} className="aspect-[4/5] w-full rounded-3xl object-cover" alt="" />
        <div className="flex flex-col justify-center gap-6 text-foreground/80">
          <p className="font-display text-3xl">2026 — a small studio in Los Angeles.</p>
          <p>MIMI Beauty was born from a shorter list. A biochemist tired of maximalist shelves. A stylist chasing the calm of a real ritual. Four objects that would earn a place on the counter, and stay.</p>
          <p>Every formula is made in numbered small batches, hand-finished, and shipped in glass. We source ingredients from farms we visit, not warehouses we email. And we test everything on real skin over months — never on animals, never in weeks.</p>
          <p>The result is a wardrobe of skincare that behaves like couture: fewer pieces, better made, and yours for a long time.</p>
          <Link to="/shop" className="mt-4 inline-block rounded-full bg-gold-gradient px-8 py-4 text-xs uppercase tracking-[0.3em] text-ink w-fit">Meet the ritual</Link>
        </div>
      </section>
    </div>
  );
}
