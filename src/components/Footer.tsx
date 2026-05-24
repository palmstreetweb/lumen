import { business } from "@/lib/business";
import { footerContent, navLinks } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  const utmSource = business.name.toLowerCase().replace(/\s+/g, "-");

  return (
    <footer className="bg-bg-deep text-bg px-6 lg:px-10 pt-20 pb-10 border-t border-rule">
      <div className="max-w-[1400px] mx-auto">
        {/* Large editorial wordmark */}
        <div className="mb-16 border-b border-bg/15 pb-12">
          <Logo
            className="text-[clamp(4rem,15vw,12rem)] text-bg leading-none"
            showDot
          />
          <p className="mt-6 font-serif italic text-xl md:text-2xl text-bg/70 max-w-xl">
            {business.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-bg/60 mb-4">
              The Journal
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-bg/80 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-bg/60 mb-4">
              Elsewhere
            </h4>
            <ul className="space-y-3">
              {business.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-sans text-sm text-bg/80 hover:text-accent transition-colors"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-bg/60 mb-4">
              The Desk
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="font-sans text-sm text-bg/80 hover:text-accent transition-colors"
                >
                  {business.email}
                </a>
              </li>
              <li className="font-sans text-sm text-bg/60">{business.phone}</li>
              <li className="font-sans text-sm text-bg/60">{business.address}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-bg/60 mb-4">
              Colophon
            </h4>
            <ul className="space-y-3">
              <li className="font-sans text-sm text-bg/80">
                Set in Fraunces &amp; Inter
              </li>
              <li className="font-sans text-sm text-bg/80">Printed on uncoated stock</li>
              <li className="font-sans text-sm text-bg/80">Lafayette Street, NY</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-bg/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-bg/50">
            {footerContent.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerContent.links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-[11px] tracking-[0.18em] uppercase text-bg/50 hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href={`https://palmstreetweb.design?utm_source=${encodeURIComponent(utmSource)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.18em] uppercase text-bg/50 hover:text-accent transition-colors"
            >
              Website by Palm Street Web ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
