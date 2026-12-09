import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { CONTACT, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Anirvedaa Associate LLP. Reach our team for personalized investment and financial advisory guidance.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Start a Conversation"
        description="Share your details and our team will be glad to assist you with your financial goals."
      />

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <div>
                <h2 className="font-serif text-2xl text-primary-dark sm:text-3xl">Contact Information</h2>
                <div className="mt-8 space-y-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Address</p>
                    <address className="mt-2 text-sm not-italic leading-relaxed text-muted-green">
                      {CONTACT.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Email</p>
                    <a href={`mailto:${CONTACT.email}`} className="mt-2 block text-sm text-primary-dark hover:text-gold">
                      {CONTACT.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Phone</p>
                    <a href={`tel:${CONTACT.phoneRaw}`} className="mt-2 block text-sm text-primary-dark hover:text-gold">
                      {CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="mt-10 overflow-hidden rounded-sm border border-light-sage">
                  <iframe
                    title={`${SITE_NAME} location map`}
                    src="https://maps.google.com/maps?q=Ranka%20Junction%2C%20Vijinapura%2C%20Bangalore%2C%20Karnataka%20560016&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="h-64 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-sm border border-light-sage bg-white p-8 sm:p-10">
                <h2 className="font-serif text-2xl text-primary-dark sm:text-3xl">Send a Message</h2>
                <p className="mt-2 text-sm text-muted-green">
                  Fill in the form below and our team will respond as soon as possible.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
