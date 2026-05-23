import Image from "next/image";
import { content } from "@/lib/content";

export default function About() {
  const { heading, body, ctaText, ctaHref, image } = content.about;

  return (
    <section id="about" className="py-20 lg:py-32 bg-bg px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Text Side */}
        <div className="flex flex-col justify-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-6">
            {heading}
          </h2>
          <p className="font-sans text-base sm:text-lg text-ink-muted leading-relaxed mb-8">
            {body}
          </p>
          <div>
            <a
              href={ctaHref}
              className="inline-block font-sans text-sm font-semibold tracking-wider uppercase border-2 border-ink text-ink hover:bg-ink hover:text-bg px-8 py-3 rounded-full hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              {ctaText}
            </a>
          </div>
        </div>

        {/* Photo Side */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[3/2] lg:aspect-[4/5]">
          <div className="relative w-full h-full rounded-2xl shadow-xl overflow-hidden border border-bg-section">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
