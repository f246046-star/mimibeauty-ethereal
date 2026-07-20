import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Newsletter() {
  return (
    <section className="relative mx-auto max-w-[1500px] px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative overflow-hidden rounded-[2rem] border border-gold/20 bg-editorial p-14 text-center md:p-24 grain"
      >
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Private list</p>
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1] md:text-8xl">
          Rituals worth <em className="text-gold-gradient not-italic">returning</em> to.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm text-muted-foreground">Early access to drops. Editorial letters on ritual, skin, and slow living. Delivered on Sundays. Never noise.</p>
        <form className="mx-auto mt-10 flex max-w-lg overflow-hidden rounded-full border border-border bg-black/40">
          <input type="email" placeholder="your@email.com" className="w-full bg-transparent px-6 py-4 text-sm outline-none" />
          <button className="flex items-center gap-2 bg-gold-gradient px-6 text-[11px] uppercase tracking-[0.3em] font-medium text-ink transition hover:opacity-90">
            Subscribe <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </motion.div>
    </section>
  );
}
