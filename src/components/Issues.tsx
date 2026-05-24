"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { issues } from "@/lib/content";

export default function Issues() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="issues" className="px-6 lg:px-10 py-20 md:py-32 border-t border-rule">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-12 md:mb-16 border-b border-rule pb-4">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted">
            §03 — Archive
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-ink display-tight">
            Previous issues
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {issues.map((issue, i) => (
            <motion.a
              key={issue.number}
              href={`#issue-${issue.number}`}
              className="group block"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-bg-section">
                <Image
                  src={issue.cover.src}
                  alt={issue.cover.alt}
                  fill
                  className="object-cover grayscale-[20%] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                {/* Overprinted issue number */}
                <div className="absolute inset-0 flex items-end p-4 md:p-5">
                  <span className="font-serif text-bg text-[clamp(2.5rem,8vw,5rem)] leading-none mix-blend-difference">
                    {issue.number}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-soft">
                    {issue.season}
                  </div>
                  <div className="font-serif text-lg md:text-xl text-ink italic mt-1">
                    {issue.theme}
                  </div>
                </div>
                <span className="font-mono text-[10px] text-ink-muted group-hover:text-accent transition-colors">
                  → Read
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
