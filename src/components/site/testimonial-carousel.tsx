import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight, Star } from "lucide-react";

const items = [
  { name: "Sofia L.", city: "Paris", text: "I've never had a serum this quiet and this effective. Skin looks lit from underneath after two weeks.", product: "Dew · Face Serum", rating: 5 },
  { name: "Amara K.", city: "New York", text: "The Hálo body oil transformed my post-shower ritual. My skin drinks it in — no residue, just a soft satin glow.", product: "Hálo · Body Oil", rating: 5 },
  { name: "Yuki T.", city: "Tokyo", text: "Herbé rebalanced my scalp in a way no expensive salon treatment ever managed. My hair feels alive.", product: "Herbé · Scalp", rating: 5 },
  { name: "Elena V.", city: "Milan", text: "This brand feels like a secret. Every detail — the weight of the bottle, the scent, the ritual — is considered.", product: "The Full Ritual", rating: 5 },
];

export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  const t = items[i];
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#0a0908] p-12 md:p-20 grain">
      <Quote className="absolute -top-4 left-8 h-32 w-32 text-gold/10" strokeWidth={0.5} />
      <div className="mx-auto max-w-3xl">
        <div className="flex gap-1 text-gold">
          {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-gold" />)}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
            transition={{ duration: 0.6 }}
            className="mt-6 font-display text-3xl leading-tight md:text-5xl"
          >
            “{t.text}”
          </motion.p>
        </AnimatePresence>
        <div className="mt-10 flex items-center justify-between">
          <div>
            <p className="font-display text-lg">{t.name}</p>
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{t.city} · {t.product}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setI((i - 1 + items.length) % items.length)} className="grid h-11 w-11 place-items-center rounded-full border border-border hover:border-gold hover:text-gold"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={() => setI((i + 1) % items.length)} className="grid h-11 w-11 place-items-center rounded-full border border-border hover:border-gold hover:text-gold"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
