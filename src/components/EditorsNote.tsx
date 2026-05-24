"use client";

import { motion, useReducedMotion } from "motion/react";
import { editorsNote } from "@/lib/content";

export default function EditorsNote() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="px-6 lg:px-10 py-20 md:py-32 border-t border-rule">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
            §01
          </div>
          <div className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted">
            {editorsNote.attribution}
          </div>
        </div>

        <motion.div
          className="lg:col-span-9 lg:col-start-4"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-2xl md:text-3xl lg:text-[2.5rem] leading-[1.25] text-ink display-tight">
            <span className="text-accent text-4xl md:text-5xl mr-1 align-top leading-none">&ldquo;</span>
            {editorsNote.body}
          </p>
          <p className="mt-8 font-serif italic text-xl text-ink-muted">
            — {editorsNote.signoff}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
