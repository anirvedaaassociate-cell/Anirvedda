import { cn } from "@/lib/utils";

export type VisualVariant = "advisory" | "horizons" | "profiles" | "stewardship";

export function VisualPanel({
  variant = "advisory",
  className,
}: {
  variant?: VisualVariant;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-md border border-light-sage bg-white p-6 shadow-[0_20px_50px_-32px_rgba(10,54,48,0.28)] sm:p-8",
        className
      )}
    >
      {variant === "advisory" && <AdvisoryProcessPanel />}
      {variant === "horizons" && <HorizonMatrixPanel />}
      {variant === "profiles" && <ProfileComparisonPanel />}
      {variant === "stewardship" && <StewardshipPanel />}
    </div>
  );
}

const ADVISORY_STEPS = [
  {
    step: "01",
    title: "Discovery & Cash-Flow Review",
    note: "Goals, liquidity timelines, obligations & existing holdings",
  },
  {
    step: "02",
    title: "Asset Allocation Design",
    note: "Sizing Mutual Funds, PMS, AIF & Insurance sleeves",
  },
  {
    step: "03",
    title: "Phased Implementation",
    note: "SIP scheduling, staggered deployment & cover structuring",
  },
  {
    step: "04",
    title: "Periodic Portfolio Review",
    note: "Rebalancing weights as markets and personal priorities evolve",
  },
] as const;

