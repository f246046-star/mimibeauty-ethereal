import { useMemo } from "react";
import { motion } from "framer-motion";

export function Particles({ count = 24 }: { count?: number }) {
  const dots = useMemo(
    () => Array.from({ length: count }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      d: 6 + Math.random() * 10,
      s: 2 + Math.random() * 4,
      o: 0.15 + Math.random() * 0.35,
    })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((p, i) => (
        <motion.span
          key={i}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [-20, -80, -20], opacity: [0, p.o, 0] }}
          transition={{ duration: p.d, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
          className="absolute rounded-full bg-gold blur-[0.5px]"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s }}
        />
      ))}
    </div>
  );
}
