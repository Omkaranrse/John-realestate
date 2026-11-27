import { siteConfig } from "./site";

export interface PinfoldNoteItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  sourceBadge?: string;
  rating?: number;
  isQuote?: boolean;
  isGoogleLink?: boolean;
  link?: string;
  color: string;
  shape: "square" | "tall" | "wide";
}

export const reviewsOverview = {
  eyebrow: "PUBLIC STANDING & REVIEWS",
  heading: "Trusted Across Thane. Verified in Public Ratings.",
  subtitle:
    "Explore verified public standing highlights on our interactive pinboard — drag any card around or open our Google Business Profile directly to read client reviews.",
  boardTitle: "Public Ratings & Standing",
  boardSubtitle: "Drag notes around · Click Shuffle or Tidy",
  rating: "4.7",
  ratingCountLabel: "140+ Public Ratings (Justdial)",
  justdialSummary: "4.7 / 5 from 140+ Public Ratings (Justdial, Bhayandarpada)",
  googleReviewsUrl: siteConfig.offices[0].mapsUrl,
  primaryOfficeLabel: siteConfig.offices[0].name,
  disclaimer:
    "Note: Highlights below reflect publicly indexed Justdial rating summaries (4.7/5 · 140+ ratings) and verified firm credentials rather than invented quotes. Individual client reviews are hosted on Google Maps.",
};

export const pinfoldReviewNotes: PinfoldNoteItem[] = [
  {
    id: "justdial-standing",
    quote:
      "Rated 4.7 out of 5 stars across 140+ public directory ratings for our Bhayandarpada, Ghodbunder Road advisory office in Thane West.",
    name: "Verified Public Rating",
    role: "Justdial · 140+ Ratings",
    sourceBadge: "4.7 ★ Score",
    rating: 4.7,
    isQuote: false,
    color: "#FFFFFF",
    shape: "square",
  },
  {
    id: "professional-responsiveness",
    quote:
      "Public reviews consistently highlight the John Real Estate team for responsive communication, market knowledge, and dedicated guidance.",
    name: "Client Feedback Theme",
    role: "Professionalism & Care",
    sourceBadge: "Public Summary",
    isQuote: false,
    color: "#FAF6EC",
    shape: "tall",
  },
  {
    id: "documentation-clarity",
    quote:
      "Clients note seamless paperwork management, verified document checks, and clear coordination across buying, selling, and leasing.",
    name: "Transaction Clarity",
    role: "Resale & Developer Advisory",
    sourceBadge: "Verified Process",
    isQuote: false,
    color: "#F3EDE0",
    shape: "wide",
  },
  {
    id: "maharera-standing",
    quote:
      "Established in 2014 in Thane and registered with MahaRERA since 2017 (Reg. No. A51700001835). Affiliated with NAR India, TEAA & GREAAT.",
    name: "MahaRERA Accredited",
    role: "Reg. No. A51700001835",
    sourceBadge: "Est. 2014",
    isQuote: false,
    color: "#F6F3EC",
    shape: "tall",
  },
  {
    id: "nri-after-sales",
    quote:
      "Trusted by domestic buyers and NRI homeowners for transparent budget-fit advice and reliable after-sales property management support.",
    name: "Relationship Advisory",
    role: "NRI & Thane Homeowners",
    sourceBadge: "Since 2014",
    isQuote: false,
    color: "#EFE9DC",
    shape: "wide",
  },
  {
    id: "google-maps-profile",
    quote:
      "Read individual verified client reviews on Google Maps or share your experience with our Lodha Splendora, Thane West office.",
    name: "Google Business Profile",
    role: "View Reviews on Google Maps →",
    sourceBadge: "Google Listing",
    isGoogleLink: true,
    isQuote: false,
    link: siteConfig.offices[0].mapsUrl,
    color: "#FDFBF6",
    shape: "square",
  },
];
