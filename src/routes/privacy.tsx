import { createFileRoute } from "@tanstack/react-router";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy · MIMI Beauty" }] }),
  component: () => (
    <div className="bg-editorial">
      <article className="mx-auto max-w-[820px] px-6 pt-24 pb-32">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Policy</p>
        <TextReveal as="h1" className="mt-4 font-display text-6xl md:text-7xl leading-[0.95]">Privacy.</TextReveal>
        <div className="mt-10 space-y-6 text-foreground/80">
          <p>MIMI Beauty collects only what we need to fulfill your order and improve your ritual — nothing more. We never sell your data.</p>
          <p><strong className="text-gold">What we collect.</strong> Your name, shipping address, email, and order history. Payment details are handled by our processor and never touch our servers.</p>
          <p><strong className="text-gold">How we use it.</strong> To ship your order, respond to questions, and — with your permission — send you occasional letters.</p>
          <p><strong className="text-gold">Your rights.</strong> Access, correct, or delete your data at any time by writing to <span className="text-gold">privacy@mimibeauty.com</span>.</p>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Last updated · 2026</p>
        </div>
      </article>
    </div>
  ),
});
