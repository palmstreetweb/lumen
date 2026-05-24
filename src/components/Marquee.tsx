"use client";

import { motion, useReducedMotion } from "motion/react";

const phrases = [
  "Less, held longer.",
  "Print, mailed slowly.",
  "Long sentences, on purpose.",
  "Four issues a year.",
  "Practitioners, in their own rooms.",
];

/**
 * Signature motion moment — a slowly drifting typographic marquee.
 * Honors reduced-motion by becoming a static centered phrase.
 */
export default function Marquee() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section className="bg-ink text-bg overflow-hidden border-t border-rule">
        <div className="py-16 text-center font-serif italic text-3xl">
          {phrases[0]}
        </div>
      </section>
    );
  }

  const loop = [...phrases, ...phrases];

  return (
    <section className="bg-ink text-bg overflow-hidden border-t border-rule">
      <motion.div
        className="flex whitespace-nowrap py-14 md:py-20"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 38, ease: "linear", repeat: Infinity }}
      >
        {loop.map((phrase, i) => (
          <span
            key={`${phrase}-${i}`}
            className="font-serif italic text-[clamp(2.5rem,7vw,5.5rem)] mr-12 md:mr-20 leading-none flex items-center gap-12 md:gap-20"
          >
            {phrase}
            <span className="text-accent inline-block h-3 w-3 md:h-4 md:w-4 rounded-full" />
          </span>
        ))}
      </motion.div>
    </section>
  );
}
