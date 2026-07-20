import { motion } from "framer-motion";
import { easeLuxe } from "@/lib/motion";

export function TextReveal({ children, className, delay = 0, as = "span" }: { children: string; className?: string; delay?: number; as?: "h1" | "h2" | "h3" | "p" | "span" }) {
  const words = children.split(" ");
  const Tag = motion[as] as typeof motion.h1;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] mr-[0.25em] align-baseline">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0, filter: "blur(6px)" },
              visible: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 1, ease: easeLuxe } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
