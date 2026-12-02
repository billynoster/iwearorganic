interface PageHeroProps {
  eyebrow?: string;
  /**
   * Collection landings — Manrope Medium at `--text-collection` (brand kit v1.4).
   */
  editorial?: boolean;
  title: string;
  description?: string;
  /** Optional second Soft Minimal sentence under the lede. */
  support?: string;
}

export function PageHero({
  eyebrow,
  editorial = false,
  title,
  description,
  support,
}: PageHeroProps) {
  return (
    <header className="border-b border-oat/70 bg-cotton">
      <div className="ca-container py-12 sm:py-16 md:py-20">
        {eyebrow ? <p className="ca-eyebrow mb-3">{eyebrow}</p> : null}
        <h1
          className={
            editorial
              ? 'ca-display text-collection font-medium'
              : 'ca-heading text-h3'
          }
        >
          {title}
        </h1>
        {description ? (
          <p className="ca-lede mt-4 max-w-xl sm:mt-5">{description}</p>
        ) : null}
        {support ? (
          <p className="ca-lede mt-3 max-w-xl text-mineral-ink/70">{support}</p>
        ) : null}
      </div>
    </header>
  );
}
