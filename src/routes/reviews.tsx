import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [{ title: "Reviews · MIMI Beauty" }, { name: "description", content: "Real reviews from the ritual-obsessed." }] }),
  component: Reviews,
});

const reviews = [
  { n: "Sofia L.", city: "Paris", t: "I've never had a serum this quiet and this effective. Skin looks lit from underneath after two weeks.", p: "Dew · Face Serum", r: 5 },
  { n: "Amara K.", city: "New York", t: "The Hálo body oil transformed my post-shower ritual.", p: "Hálo · Body Oil", r: 5 },
  { n: "Yuki T.", city: "Tokyo", t: "Herbé rebalanced my scalp in a way no salon ever managed.", p: "Herbé · Scalp", r: 5 },
  { n: "Elena V.", city: "Milan", t: "This brand feels like a secret. Every detail is considered.", p: "The Full Ritual", r: 5 },
  { n: "Naomi B.", city: "London", t: "Veil is the finishing serum I've been chasing for a decade.", p: "Veil · Hair Serum", r: 5 },
  { n: "Priya S.", city: "Mumbai", t: "Ceramides + niacinamide dosed exactly right. My barrier finally quieted down.", p: "Dew · Face Serum", r: 5 },
];

function Reviews() {
  return (
    <div className="bg-editorial">
      <section className="mx-auto max-w-[1200px] px-6 pt-24 pb-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">4.9 / 5 · 1,500+ reviews</p>
        <TextReveal as="h1" className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">Loved out loud.</TextReveal>
      </section>
      <section className="mx-auto grid max-w-[1500px] gap-4 px-6 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <div key={r.n + r.p} className="rounded-2xl border border-border bg-secondary/30 p-8">
            <div className="flex gap-0.5 text-gold">{Array.from({ length: r.r }).map((_, i) => <Star key={i} className="h-3 w-3 fill-gold" />)}</div>
            <p className="mt-5 font-display text-xl italic leading-snug">"{r.t}"</p>
            <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{r.n} · {r.city}</p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-gold">{r.p}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
