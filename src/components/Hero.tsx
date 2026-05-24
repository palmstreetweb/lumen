"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { heroContent } from "@/lib/content";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 120]);
  const imageY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 80]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-6 lg:px-10 paper-grain overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Top metadata row */}
        <div className="flex items-end justify-between mb-12 md:mb-20 border-b border-rule pb-4">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted">
            Vol. 4 · {heroContent.issueLabel}
          </div>
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted hidden sm:block">
            Theme — <span className="text-accent">{heroContent.theme}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Headline */}
          <motion.div
            className="lg:col-span-7"
            style={{ y }}
          >
            <motion.h1
              className="font-serif font-normal text-ink leading-[0.92] display-tight"
              style={{
                fontSize: "clamp(3.5rem, 11vw, 9rem)",
              }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              On the
              <br />
              <span className="italic font-light text-accent">
                discipline
              </span>{" "}
              of leaving
              <br />
              the room
              <br />
              early.
            </motion.h1>

            <motion.p
              className="mt-10 lg:mt-12 max-w-md font-sans text-base md:text-lg text-ink-muted leading-relaxed"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {heroContent.lede}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <a
                href={heroContent.ctaPrimary.href}
                className="inline-flex items-center justify-center font-sans text-sm tracking-wide bg-ink text-bg px-7 py-3.5 rounded-full hover:bg-accent transition-colors min-h-[48px]"
              >
                {heroContent.ctaPrimary.text} →
              </a>
              <a
                href={heroContent.ctaSecondary.href}
                className="inline-flex items-center justify-center font-sans text-sm tracking-wide text-ink border-b border-ink/30 hover:border-accent hover:text-accent transition-colors min-h-[48px] px-1"
              >
                {heroContent.ctaSecondary.text}
              </a>
            </motion.div>
          </motion.div>

          {/* Hero image */}
          <motion.div
            className="lg:col-span-5 relative"
            style={{ y: imageY }}
          >
            <motion.div
              className="relative aspect-[3/4] w-full overflow-hidden bg-bg-section"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={heroContent.image.src}
                alt={heroContent.image.alt}
                fill
                priority
                className="object-cover grayscale-[15%]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </motion.div>
            <div className="mt-3 font-mono text-[10px] tracking-[0.18em] uppercase text-ink-soft">
              Cover · Photo by Anya Ren
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
