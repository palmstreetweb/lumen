import Image from "next/image";
import { content } from "@/lib/content";

export default function Hero() {
  const { kicker, headline, ctaText, ctaHref, image } = content.hero;

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          className="object-cover object-center scale-105"
          sizes="100vw"
        />
        {/* Dark gradient scrim to guarantee WCAG AA text contrast */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg via-bg/40 to-transparent z-15" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">
        <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest bg-accent/25 backdrop-blur-xs text-white px-4 py-1.5 rounded-full inline-block mb-6 animate-fade-in">
          {kicker}
        </span>
        <h1 className="font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] font-normal leading-[1.15] tracking-tight mb-8 animate-fade-in delay-100">
          {headline}
        </h1>
        <div className="animate-fade-in delay-200">
          <a
            href={ctaHref}
            className="inline-block font-sans text-base font-semibold bg-accent text-on-accent hover:bg-accent-hover px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            {ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
