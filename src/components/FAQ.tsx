"use client";

import { motion, useReducedMotion } from "motion/react";
import { faqContent } from "@/lib/content";

export default function FAQ() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="faq" className="px-6 lg:px-10 py-20 md:py-32 border-t border-rule bg-bg-section">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted mb-4">
            §06 — Frequently asked
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-ink display-tight leading-[0.95]">
            {faqContent.heading}
          </h2>
        </div>

        <div className="lg:col-span-8 border-t border-rule">
          {faqContent.items.map((item, i) => (
            <motion.details
              key={item.question}
              className="group border-b border-rule py-6 cursor-pointer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <summary className="list-none flex items-start justify-between gap-6 font-serif text-xl md:text-2xl text-ink hover:text-accent transition-colors">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="relative inline-block w-4 h-4 mt-2 text-ink-soft group-open:text-accent shrink-0"
                >
                  <span className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-current" />
                  <span className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-current transition-transform duration-200 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="mt-4 font-sans text-base text-ink-muted leading-relaxed pl-2 max-w-2xl">
                {item.answer}
              </p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}
