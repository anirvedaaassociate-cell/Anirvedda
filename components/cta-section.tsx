import { Button } from "@/components/ui/button";
import { GetQuoteButton } from "@/components/quote/get-quote-button";
import { Reveal } from "@/components/ui/reveal";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CTASection({
  eyebrow = "Begin Your Journey",
  title,
  description,
  primaryLabel = "Get a Quote",
  secondaryHref,
  secondaryLabel,
}: CTASectionProps) {
  return (
    <section className="hero-surface relative overflow-hidden border-t border-white/10 py-20 sm:py-28">
      <div aria-hidden="true" className="arch-lines pointer-events-none absolute inset-0" />
      <div className="container-page relative">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-balance text-3xl text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-light-sage">{description}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <GetQuoteButton inverse>{primaryLabel}</GetQuoteButton>
            {secondaryHref && secondaryLabel && (
              <Button href={secondaryHref} variant="outline" inverse>
                {secondaryLabel}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
