import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { contributors } from "@/lib/content";
import { business } from "@/lib/business";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

interface Params { slug: string }

export function generateStaticParams() {
  return contributors.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params;
  const c = contributors.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.name} — ${c.role} · ${business.name}`,
    description: c.bio,
    openGraph: {
      title: `${c.name} — ${c.role}`,
      description: c.bio,
      url: `${business.url}/contributors/${c.slug}`,
      images: [c.image.src],
    },
  };
}

export default async function ContributorPage(
  { params }: { params: Promise<Params> }
) {
  const { slug } = await params;
  const c = contributors.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <>
      <Nav />
      <main className="flex-grow pt-28 md:pt-36 pb-20 px-6 lg:px-10 paper-grain">
        <article className="max-w-[1200px] mx-auto">
          {/* Crumb */}
          <Link
            href="/#contributors"
            className="inline-flex items-center font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted hover:text-accent transition-colors mb-10"
          >
            ← Back to Masthead
          </Link>

          {/* Header */}
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end border-b border-rule pb-10 md:pb-16">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-section">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
                {c.role} · {c.city}
              </div>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-ink display-tight leading-[0.92]">
                {c.name}
              </h1>
              <p className="mt-8 font-serif italic text-2xl md:text-3xl text-ink-muted leading-snug">
                {c.bio}
              </p>
            </div>
          </header>

          {/* Long bio */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-16 md:py-24 border-b border-rule">
            <div className="lg:col-span-3">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted">
                Profile
              </div>
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              {c.longBio.map((para, i) => (
                <p
                  key={i}
                  className={`font-serif text-lg md:text-xl text-ink leading-relaxed ${
                    i === 0 ? "" : "mt-6"
                  }`}
                  style={{ fontSize: i === 0 ? "1.45rem" : undefined }}
                >
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* Selected work */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-16 md:py-24 border-b border-rule">
            <div className="lg:col-span-3">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted">
                Selected Work
              </div>
            </div>
            <ul className="lg:col-span-8 lg:col-start-5 divide-y divide-rule">
              {c.selectedWork.map((w) => (
                <li
                  key={w.title}
                  className="py-5 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-7 font-serif text-lg md:text-xl text-ink">
                    {w.title}
                  </span>
                  <span className="col-span-3 font-sans text-sm text-ink-muted">
                    {w.venue}
                  </span>
                  <span className="col-span-2 font-mono text-[11px] text-ink-soft text-right">
                    {w.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="pt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <Link
              href="/#contributors"
              className="inline-flex items-center font-mono text-[11px] tracking-[0.2em] uppercase text-ink-muted hover:text-accent transition-colors"
            >
              ← All contributors
            </Link>
            <Link
              href="/#subscribe"
              className="inline-flex items-center justify-center font-sans text-sm bg-ink text-bg px-6 py-3 rounded-full hover:bg-accent transition-colors min-h-[48px]"
            >
              Subscribe to Lumen →
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
