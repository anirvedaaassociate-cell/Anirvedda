import { cn } from "@/lib/utils";

interface ServiceVisualProps {
  slug: string;
  size?: "card" | "section";
  className?: string;
}

export function ServiceVisual({ slug, size = "card", className }: ServiceVisualProps) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden bg-[#f4f1ea]",
        size === "card"
          ? "h-[236px] p-4 sm:px-5 sm:py-3.5"
          : "min-h-[300px] rounded-md border border-light-sage p-6 sm:p-8",
        className
      )}
    >
      {slug === "mutual-funds" && <MutualFundsSchematic />}
      {slug === "portfolio-management-services" && <PMSSchematic />}
      {slug === "alternative-investment-funds" && <AIFSchematic />}
      {slug === "insurance" && <InsuranceSchematic />}
    </div>
  );
}

const SIP_STEPS = [9, 12, 14, 17, 20, 23, 27, 31];

function MutualFundsSchematic() {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-green">
          Scheme Allocation
        </span>
        <span className="rounded-sm border border-primary/15 bg-white px-2.5 py-0.5 text-[10px] font-medium text-primary">
          SIP &amp; Lump Sum
        </span>
      </div>

      <div className="mt-2.5 rounded-sm border border-primary/10 bg-white p-3.5 shadow-[0_10px_28px_-20px_rgba(10,54,48,0.3)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <div className="flex h-2.5 w-full gap-1 overflow-hidden rounded-[2px]" aria-hidden="true">
          <span className="animate-fill-x w-[52%] bg-primary transition-all duration-500 group-hover:w-[55%]" />
          <span
            className="animate-fill-x w-[30%] bg-secondary-green transition-all duration-500 group-hover:w-[28%]"
            style={{ animationDelay: "90ms" }}
          />
          <span
            className="animate-fill-x flex-1 bg-gold"
            style={{ animationDelay: "180ms" }}
          />
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-light-sage/70 pt-2.5">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold text-primary-dark">Equity</span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-green">Large, Mid &amp; Flexi</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-secondary-green" aria-hidden="true" />
              <span className="text-xs font-semibold text-primary-dark">Debt</span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-green">Liquid &amp; Short Term</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold text-primary-dark">Hybrid</span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-green">Balanced &amp; Arbitrage</p>
          </div>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-light-sage/70 pt-2.5">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted-green">
              Monthly SIP Cadence
            </p>
            <p className="mt-0.5 text-xs font-medium text-primary-dark">
              Rupee-cost averaging across cycles
            </p>
          </div>
          <div className="flex items-end gap-1" aria-hidden="true">
            {SIP_STEPS.map((h, i) => {
              const isLast = i === SIP_STEPS.length - 1;
              const isRecent = i >= SIP_STEPS.length - 3;
              return (
                <span
                  key={i}
                  style={{ height: `${h}px`, animationDelay: `${120 + i * 45}ms` }}
                  className={cn(
                    "animate-grow w-1.5 rounded-[1px] transition-transform duration-300 group-hover:scale-y-105",
                    isLast ? "bg-gold" : isRecent ? "bg-primary" : "bg-primary/25"
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

const PMS_SLEEVES = [
  { label: "Core Compounders", role: "High Conviction", width: "w-[78%]", bar: "bg-primary" },
  { label: "Sector Leaders", role: "Active Growth", width: "w-[60%]", bar: "bg-secondary-green" },
  { label: "Special Situations", role: "Opportunistic", width: "w-[42%]", bar: "bg-gold" },
  { label: "Liquid Reserve", role: "Staggered Entry", width: "w-[24%]", bar: "bg-sage" },
] as const;

function PMSSchematic() {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-green">
          Active Portfolio Mandate
        </span>
        <span className="rounded-sm border border-primary/15 bg-white px-2.5 py-0.5 text-[10px] font-medium text-primary">
          Direct Holdings
        </span>
      </div>

      <div className="mt-2.5 rounded-sm border border-primary/10 bg-white p-3.5 shadow-[0_10px_28px_-20px_rgba(10,54,48,0.3)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <div className="space-y-2">
          {PMS_SLEEVES.map((item, idx) => (
            <div key={item.label}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-primary-dark">{item.label}</span>
                <span className="text-[11px] text-muted-green">{item.role}</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-[2px] bg-light-sage/60" aria-hidden="true">
                <div
                  className={cn("animate-fill-x h-full rounded-[2px]", item.width, item.bar)}
                  style={{ animationDelay: `${140 + idx * 75}ms` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t border-light-sage/70 pt-2 text-[11px] text-muted-green">
          <span>15–25 Focused Securities</span>
          <span className="font-medium text-primary">Discretionary &amp; Advisory</span>
        </div>
      </div>
    </>
  );
}

const AIF_TIERS = [
  {
    code: "Cat I",
    focus: "Venture Capital & Infrastructure",
    badgeClass: "bg-primary/10 text-primary",
    cardClass: "border-primary/10 bg-white",
  },
  {
    code: "Cat II",
    focus: "Private Equity, Credit & Real Estate",
    badgeClass: "bg-primary text-white",
    cardClass: "border-primary/20 border-l-2 border-l-gold bg-white shadow-[0_8px_22px_-16px_rgba(10,54,48,0.3)]",
  },
  {
    code: "Cat III",
    focus: "Long–Short & Hedged Strategies",
    badgeClass: "bg-gold/25 text-primary-dark",
    cardClass: "border-primary/10 bg-white",
  },
] as const;

const AIF_STAGES = ["Commitment", "Drawdown", "Deployment", "Distribution"] as const;

function AIFSchematic() {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-green">
          SEBI AIF Categories
        </span>
        <span className="rounded-sm border border-primary/15 bg-white px-2.5 py-0.5 text-[10px] font-medium text-primary">
          Privately Pooled
        </span>
      </div>

      <div className="mt-3.5 space-y-2">
        {AIF_TIERS.map((tier) => (
          <div
            key={tier.code}
            className={cn(
              "flex items-center gap-3 rounded-sm border px-3 py-2.5 transition-transform duration-300 group-hover:translate-x-0.5",
              tier.cardClass
            )}
          >
            <span
              className={cn(
                "w-14 shrink-0 rounded-[2px] py-1 text-center text-[11px] font-semibold tracking-wide",
                tier.badgeClass
              )}
            >
              {tier.code}
            </span>
            <span className="min-w-0 truncate text-xs font-medium text-primary-dark">
              {tier.focus}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-1 pt-1 text-[10px] text-muted-green" aria-hidden="true">
        {AIF_STAGES.map((stage, i) => (
          <div key={stage} className="flex items-center gap-1">
            <span className={cn("font-medium", i === 2 && "text-primary-dark")}>{stage}</span>
            {i < AIF_STAGES.length - 1 && <span className="text-sage">→</span>}
          </div>
        ))}
      </div>
    </>
  );
}

const COVER_PILLARS = [
  {
    title: "Life Cover",
    detail: "Term & Income",
    sub: "Liability shield",
    bar: "bg-primary",
  },
  {
    title: "Health",
    detail: "Base & Top-Up",
    sub: "Medical buffer",
    bar: "bg-secondary-green",
  },
  {
    title: "General",
    detail: "Home & Asset",
    sub: "Property & motor",
    bar: "bg-gold",
  },
] as const;

function InsuranceSchematic() {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-green">
          Protection Architecture
        </span>
        <span className="rounded-sm border border-primary/15 bg-white px-2.5 py-0.5 text-[10px] font-medium text-primary">
          Risk Transfer
        </span>
      </div>

      <div className="mt-3.5 rounded-sm border border-primary/10 bg-white p-4 shadow-[0_10px_28px_-20px_rgba(10,54,48,0.3)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <div className="grid grid-cols-3 gap-2.5">
          {COVER_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-sm border border-light-sage/80 bg-[#faf8f4] p-2.5"
            >
              <div className={cn("h-1 w-7 rounded-full", pillar.bar)} aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-primary-dark">{pillar.title}</p>
              <p className="mt-0.5 text-[11px] font-medium text-secondary-green">{pillar.detail}</p>
              <p className="mt-0.5 text-[10px] text-muted-green">{pillar.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-sm border border-gold/35 bg-[#faf7f2] px-3 py-2">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 shrink-0 text-primary"
            aria-hidden="true"
          >
            <path
              d="M3.5 8.5l2.8 2.8 6.2-6.6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[11px] font-medium text-primary-dark">
            Prevents forced liquidation of long-term investments
          </span>
        </div>
      </div>
    </>
  );
}
