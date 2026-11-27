export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];
  image: string;
  imageAlt: string;
  whatYouReceive: string[];
  featuredOnHome: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: "buyer-advisory",
    number: "01",
    title: "Buyer Advisory",
    shortDescription:
      "Buying a home involves choices, paperwork and financial planning. We simplify the process with expert guidance, verified options and trusted banking partners.",
    fullDescription: [
      "Buying a home involves choices, paperwork and financial planning. We simplify the process with expert guidance, verified options and trusted banking partners, ensuring a smooth and stress-free purchase.",
      "From evaluating residential micro-markets across Thane and MMR to reviewing MahaRERA documentation and coordinating home finance, our role is to protect your interests and help you make clear, well-informed decisions.",
    ],
    image: "/images/services/buyer-advisory.png",
    imageAlt: "Buyer advisory consultation reviewing architectural floor plans and residence keys",
    whatYouReceive: [
      "Unbiased consultation aligned with family requirements and budget",
      "Curated shortlisting of verified resale and MahaRERA-registered developments",
      "Price sheet walkthrough, floor plan evaluation, and site visit coordination",
      "Home loan coordination through trusted banking partners and registration support",
    ],
    featuredOnHome: true,
  },
  {
    id: "seller-advisory",
    number: "02",
    title: "Seller Advisory",
    shortDescription:
      "From accurate property valuation and positioning to documentation and registration, our streamlined process ensures a transparent and secure sale.",
    fullDescription: [
      "Selling a property requires more than just listing it. From accurate property valuation and positioning to documentation and registration, our streamlined process ensures a secure, transparent and efficient sale.",
      "We help property owners understand the true market value of their asset, connect with genuine verified prospects, and execute clean paperwork without unnecessary friction.",
    ],
    image: "/images/services/seller-advisory.png",
    imageAlt: "Seller advisory consultation reviewing property valuation portfolio and layouts",
    whatYouReceive: [
      "Realistic, market-researched property valuation and positioning advice",
      "Screening of serious, qualified buyer prospects before property viewings",
      "Complete title and society documentation coordination prior to agreement",
      "End-to-end execution through agreement drafting and final registration",
    ],
    featuredOnHome: true,
  },
  {
    id: "property-management",
    number: "03",
    title: "Property Management",
    shortDescription:
      "From tenant screening and rentals to maintenance, compliance and reporting, we handle the complexities of property ownership.",
    fullDescription: [
      "Managing property takes time and effort—we make it effortless. From tenant screening and rentals to maintenance, compliance and reporting, we handle everything so you enjoy complete peace of mind.",
      "Trusted by domestic homeowners and overseas NRIs alike, our team manages hundreds of rental properties with transparent communication, structured inspections, and timely compliance.",
    ],
    image: "/images/services/property-management.png",
    imageAlt: "Property management documentation, agreement files, and keys on consultation desk",
    whatYouReceive: [
      "Thorough tenant screening, background verification, and rental placement",
      "Leave & License agreement preparation, police verification, and registration",
      "Refurbishment coordination, routine maintenance oversight, and periodic reporting",
      "Dedicated single-point advisory contact for renewals, handovers, and compliance",
    ],
    featuredOnHome: true,
  },
  {
    id: "luxury-premium-transactions",
    number: "04",
    title: "Luxury & Premium Transactions",
    shortDescription:
      "Discreet advisory for large-format residences, gated villa estates, and prime residential addresses in Thane, Lonavala, and Mumbai.",
    fullDescription: [
      "High-value residential acquisitions demand discretion, micro-market intelligence, and deep due diligence. We advise discerning families and investors across luxury residences, independent villas, and low-density gated communities.",
      "To safeguard client confidentiality, unit-specific details and private owner mandates are handled discreetly through one-on-one consultations.",
    ],
    image: "/images/properties/amoda-reserve.jpg",
    imageAlt: "Luxury hillside residential villa with twilight architecture",
    whatYouReceive: [
      "Access to curated luxury apartments and gated villa developments",
      "Comparative micro-market evaluation across Thane, Mumbai, and Lonavala",
      "Confidential handling of private acquisitions and premium resale mandates",
      "Direct coordination with developers, legal counsel, and wealth advisors",
    ],
    featuredOnHome: false,
  },
  {
    id: "resale-advisory",
    number: "05",
    title: "Resale Advisory",
    shortDescription:
      "End-to-end support for secondary market transactions with rigorous document verification, valuation clarity, and registration guidance.",
    fullDescription: [
      "Secondary market transactions require careful verification of chain of title, society NOCs, pending dues, and statutory compliance. Every resale property we recommend undergoes thorough document checks before you commit.",
      "Whether buying a ready home or liquidating a long-held apartment, our advisors manage negotiation, paperwork, and closure with full transparency.",
    ],
    image: "/images/editorial/approach-interior.jpg",
    imageAlt: "Contemporary residential living room opening onto private terrace",
    whatYouReceive: [
      "Complete document verification and chain-of-title checks before commitment",
      "Transparent negotiation between buyer and seller with clear milestones",
      "Coordination for housing society NOC, stamp duty, and sub-registrar formalities",
      "Post-sale handover clarity and utility/society transfer assistance",
    ],
    featuredOnHome: false,
  },
  {
    id: "nri-transactions",
    number: "06",
    title: "NRI Transactions",
    shortDescription:
      "Transparent, end-to-end investment, resale, and rental management services tailored for Non-Resident Indians, supported by CAs and legal experts.",
    fullDescription: [
      "Navigating property purchase, resale, or rental management in India from overseas is complex, which is why very few consultants specialize in it. Supported by chartered accountants and legal experts, John Real Estate makes this journey seamless for NRIs worldwide.",
      "Having managed hundreds of NRI resale transactions and rental portfolios across Thane and Mumbai, we serve as your single accountable point of contact—with transparent, fixed professional fees and no hidden charges.",
    ],
    image: "/images/editorial/hero-skyline-crop.png",
    imageAlt: "Contemporary luxury residential towers in Thane Metropolitan Region",
    whatYouReceive: [
      "NRI Investment Assistance: home loans, RBI / FEMA guidelines, and MahaRERA-verified options",
      "NRI Resale Assistance: accurate valuation, taxation support, capital gains coordination, and execution",
      "NRI Rental Assistance: tenant screening, POA execution, registration support, and ongoing oversight",
      "Single point of contact across time zones with transparent fee clarity",
    ],
    featuredOnHome: false,
  },
  {
    id: "commercial-warehousing-solutions",
    number: "07",
    title: "Commercial & Warehousing Solutions",
    shortDescription:
      "Strategic advisory for commercial office spaces, retail premises, and warehousing requirements across Thane and the Thane–Nashik corridor.",
    fullDescription: [
      "Beyond residential homes, John Real Estate advises business owners, corporate occupiers, and investors on commercial premises and warehousing opportunities across Thane, Ghodbunder Road, and the Mankoli / Thane–Nashik Highway belt.",
      "We focus on location viability, connectivity, compliant documentation, and alignment with operational requirements.",
    ],
    image: "/images/editorial/commercial-advisory.jpg",
    imageAlt: "Contemporary stone and glass commercial office facade in Mumbai MMR",
    whatYouReceive: [
      "Advisory on commercial retail, office spaces, and regional warehousing belts",
      "Evaluation of highway connectivity, access, and operational suitability",
      "Lease or acquisition structuring and due-diligence coordination",
      "Mandate-driven sourcing aligned with specific space and location briefs",
    ],
    featuredOnHome: false,
  },
  {
    id: "new-developer-projects",
    number: "08",
    title: "New Developer Projects",
    shortDescription:
      "Curated access to MahaRERA-registered developments from reputed builders, with objective comparison across Thane micro-markets.",
    fullDescription: [
      "For primary developer launches, we partner strictly with MahaRERA-registered developments and respected builders. Rather than pushing one project over another, we help you compare carpet areas, configurations, connectivity, and micro-market trajectories objectively.",
      "From private site visits to price sheet walkthroughs and booking execution, you receive clear guidance at every step.",
    ],
    image: "/images/properties/lodha-belmont-clean.png",
    imageAlt: "Gated residential project entrance avenue in Thane",
    whatYouReceive: [
      "MahaRERA-registered new projects across Thane and Lonavala",
      "Objective comparison across Ghodbunder Road, Majiwada, Pokhran Road, Kolshet, and TDLR",
      "Guided site visits, floor plan review, and unit selection advice",
      "Zero-brokerage primary booking assistance with authorised developer partners",
    ],
    featuredOnHome: false,
  },
];
