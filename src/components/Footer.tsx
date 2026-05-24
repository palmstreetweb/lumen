import { business } from "@/lib/business";
import { content } from "@/lib/content";

export default function Footer() {
  const { copyright, links } = content.footer;

  return (
    <footer className="bg-bg-section/60 border-t border-bg-section py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Left Column: Brand details */}
        <div className="max-w-md">
          <span className="font-sans text-xl font-bold tracking-wider text-ink block mb-4">
            {business.name}
          </span>
          <p className="font-sans text-sm text-ink-muted leading-relaxed">
            {business.tagline}
          </p>
        </div>

        {/* Right Column: Links and Socials */}
        <div className="flex flex-col sm:flex-row gap-12 lg:gap-24">
          {/* Navigation Links */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-wider text-ink-muted uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-3">
              {content.nav.links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-ink-muted hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-wider text-ink-muted uppercase mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              {business.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm text-ink-muted hover:text-accent transition-colors"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto border-t border-bg-section mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-xs text-ink-muted">
          {copyright}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-xs text-ink-muted hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href={`https://palmstreetweb.design?utm_source=${encodeURIComponent(
              business.name.toLowerCase().replace(/\s+/g, "-")
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs text-ink-muted hover:text-accent transition-colors"
          >
            Website by Palm Street Web ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
