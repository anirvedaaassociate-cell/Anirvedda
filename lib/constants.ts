export const SITE_NAME = "Anirvedaa Associate LLP";
export const SITE_TAGLINE = "Partnering your Financial Journey";
export const SITE_URL = "https://www.anirvedaa.co.in";

export const CONTACT = {
  email: "connect@anirvedaa.co.in",
  phone: "+91 94481 78293",
  phoneRaw: "+919448178293",
  whatsappNumber: "919448178293",
  address: [
    "Workflo, Ranka Junction,",
    "No. 224, 3rd Floor, Vijinapura,",
    "Bangalore 560016, India",
  ],
} as const;

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Anirvedaa Associate LLP, I would like to know more about your financial services.";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
] as const;

export type ServiceCategory =
  | "Core Investment Products"
  | "Specialized & Alternative Solutions"
  | "Protection & Advisory Services";

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  description: string;
  tags: readonly string[];
  highlights: readonly string[];
}

export const SERVICES: Service[] = [
  {
    slug: "mutual-funds",
    name: "Mutual Funds",
    category: "Core Investment Products",
    shortDescription:
      "Equity, debt, hybrid, and systematic investment plans (SIPs) from major asset management companies.",
    description:
      "Equity, debt, hybrid, and systematic investment plans (SIPs) from major asset management companies.",
    tags: ["Equity, Debt & Hybrid", "SIP & Lump Sum", "Major AMCs"],
    highlights: [
      "Scheme selection across equity, short- and medium-duration debt, and hybrid categories",
      "Monthly SIPs, systematic transfer plans (STPs), and phased lump-sum deployment",
      "Aligned to goal timelines, cash-flow needs, and post-tax efficiency",
    ],
  },
  {
    slug: "portfolio-management-services",
    name: "Portfolio Management Services (PMS)",
    category: "Specialized & Alternative Solutions",
    shortDescription: "Custom equity or debt portfolios managed actively for high-net-worth clients.",
    description: "Custom equity or debt portfolios managed actively for high-net-worth clients.",
    tags: ["Active Equity & Debt", "Concentrated Holdings", "HNI Mandates"],
    highlights: [
      "Concentrated portfolios of high-conviction equity or fixed-income securities",
      "Discretionary and non-discretionary mandates managed by established portfolio managers",
      "Direct security ownership with transparent holdings and periodic attribution reviews",
    ],
  },
  {
    slug: "alternative-investment-funds",
    name: "Alternative Investment Funds (AIF)",
    category: "Specialized & Alternative Solutions",
    shortDescription: "Private equity, venture capital, and real estate funds targeted at sophisticated investors.",
    description: "Private equity, venture capital, and real estate funds targeted at sophisticated investors.",
    tags: ["Category I, II & III", "Private Markets", "Real Assets"],
    highlights: [
      "Category I & II exposure across venture capital, private equity, private credit, and real estate",
      "Category III long-short and market-neutral strategies for broader portfolio diversification",
      "Structured drawdown and distribution schedules suited to long-horizon capital",
    ],
  },
  {
    slug: "insurance",
    name: "Insurance",
    category: "Protection & Advisory Services",
    shortDescription: "Tailored life, health, and general insurance policies.",
    description: "Tailored life, health, and general insurance policies.",
    tags: ["Term Life", "Health & Top-Up", "General Cover"],
    highlights: [
      "Term life cover sized around household liabilities, dependents, and income replacement",
      "Comprehensive family health, super top-up, and critical illness protection",
      "General insurance across home, motor, travel, and commercial assets",
    ],
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Core Investment Products",
  "Specialized & Alternative Solutions",
  "Protection & Advisory Services",
];

export const QUOTE_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.name),
  "General Consultation",
];

export const INVESTMENT_RANGE_OPTIONS = [
  "Below ₹5 Lakh",
  "₹5 Lakh – ₹10 Lakh",
  "₹10 Lakh – ₹25 Lakh",
  "₹25 Lakh – ₹50 Lakh",
  "₹50 Lakh – ₹1 Crore",
  "Above ₹1 Crore",
  "Prefer not to disclose",
] as const;

export const INVESTMENT_DISCLAIMER =
  "Investment products are subject to market risks. Please read all related documents carefully before investing. Information provided on this website is for general informational purposes and should not be construed as a guarantee of returns or personalized investment advice.";
