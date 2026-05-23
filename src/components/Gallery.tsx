import Image from "next/image";
import { content } from "@/lib/content";

export default function Gallery() {
  const { heading, items } = content.gallery;

  return (
    <section id="services" className="py-20 lg:py-32 bg-bg-section px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ink tracking-tight">
            {heading}
          </h2>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col bg-bg border border-bg-section/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Card content */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-xl font-bold text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-ink-muted leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-bg-section">
                  <a
                    href={item.link}
                    className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-accent hover:text-accent-hover transition-colors"
                  >
                    Explore
                    <svg
                      className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
