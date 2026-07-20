import { AnimatePresence, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";

export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none fixed inset-0 z-[150] bg-gold-gradient origin-bottom"
        style={{ transformOrigin: "bottom" }}
      />
    </AnimatePresence>
  );
}
