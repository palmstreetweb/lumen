import { content } from "@/lib/content";

export default function FAQ() {
  const { heading, items } = content.faq;

  return (
    <section id="faq" className="py-20 lg:py-32 bg-bg px-6 border-b border-bg-section">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-center text-ink tracking-tight mb-16">
          {heading}
        </h2>

        {/* Details/Summary Accordion */}
        <div className="flex flex-col border-t border-bg-section">
          {items.map((item, idx) => (
            <details
              key={idx}
              className="group border-b border-bg-section/80 py-6 cursor-pointer select-none"
            >
              <summary className="font-sans font-bold text-base sm:text-lg text-ink list-none flex items-center justify-between outline-none hover:text-accent transition-colors duration-200">
                <span>{item.question}</span>
                {/* Visual plus/minus indicator */}
                <svg
                  className="w-5 h-5 stroke-accent fill-none transition-transform duration-300 group-open:rotate-45"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>
              <div className="mt-4 font-sans text-sm sm:text-base text-ink-muted leading-relaxed pl-2 cursor-text select-text">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
