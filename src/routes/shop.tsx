import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { products, categories, collections } from "@/lib/products";
import { ProductCard } from "@/components/site/product-card";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion } from "framer-motion";
import { QuickView } from "@/components/site/quick-view";
import type { Product } from "@/lib/products";
import { TextReveal } from "@/components/site/text-reveal";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop · MIMI Beauty" },
      { name: "description", content: "Shop MIMI Beauty's ritualistic skincare and body oils. Small-batch luxury formulas." },
      { property: "og:title", content: "Shop · MIMI Beauty" },
      { property: "og:description", content: "Ritualistic skincare and body oils." },
    ],
  }),
  component: Shop,
});

const PER_PAGE = 8;

function Shop() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [col, setCol] = useState("All");
  const [max, setMax] = useState(100);
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [page, setPage] = useState(1);
  const [qv, setQv] = useState<Product | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  // duplicate products to make pagination meaningful
  const catalog = useMemo(() => {
    return [...products, ...products.map((p) => ({ ...p, slug: p.slug + "-alt" })), ...products.map((p) => ({ ...p, slug: p.slug + "-limited", tagline: p.tagline + " · Limited" }))].slice(0, 12);
  }, []);

  const filtered = useMemo(() => {
    let list = catalog.filter((p) => products.some((op) => p.slug.startsWith(op.slug))); // keep valid
    list = catalog;
    if (cat !== "All") list = list.filter((p) => p.category === cat);
    if (col !== "All") list = list.filter((p) => p.collection.toLowerCase() === col.toLowerCase());
    list = list.filter((p) => p.price <= max);
    if (q.trim()) list = list.filter((p) => (p.name + p.tagline + p.description).toLowerCase().includes(q.toLowerCase()));
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [q, cat, col, max, sort, catalog]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const chips = ["All", ...Array.from(new Set(products.map((p) => p.category))), ...categories.filter((c) => !products.some((p) => p.category === c))];
  const cols = ["All", ...collections.map((c) => c.name.replace(" Collection", ""))];

  const activeCount = (cat !== "All" ? 1 : 0) + (col !== "All" ? 1 : 0) + (max < 100 ? 1 : 0);

  const reset = () => { setCat("All"); setCol("All"); setMax(100); setPage(1); };

  return (
    <div className="bg-editorial">
      <section className="mx-auto max-w-[1500px] px-6 pt-16 pb-8 md:pt-24">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Wardrobe</p>
        <TextReveal as="h1" className="mt-4 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-[-0.03em]">
          Shop the ritual.
        </TextReveal>
        <p className="mt-6 max-w-lg text-muted-foreground">Four objects. Endless combinations. Every formula clinically dosed and small-batch bottled in glass.</p>
      </section>

      <section className="sticky top-[73px] z-30 border-y border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-3 px-6 py-4">
          <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search products, ingredients, rituals…" className="w-full bg-transparent text-sm outline-none" />
          </div>
          <button onClick={() => setFilterOpen(true)} className="flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-2.5 text-xs uppercase tracking-widest md:hidden">
            <SlidersHorizontal className="h-4 w-4" /> Filter {activeCount > 0 && <span className="rounded-full bg-gold px-2 text-[10px] text-ink">{activeCount}</span>}
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-full border border-border bg-secondary/40 px-4 py-2.5 text-sm">
            <option value="featured">Featured</option>
            <option value="price-asc">Price · Low</option>
            <option value="price-desc">Price · High</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-10 px-6 py-12 md:grid-cols-[240px_1fr]">
        <aside className={`${filterOpen ? "fixed inset-0 z-50 overflow-y-auto bg-background p-6" : "hidden"} md:sticky md:top-40 md:block md:h-fit md:bg-transparent md:p-0`}>
          <div className="mb-4 flex items-center justify-between md:hidden">
            <p className="font-display text-2xl">Filter</p>
            <button onClick={() => setFilterOpen(false)}><X className="h-5 w-5" /></button>
          </div>
          <FilterGroup title="Category">
            {chips.map((c) => (
              <FilterOption key={c} active={cat === c} onClick={() => { setCat(c); setPage(1); }}>{c}</FilterOption>
            ))}
          </FilterGroup>
          <FilterGroup title="Collection">
            {cols.map((c) => (
              <FilterOption key={c} active={col === c} onClick={() => { setCol(c); setPage(1); }}>{c}</FilterOption>
            ))}
          </FilterGroup>
          <FilterGroup title={`Price · Up to $${max}`}>
            <input type="range" min={20} max={100} value={max} onChange={(e) => { setMax(+e.target.value); setPage(1); }} className="w-full accent-[var(--gold)]" />
          </FilterGroup>
          {activeCount > 0 && (
            <button onClick={reset} className="mt-4 w-full rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-widest text-gold">Reset filters</button>
          )}
        </aside>

        <div>
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{filtered.length} objects</p>
          {paged.length === 0 ? (
            <p className="py-24 text-center text-muted-foreground">No products match this ritual — yet.</p>
          ) : (
            <motion.div layout className="grid grid-cols-1 gap-x-4 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {paged.map((p, i) => <ProductCard key={p.slug} product={p} index={i} onQuickView={setQv} />)}
            </motion.div>
          )}
          {totalPages > 1 && (
            <div className="mt-16 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`h-10 w-10 rounded-full text-xs transition ${page === i + 1 ? "bg-gold text-ink" : "border border-border hover:border-gold"}`}>
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
      <QuickView product={qv} onClose={() => setQv(null)} />
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 border-b border-border/60 pb-6">
      <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gold">{title}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
function FilterOption({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-widest transition ${active ? "border-gold bg-gold text-ink" : "border-border hover:border-gold/50"}`}>{children}</button>
  );
}
