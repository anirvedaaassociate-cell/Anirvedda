import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { TrustSection } from "@/components/home/trust-section";
import { ServicesOverview } from "@/components/home/services-overview";
import { WhyAnirvedaa } from "@/components/home/why-anirvedaa";
import { JourneySection } from "@/components/home/journey-section";
import { CTASection } from "@/components/cta-section";
import { CONTACT, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Financial & Investment Solutions",
  description:
    "Thoughtful investment solutions, personalized guidance, and long-term financial planning designed around your goals. Mutual funds, PMS, AIF and insurance.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: SITE_NAME,
    slogan: SITE_TAGLINE,
    url: SITE_URL,
    email: CONTACT.email,
    telephone: CONTACT.phoneRaw,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Workflo, Ranka Junction, No. 224, 3rd Floor, Vijinapura",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      postalCode: "560016",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TrustSection />
      <ServicesOverview />
      <WhyAnirvedaa />
      <JourneySection />
      <CTASection
        title="Let's Begin Your Financial Journey"
        description="Share a few details about your goals and our team will help you find the right path forward."
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
      />
    </>
  );
}
