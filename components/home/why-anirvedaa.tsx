import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const PILLARS = [
  {
    title: "Personalized Approach",
    description:
      "Every recommendation begins with a conversation about your goals, priorities, and circumstances — not a standard template.",
  },
  {
    title: "Diversified Solutions",
    description:
      "Access to mutual funds, PMS, AIF, and insurance within a single advisory relationship.",
  },
  {
    title: "Long-Term Perspective",
    description:
      "We view financial planning as an ongoing partnership, built for the years ahead rather than a single transaction.",
  },
  {
    title: "Client-Centric Guidance",
    description:
      "Your objectives guide our recommendations, with clear communication at every stage of the relationship.",
  },
];

export function WhyAnirvedaa() {
  return (
    <section className="bg-light-sage/30 py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Why Anirvedaa"
            title="A Relationship-Driven Approach to Financial Advisory"
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 100}>
              <div className="flex gap-5">
                <span className="font-serif text-3xl text-gold">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-xl text-primary-dark">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-green">{pillar.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
