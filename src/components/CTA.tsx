import Image from "next/image";
import { content } from "@/lib/content";

export default function CTA() {
  const { heading, body, ctaText, ctaHref, backgroundImage } = content.cta;

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage.src}
          alt={backgroundImage.alt}
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Scrim Overlay */}
        <div className="absolute inset-0 bg-black/55 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight mb-6">
          {heading}
        </h2>
        <p className="font-sans text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-8">
          {body}
        </p>
        <div>
          <a
            href={ctaHref}
            className="inline-block font-sans text-base font-semibold bg-accent text-on-accent hover:bg-accent-hover px-10 py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            {ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
