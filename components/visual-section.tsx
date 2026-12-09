import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { VisualPanel, type VisualVariant } from "@/components/visual-panel";

interface VisualSectionProps {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  reverse?: boolean;
  className?: string;
  visual?: VisualVariant;
}

export function VisualSection({
  eyebrow,
  title,
  children,
  reverse = false,
  className,
  visual = "advisory",
}: VisualSectionProps) {
  return (
    <section className={cn("py-20 sm:py-28", className)}>
      <div className="container-page">
        <div
          className={cn(
            "grid items-center gap-12 lg:grid-cols-2 lg:gap-20",
            reverse && "lg:[&>*:first-child]:order-2"
          )}
        >
          <Reveal className="relative">
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -z-10 hidden h-full w-full rounded-md border border-gold/30 sm:block",
                reverse ? "-bottom-4 -right-4" : "-bottom-4 -left-4"
              )}
            />
            <VisualPanel variant={visual} />
          </Reveal>
          <Reveal delay={120}>
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
            )}
            <h2 className="mt-3 font-serif text-balance text-3xl leading-tight text-primary-dark sm:text-4xl">
              {title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-green">
              {children}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
