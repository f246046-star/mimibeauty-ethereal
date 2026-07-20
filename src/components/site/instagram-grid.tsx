import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { assets } from "@/lib/products";

export function InstagramGrid() {
  const tiles = [assets.dew, assets.veil, assets.herbe, assets.halo, assets.water, assets.stone, assets.lineup, assets.water];
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">@mimibeauty</p>
          <h2 className="mt-3 font-display text-5xl md:text-7xl">Rituals, in the wild.</h2>
        </div>
        <a href="#" className="hidden items-center gap-2 rounded-full border border-border px-5 py-3 text-[11px] uppercase tracking-widest hover:border-gold hover:text-gold md:inline-flex">
          <Instagram className="h-4 w-4" /> Follow
        </a>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {tiles.map((src, i) => (
          <motion.a
            key={i}
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
            className="group relative block aspect-square overflow-hidden rounded-xl bg-secondary"
          >
            <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
            <div className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition group-hover:opacity-100">
              <Instagram className="h-6 w-6 text-beige" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
