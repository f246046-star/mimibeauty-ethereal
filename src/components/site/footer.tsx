import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Music2 } from "lucide-react";

export function Footer() {
  const groups = [
    { title: "Shop", links: [["Shop All", "/shop"], ["Best Sellers", "/shop"], ["The Ritual", "/routine"], ["Ingredients", "/ingredients"]] as const },
    { title: "Discover", links: [["Our Story", "/story"], ["About", "/about"], ["Journal", "/blog"], ["Reviews", "/reviews"]] as const },
    { title: "Care", links: [["Contact", "/contact"], ["FAQ", "/faq"], ["Privacy", "/privacy"], ["Terms", "/terms"]] as const },
  ];
  return (
    <footer className="relative mt-40 border-t border-border/60 bg-[#070604] pt-24 grain">
      <div className="mx-auto max-w-[1500px] px-6 pb-16">
        <div className="flex flex-col items-center gap-4 pb-16 text-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Est. 2026 · Small batch</p>
          <h2 className="text-beige-gradient font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-tighter">
            mimibeauty
          </h2>
          <p className="max-w-lg text-sm text-muted-foreground">A quieter kind of luxury. Botanical actives, clinical results, rituals worth returning to.</p>
        </div>

        <div className="grid gap-12 border-t border-border/60 pt-16 md:grid-cols-[1.6fr_repeat(3,1fr)_1.4fr]">
          <div>
            <p className="font-display text-2xl">MIMI <span className="text-gold-gradient">BEAUTY</span></p>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Ritualistic skincare crafted in small batches. Botanical actives, clinical results, quiet luxury.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Los Angeles · Paris</p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-gold">{g.title}</h4>
              <ul className="space-y-3 text-sm">
                {g.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-foreground/70 transition hover:text-gold">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-gold">The Letter</h4>
            <p className="mb-4 text-sm text-muted-foreground">Rituals, drops, and quiet things. Never noise.</p>
            <form className="flex overflow-hidden rounded-full border border-border bg-black/40">
              <input type="email" placeholder="your@email.com" className="w-full bg-transparent px-4 py-3 text-sm outline-none" />
              <button className="bg-gold-gradient px-5 text-xs uppercase tracking-widest font-medium text-ink transition hover:opacity-90">Join</button>
            </form>
            <div className="mt-5 flex gap-2">
              {[Instagram, Facebook, Music2].map((I, i) => (
                <a key={i} className="grid h-10 w-10 place-items-center rounded-full border border-border transition hover:border-gold hover:text-gold" href="#" aria-label="social">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        © 2026 MIMI Beauty — All rituals reserved
      </div>
    </footer>
  );
}
