import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { VisualSection } from "@/components/visual-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Anirvedaa Associate LLP combines personalized financial guidance, diverse investment solutions, and long-term relationships to support your financial journey.",
  alternates: { canonical: "/about" },
};

const APPROACH = [
  {
    title: "Understand",
    description: "We begin every relationship by listening — understanding your goals, priorities, and financial circumstances.",
  },
  {
    title: "Plan",
    description: "A thoughtful plan is built around your objectives, time horizon, and comfort with risk.",
  },
  {
    title: "Diversify",
    description: "Solutions are drawn from a range of investment and protection products, combined to suit your needs.",
  },
  {
    title: "Review",
    description: "As your circumstances change, we revisit and refine the plan alongside you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Anirvedaa"
        title="Partnering Your Financial Journey"
        description="A sophisticated financial partner that understands that every financial journey is different."
      />

      <VisualSection
        visual="profiles"
        eyebrow="Our Approach to Advisory"
        title="Guidance Built Around You, Not a Template"
      >
        <p>
          Anirvedaa Associate LLP was founded on the belief that financial planning works best when it
          is personal. Rather than offering a single product or a fixed package, we bring together a
          range of investment and protection solutions and shape them around each client&apos;s specific
          goals.
        </p>
        <p>
          We place equal emphasis on understanding what matters to you — whether that is long-term
          wealth creation, protecting your family, or planning for a specific milestone — and on
          combining the right mix of solutions to support it.
        </p>
      </VisualSection>

      <section className="bg-light-sage/30 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Approach"
            title="A Considered Process, Revisited Over Time"
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map((step, index) => (
              <Reveal key={step.title} className="h-full" delay={index * 100}>
                <div className="h-full rounded-sm border border-gold/30 bg-white p-7 text-center">
                  <span className="font-serif text-3xl text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-serif text-xl text-primary-dark">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-green">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VisualSection
        visual="stewardship"
        eyebrow="Long-Term Relationships"
        title="Financial Planning as an Ongoing Partnership"
        reverse
      >
        <p>
          Markets, goals, and life circumstances change over time — and a financial plan should evolve
          alongside them. We see our role as a long-term partner, not a one-time service provider,
          staying engaged with clients as their needs develop.
        </p>
        <p>
          This philosophy shapes how we work: thoughtful diversification, clear communication, and a
          genuine understanding of what each client is working toward.
        </p>
      </VisualSection>

      <CTASection
        eyebrow="Get Started"
        title="Start Your Financial Journey"
        description="Tell us about your goals, and let's explore how Anirvedaa Associate LLP can support your financial journey."
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
      />
    </>
  );
}
