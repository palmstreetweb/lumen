"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { stories } from "@/lib/content";

export default function Stories() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="stories" className="px-6 lg:px-10 py-20 md:py-32 border-t border-rule bg-bg-section">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-12 md:mb-16 border-b border-rule pb-4">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted">
            §02 — Issue Four
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-ink display-tight">
            In this issue
          </h2>
        </div>

        {/* Featured story */}
        <FeaturedStory story={stories[0]} />

        {/* Three secondary stories — varied column layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 mt-20">
          {stories.slice(1).map((story, i) => (
            <motion.article
              key={story.slug}
              className={
                i === 0
                  ? "md:col-span-5"
                  : i === 1
                  ? "md:col-span-4"
                  : "md:col-span-3"
              }
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <a href={`#${story.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden mb-5 bg-bg">
                  <Image
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    className="object-cover grayscale-[15%] transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3 font-mono text-[10px] tracking-[0.2em] uppercase">
                  <span className="text-accent">{story.kicker}</span>
                  <span className="text-ink-soft">·</span>
                  <span className="text-ink-soft">{story.readTime}</span>
                </div>
                <h3
                  className="font-serif text-ink display-tight leading-[1.05] mb-3"
                  style={{ fontSize: i === 0 ? "1.9rem" : i === 1 ? "1.6rem" : "1.35rem" }}
                >
                  {story.title}
                </h3>
                <p className="font-sans text-sm text-ink-muted leading-relaxed">
                  {story.dek}
                </p>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedStory({ story }: { story: (typeof stories)[number] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href={`#${story.slug}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-bg">
          <Image
            src={story.image.src}
            alt={story.image.alt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-end">
          <div className="flex items-center gap-3 mb-4 font-mono text-[10px] tracking-[0.2em] uppercase">
            <span className="text-accent">Cover Story · {story.kicker}</span>
            <span className="text-ink-soft">·</span>
            <span className="text-ink-soft">{story.readTime}</span>
          </div>
          <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink display-tight leading-[0.95] mb-6">
            {story.title}
          </h3>
          <p className="font-sans text-base md:text-lg text-ink-muted leading-relaxed mb-6">
            {story.dek}
          </p>
          <span className="font-sans text-sm text-accent border-b border-accent/40 group-hover:border-accent self-start pb-px transition-colors">
            Read the full piece →
          </span>
        </div>
      </a>
    </motion.article>
  );
}
