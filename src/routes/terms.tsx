import { createFileRoute } from "@tanstack/react-router";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms · MIMI Beauty" }] }),
  component: () => (
    <div className="bg-editorial">
      <article className="mx-auto max-w-[820px] px-6 pt-24 pb-32">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Terms</p>
        <TextReveal as="h1" className="mt-4 font-display text-6xl md:text-7xl leading-[0.95]">Terms of service.</TextReveal>
        <div className="mt-10 space-y-6 text-foreground/80">
          <p>By using mimibeauty.com you agree to the following, written in plain language and worth reading once.</p>
          <p><strong className="text-gold">Orders.</strong> Prices are in US dollars. We reserve the right to correct pricing errors and cancel orders where necessary — with a full refund if we do.</p>
          <p><strong className="text-gold">Shipping.</strong> Ships in 1–2 business days from Los Angeles. Complimentary over $75 in the US.</p>
          <p><strong className="text-gold">Returns.</strong> Thirty days from delivery for any reason. Ritual should feel right.</p>
          <p><strong className="text-gold">Content.</strong> All imagery, formulas, and copy are property of MIMI Beauty and its collaborators.</p>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Last updated · 2026</p>
        </div>
      </article>
    </div>
  ),
});