function AdvisoryProcessPanel() {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-light-sage pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
            Engagement Structure
          </p>
          <p className="mt-1 font-serif text-xl text-primary-dark">
            How We Work With Clients
          </p>
        </div>
        <span className="rounded-sm border border-light-sage bg-ivory px-2.5 py-1 text-[11px] font-medium text-secondary-green">
          4 Stages
        </span>
      </div>

      <ol className="relative mt-5 space-y-4">
        {ADVISORY_STEPS.map((item, idx) => (
          <li key={item.step} className="relative flex gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-[#faf7f2] font-serif text-sm font-semibold text-primary-dark">
                {item.step}
              </span>
              {idx < ADVISORY_STEPS.length - 1 && (
                <span aria-hidden="true" className="mt-1.5 h-full w-px bg-light-sage" />
              )}
            </div>
            <div className={cn("pb-2", idx === ADVISORY_STEPS.length - 1 && "pb-0")}>
              <p className="text-sm font-semibold text-primary-dark">{item.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-green">{item.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const HORIZON_BANDS = [
  {
    horizon: "0–3 Years",
    label: "Near-Term Liquidity",
    instruments: "Liquid, Arbitrage & Short-Duration Mutual Funds",
    accent: "bg-sage",
    width: "w-[48%]",
  },
  {
    horizon: "3–7 Years",
    label: "Medium-Term Milestones",
    instruments: "Hybrid & Diversified Equity Mutual Funds",
    accent: "bg-secondary-green",
    width: "w-[72%]",
  },
  {
    horizon: "7+ Years",
    label: "Long-Term Compounding",
    instruments: "High-Conviction PMS & Category I / II / III AIFs",
    accent: "bg-primary",
    width: "w-full",
  },
] as const;

function HorizonMatrixPanel() {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-light-sage pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
            Time-Horizon Mapping
          </p>
          <p className="mt-1 font-serif text-xl text-primary-dark">
            Matching Capital to Horizon
          </p>
        </div>
        <span className="rounded-sm border border-light-sage bg-ivory px-2.5 py-1 text-[11px] font-medium text-secondary-green">
          Goal-Aligned
        </span>
      </div>

      <div className="mt-5 space-y-3.5">
        {HORIZON_BANDS.map((band, idx) => (
          <div key={band.horizon} className="rounded-sm border border-light-sage/80 bg-[#faf8f4] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-primary-dark">{band.label}</span>
              <span className="rounded-sm bg-white px-2 py-0.5 text-[11px] font-medium text-secondary-green border border-light-sage/80">
                {band.horizon}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-green">{band.instruments}</p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-[2px] bg-light-sage/60" aria-hidden="true">
              <div
                className={cn("animate-fill-x h-full rounded-[2px]", band.width, band.accent)}
                style={{ animationDelay: `${150 + idx * 100}ms` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-sm border border-gold/40 bg-[#faf7f2] px-3.5 py-2.5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
            Baseline Across Every Horizon
          </p>
          <p className="mt-0.5 text-xs font-medium text-primary-dark">
            Life, Health &amp; Asset Insurance Cover
          </p>
        </div>
        <span className="shrink-0 text-[11px] font-medium text-secondary-green">Foundation</span>
      </div>
    </div>
  );
}

const MANDATE_PROFILES = [
  {
    title: "Stability & Income Focus",
    subtitle: "Lower volatility · Regular liquidity",
    sleeves: [
      { label: "Debt & Hybrid MF", width: "flex-[52]", color: "bg-secondary-green" },
      { label: "Equity MF", width: "flex-[22]", color: "bg-primary" },
      { label: "PMS / AIF", width: "flex-[10]", color: "bg-gold" },
      { label: "Insurance", width: "flex-[16]", color: "bg-sage" },
    ],
    legend: "Debt & Hybrid MF · Conservative Equity · Full Health & Life Cover",
  },
  {
    title: "Long-Horizon Wealth Creation",
    subtitle: "Higher equity & private-market appetite",
    sleeves: [
      { label: "Equity MF", width: "flex-[34]", color: "bg-primary" },
      { label: "PMS", width: "flex-[30]", color: "bg-secondary-green" },
      { label: "AIF", width: "flex-[24]", color: "bg-gold" },
      { label: "Insurance", width: "flex-[12]", color: "bg-sage" },
    ],
    legend: "Equity MF · Concentrated PMS · Cat II / III AIF · Term & Top-Up Cover",
  },
] as const;

function ProfileComparisonPanel() {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-light-sage pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
            Tailored Mandates
          </p>
          <p className="mt-1 font-serif text-xl text-primary-dark">
            Two Clients, Two Distinct Structures
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {MANDATE_PROFILES.map((profile) => (
          <div key={profile.title} className="rounded-sm border border-light-sage/90 bg-[#faf8f4] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-primary-dark">{profile.title}</p>
              <p className="text-[11px] text-muted-green">{profile.subtitle}</p>
            </div>
            <div className="mt-3 flex h-2.5 w-full gap-1 overflow-hidden rounded-[2px]" aria-hidden="true">
              {profile.sleeves.map((s, idx) => (
                <span
                  key={s.label}
                  className={cn("animate-fill-x rounded-[2px]", s.width, s.color)}
                  style={{ animationDelay: `${140 + idx * 70}ms` }}
                />
              ))}
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-secondary-green">{profile.legend}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[11px] text-muted-green">
        Illustrative examples — allocations are built around individual goals and risk tolerance.
      </p>
    </div>
  );
}

const STEWARDSHIP_ITEMS = [
  {
    title: "Allocation Drift Rebalancing",
    detail: "Restoring target equity, debt, and alternative weights after market moves",
  },
  {
    title: "Scheme & Manager Evaluation",
    detail: "Tracking AMC consistency, PMS attribution, and AIF capital calls",
  },
  {
    title: "Protection Adequacy Check",
    detail: "Reviewing life and health cover alongside family or liability changes",
  },
  {
    title: "Milestone Liquidity Planning",
    detail: "Transitioning corpus ahead of planned education, property, or retirement needs",
  },
] as const;

function StewardshipPanel() {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-light-sage pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
            Ongoing Stewardship
          </p>
          <p className="mt-1 font-serif text-xl text-primary-dark">
            Review &amp; Rebalancing Discipline
          </p>
        </div>
        <span className="rounded-sm border border-light-sage bg-ivory px-2.5 py-1 text-[11px] font-medium text-secondary-green">
          Ongoing
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {STEWARDSHIP_ITEMS.map((item) => (
          <div key={item.title} className="rounded-sm border border-light-sage/80 bg-[#faf8f4] p-3.5">
            <p className="text-xs font-semibold text-primary-dark">{item.title}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-green">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
