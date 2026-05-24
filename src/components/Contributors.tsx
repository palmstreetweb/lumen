"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { contributors } from "@/lib/content";

export default function Contributors() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contributors" className="px-6 lg:px-10 py-20 md:py-32 border-t border-rule bg-bg-section">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-12 md:mb-16 border-b border-rule pb-4">
          <div id="masthead" className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted">
            §04 — Masthead
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-ink display-tight">
            Contributors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {contributors.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/contributors/${c.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden mb-5 bg-bg">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent mb-2">
                  {c.role} · {c.city}
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-ink display-tight mb-3">
                  {c.name}
                </h3>
                <p className="font-sans text-sm text-ink-muted leading-relaxed mb-4">
                  {c.bio}
                </p>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft group-hover:text-accent transition-colors">
                  → Full profile
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
