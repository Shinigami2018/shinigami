"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const facets = [
  "Short fiction, cinematography & software",
  "Computer science at MIST",
  "Open-source intelligence & defense",
  "Autonomous systems & space robotics",
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      className="inline-flex items-center font-serif text-base text-ink min-h-6"
      aria-live="polite"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={facets[index]}
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.24, ease: EASE_OUT_EXPO }
          }
        >
          {facets[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
