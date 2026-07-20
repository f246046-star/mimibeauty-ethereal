import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "./products";

type Ctx = {
  items: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
  clear: () => void;
  count: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  products: (all: Product[]) => Product[];
};

const C = createContext<Ctx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("mimi-wishlist");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem("mimi-wishlist", JSON.stringify(items));
  }, [items]);

  const value = useMemo<Ctx>(() => ({
    items,
    has: (s) => items.includes(s),
    toggle: (s) => setItems((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s])),
    clear: () => setItems([]),
    count: items.length,
    open,
    setOpen,
    products: (all) => all.filter((p) => items.includes(p.slug)),
  }), [items, open]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useWishlist() {
  const c = useContext(C);
  if (!c) throw new Error("useWishlist outside WishlistProvider");
  return c;
}
