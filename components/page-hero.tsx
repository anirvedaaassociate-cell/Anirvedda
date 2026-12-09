interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="hero-surface relative flex min-h-[44vh] items-center overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="arch-lines pointer-events-none absolute inset-0" />
      <div className="container-page relative py-20 sm:py-24">
        <div className="animate-fade-up">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
          )}
          <h1 className="mt-4 max-w-3xl font-serif text-balance text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-light-sage sm:text-lg">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
