import type { Service } from "@/lib/constants";
import { GetQuoteButton } from "@/components/quote/get-quote-button";
import { ServiceVisual } from "@/components/service-visual";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function ServiceSection({ service, reverse }: { service: Service; reverse?: boolean }) {
  return (
    <div id={service.slug} className="scroll-mt-28 py-12 sm:py-16">
      <div
        className={cn(
          "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
          reverse && "lg:[&>*:first-child]:order-2"
        )}
      >
        <Reveal className="group">
          <ServiceVisual slug={service.slug} size="section" />
        </Reveal>

        <Reveal delay={120}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {service.category}
          </p>
          <h3 className="mt-3 font-serif text-3xl text-primary-dark sm:text-4xl">
            {service.name}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted-green">
            {service.description}
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-light-sage/80 pt-5">
            {service.highlights.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-ink/85">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <GetQuoteButton service={service.name} variant="outline">
              Get a Quote
            </GetQuoteButton>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
