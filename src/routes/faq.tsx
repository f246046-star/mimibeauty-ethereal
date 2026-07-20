import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ · MIMI Beauty" }, { name: "description", content: "Answers to the most-asked questions about MIMI Beauty formulas, shipping, and returns." }] }),
  component: FAQ,
});

const faqs = [
  ["Are your formulas cruelty-free?", "Always. MIMI Beauty is certified vegan and cruelty-free. We test on humans over months, never on animals."],
  ["Where do you ship?", "Worldwide. Complimentary shipping on orders over $75 in the US, and over $150 internationally."],
  ["What's your return policy?", "Thirty days from delivery, for any reason. If a formula doesn't earn its place on your counter, we take it back."],
  ["How are your products packaged?", "In heavy glass, recyclable aluminum, and FSC-certified paper. We ship carbon-neutral."],
  ["Are your products safe during pregnancy?", "Most are. We recommend consulting your OB before layering any active. Herbé is designed to be pregnancy-safe."],
  ["When will my order arrive?", "Ships in 1–2 business days from Los Angeles. US delivery in 3–5 days; international in 7–12."],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="bg-editorial">
      <section className="mx-auto max-w-[1000px] px-6 pt-24 pb-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Answered</p>
        <TextReveal as="h1" className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9]">Frequently, asked.</TextReveal>
      </section>
      <section className="mx-auto max-w-[900px] px-6 pb-32">
        <div className="divide-y divide-border rounded-3xl border border-border bg-secondary/30">
          {faqs.map(([q, a], i) => (
            <div key={q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left md:px-8">
                <span className="font-display text-xl md:text-2xl">{q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-gold transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm text-muted-foreground md:px-8">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
