import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceSection } from "@/components/service-section";
import { CTASection } from "@/components/cta-section";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Investment, protection and advisory solutions thoughtfully aligned with your financial goals — mutual funds, PMS, AIF and insurance.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        description="Investment, protection and advisory solutions thoughtfully aligned with your financial goals."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          {SERVICE_CATEGORIES.map((category, categoryIndex) => {
            const services = SERVICES.filter((s) => s.category === category);
            return (
              <div key={category} className={categoryIndex > 0 ? "mt-12 border-t border-light-sage pt-12" : ""}>
                <div className="mb-2 flex items-baseline gap-4">
                  <span className="font-serif text-2xl text-gold">{String(categoryIndex + 1).padStart(2, "0")}</span>
                  <h2 className="font-serif text-2xl text-primary-dark sm:text-3xl">{category}</h2>
                </div>
                <div className="divide-y divide-light-sage/70">
                  {services.map((service, index) => (
                    <ServiceSection key={service.slug} service={service} reverse={index % 2 === 1} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection
        eyebrow="Personalized Guidance"
        title="Looking for a solution tailored to your financial goals?"
        description="Share your objectives with our team and we will help identify the right combination of services for you."
        primaryLabel="Get a Quote"
      />
    </>
  );
}
