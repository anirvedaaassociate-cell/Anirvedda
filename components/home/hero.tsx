import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GetQuoteButton } from "@/components/quote/get-quote-button";

const MANDATE_SLEEVES = [
  {
    name: "Mutual Funds",
    href: "/services#mutual-funds",
    detail: "Equity, debt & hybrid schemes · SIP & lump sum",
    tag: "Core Liquidity",
    barClass: "bg-gold",
    dotClass: "bg-gold",
    weight: "flex-[36]",
  },
  {
    name: "Portfolio Management (PMS)",
    href: "/services#portfolio-management-services",
    detail: "Actively managed concentrated equity & debt",
    tag: "Direct Mandate",
    barClass: "bg-cream",
    dotClass: "bg-cream",
    weight: "flex-[26]",
  },
  {
    name: "Alternative Funds (AIF)",
    href: "/services#alternative-investment-funds",
    detail: "Private equity, venture capital & real estate",
    tag: "Cat I · II · III",
    barClass: "bg-sage",
    dotClass: "bg-sage",
    weight: "flex-[22]",
  },
  {
    name: "Insurance",
    href: "/services#insurance",
    detail: "Life, health & general risk protection",
    tag: "Risk Cover",
    barClass: "bg-secondary-green border border-sage/40",
    dotClass: "bg-secondary-green ring-1 ring-sage/50",
    weight: "flex-[16]",
  },
] as const;

export function Hero() {
  return (
    <section className="hero-surface relative flex min-h-[84vh] items-center overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="arch-lines pointer-events-none absolute inset-0" />

      <div className="container-page relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="animate-fade-up">
            <h1 className="font-serif text-balance text-4xl leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
              Partnering Your Financial Journey
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-light-sage sm:text-lg">
              Thoughtful investment solutions, personalized guidance, and long-term financial planning
              designed around your goals.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/services" inverse>
                Explore Our Services
              </Button>
              <GetQuoteButton variant="outline" inverse>
                Get a Quote
              </GetQuoteButton>
            </div>

            <div className="mt-12 border-t border-white/10 pt-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage">
                Advisory Coverage
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-cream/90">
                <Link href="/services#mutual-funds" className="transition-colors hover:text-gold">
                  Mutual Funds
                </Link>
                <span aria-hidden="true" className="text-white/25">/</span>
                <Link href="/services#portfolio-management-services" className="transition-colors hover:text-gold">
                  PMS
                </Link>
                <span aria-hidden="true" className="text-white/25">/</span>
                <Link href="/services#alternative-investment-funds" className="transition-colors hover:text-gold">
                  AIF
                </Link>
                <span aria-hidden="true" className="text-white/25">/</span>
                <Link href="/services#insurance" className="transition-colors hover:text-gold">
                  Insurance
                </Link>
              </div>
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "120ms" }}>
            <div className="rounded-md border border-white/12 bg-[#0d3d36]/80 p-6 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    Portfolio Architecture
                  </p>
                  <p className="mt-1 font-serif text-2xl text-white">
                    Multi-Asset Advisory Mandate
                  </p>
                </div>
                <span className="shrink-0 rounded-sm border border-gold/30 bg-gold/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-gold-light">
                  4 Asset Verticals
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-[11px] text-sage">
                  <span>Illustrative Mandate Mix</span>
                  <span>Growth · Alternatives · Protection</span>
                </div>
                <div className="mt-2.5 flex h-2.5 w-full gap-1.5" aria-hidden="true">
                  {MANDATE_SLEEVES.map((sleeve, idx) => (
                    <span
                      key={sleeve.name}
                      className={`animate-fill-x rounded-[2px] ${sleeve.weight} ${sleeve.barClass}`}
                      style={{ animationDelay: `${220 + idx * 90}ms` }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 divide-y divide-white/8">
                {MANDATE_SLEEVES.map((sleeve) => (
                  <Link
                    key={sleeve.name}
                    href={sleeve.href}
                    className="group flex items-center justify-between gap-4 py-3.5 transition-colors first:pt-2 last:pb-1"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${sleeve.dotClass}`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white transition-colors group-hover:text-gold-light">
                          {sleeve.name}
                        </p>
                        <p className="mt-0.5 text-xs text-light-sage/75">{sleeve.detail}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-sm border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-cream/85 transition-colors group-hover:border-gold/40 group-hover:text-gold-light">
                      {sleeve.tag}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-sage">
                <span>Structured around horizon, liquidity &amp; risk appetite</span>
                <span className="hidden text-cream/80 sm:inline">Reviewed periodically</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
