import { business } from "@/lib/business";

/**
 * LUMEN — Tier 1 refined wordmark.
 * Tight-spaced serif caps with a single accent-colored dot — earned, not invented.
 */
export default function Logo({
  className = "",
  showDot = true,
}: {
  className?: string;
  showDot?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-baseline font-serif font-normal tracking-[0.18em] uppercase ${className}`}
      aria-label={business.name}
    >
      <span aria-hidden="true">{business.name.slice(0, -1)}</span>
      <span aria-hidden="true" className="relative">
        {business.name.slice(-1)}
        {showDot && (
          <span
            aria-hidden="true"
            className="absolute -right-[0.4em] top-[0.05em] inline-block h-[0.18em] w-[0.18em] rounded-full bg-accent"
          />
        )}
      </span>
    </span>
  );
}
