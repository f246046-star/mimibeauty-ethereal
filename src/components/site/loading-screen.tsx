import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("mimi-loaded")) return;
    setShow(true);
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("mimi-loaded", "1");
    }, 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[#050505]"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
              className="text-[10px] uppercase tracking-[0.5em] text-gold"
            >
              MIMI · BEAUTY
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: [0.6, 0, 0.2, 1] }}
              className="h-px w-[220px] origin-left bg-gold-gradient"
            />
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="font-display text-xs italic text-beige/60">
              a quieter luxury
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
