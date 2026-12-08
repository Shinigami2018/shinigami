"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const facets = [
  "Short fiction, cinematography & software",
  "Computer science at MIST",
  "Open-source intelligence & defense",
  "Autonomous systems & space robotics",
];

export function HeroText() {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % facets.length);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="inline-flex items-center font-serif italic text-base sm:text-lg text-ink min-h-[1.6em]"
      aria-live="polite"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={facets[index]}
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.25, ease: "easeOut" }
          }
        >
          {facets[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
