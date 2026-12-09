import Link from "next/link";
import type { Service } from "@/lib/constants";
import { ServiceVisual } from "@/components/service-visual";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services#${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-light-sage bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_24px_48px_-26px_rgba(10,54,48,0.28)]"
    >
      <ServiceVisual slug={service.slug} size="card" className="border-b border-light-sage/80" />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
          {service.category}
        </p>
        <h3 className="mt-1.5 font-serif text-2xl leading-snug text-primary-dark">
          {service.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-green">
          {service.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-light-sage/90 bg-ivory px-2.5 py-1 text-[11px] font-medium text-secondary-green"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
