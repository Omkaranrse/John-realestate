export interface Property {
  slug: string;
  title: string;
  shortTitle: string;
  developer: string;
  location: string;
  city: "Thane" | "Lonavala";
  state: "Maharashtra";
  microMarket: string;
  category: string;
  categories: string[];
  propertyTypes: string[];
  status: string;
  labels: string[];
  startingPriceDisplay: string;
  startingPriceNumeric: number; // in INR Crores for clean sorting & range filtering
  configurationSummary: string;
  sizeOrLandSummary?: string;
  possessionDate?: string;
  reraNumber: string;
  reraNote: string;
  bookingContact: string;
  shortDescription: string;
  overviewParagraphs: string[];
  highlights: { title: string; items: string[] }[];
  whyConsider?: string[];
  connectivityNotes?: string[];
  configurations?: { name: string; price: string }[];
  amenities: string[];
  featuredImage: string;
  originalCreativeImage?: string;
  galleryImages: { src: string; alt: string; caption?: string }[];
  featured: boolean;
  hasMaharashtraTag: boolean;
  disclaimer?: string;
  detailsTable: { label: string; value: string }[];
  faqs?: { question: string; answer: string }[];
}

export const properties: Property[] = [
  {
    slug: "lodha-belmont-richmond-drive-thane",
    title: "Lodha Belmont Richmond Drive",
    shortTitle: "Lodha Belmont",
    developer: "Lodha",
    location: "Richmond Drive, Thane",
    city: "Thane",
    state: "Maharashtra",
    microMarket: "Richmond County · Off. Thane–Dombivli Link Road",
    category: "New Projects / Luxury",
    categories: ["New Projects", "Luxury", "Residential"],
    propertyTypes: ["New Projects", "Residential"],
    status: "New Projects",
    labels: ["Featured", "Luxury", "MahaRERA Registered", "New Launch", "ZERO Brokerage"],
    startingPriceDisplay: "₹1.70 Cr+",
    startingPriceNumeric: 1.7,
    configurationSummary: "Premium 3 Bed & 3 Bed-with-Study Residences",
    reraNumber: "PR1330002600931",
    reraNote:
      "The project is registered with MahaRERA as Project Adelphi A and B under registration No. PR1330002600931, available at https://maharera.mahaonline.gov.in.",
    bookingContact: "Arosh John / John Real Estate – 9819881455",
    shortDescription:
      "Premium 3 Bed and 3 Bed-with-Study residences inside Richmond County, designed for families seeking larger homes, open surroundings, and a planned Lodha community.",
    overviewParagraphs: [
      "Lodha Belmont at Richmond Drive brings premium 3 Bed and 3 Bed-with-Study residences inside Richmond County, one of Thane’s most promising luxury residential neighbourhoods.",
      "Set within the larger Richmond County address, Lodha Belmont is designed for families who want bigger homes, open surroundings, strong amenities and a premium Lodha community at a comparatively attractive ticket size.",
      "Lodha Belmont is positioned as a premium high-rise residential offering at Richmond Drive. The project is part of Richmond County, a planned luxury neighbourhood that already has a wider residential identity through villa-led communities and premium residential formats.",
      "For buyers looking at a spacious 3 BHK in Thane, Lodha Belmont gives a strong option at a ticket size that remains attractive compared with many established premium locations in Thane.",
    ],
    whyConsider: [
      "Suitable for families who want a larger home without moving into the highest price brackets of central Thane.",
      "In established locations such as Pokhran Road, Kolshet, Majiwada and premium Ghodbunder Road pockets, similar large-format 3 BHK homes inside branded luxury communities often come at higher entry prices, depending on carpet area, floor, view, possession stage, specifications and amenities.",
      "At Richmond Drive, buyers get the advantage of a premium Lodha community, larger homes, open surroundings and improving connectivity from Thane.",
    ],
    connectivityNotes: [
      "Richmond Drive is becoming a serious residential address for Thane buyers evaluating the TDLR and Upper Thane growth corridor.",
      "From the Majiwada / Lake Shore Mall side, Richmond Drive is experienced in the 15 to 20 minute range in regular site-visit conditions, subject to traffic, rain, road work and time of travel.",
      "The opening of new bridge infrastructure on the Mumbai–Nashik Highway side and the continued widening of the highway corridor are improving connectivity across the TDLR belt.",
    ],
    configurations: [
      { name: "3 Bed Residences", price: "From ₹1.70 Cr+" },
      { name: "3 Bed-with-Study Residences", price: "From ₹2.00 Cr+" },
    ],
    highlights: [
      {
        title: "Who Should Buy At Lodha Belmont?",
        items: [
          "Families upgrading from 2 BHK to 3 BHK",
          "Buyers looking for 3 Bed or 3 Bed-with-Study homes in Thane",
          "Homebuyers comparing TDLR with Kolshet, Majiwada, Pokhran Road and Ghodbunder Road",
          "NRI buyers looking for a branded Thane project",
          "End-users who want a luxury community with better open space",
          "Buyers looking for a long-term residential micro-market",
        ],
      },
      {
        title: "Why Book Through John Real Estate?",
        items: [
          "Project details, floor plan understanding, and price sheet guidance",
          "Coordinated site visits and inventory selection",
          "Booking support and end-to-end transaction coordination",
          "Advisory backed by experience across Thane micro-markets since 2014",
        ],
      },
    ],
    amenities: [
      "Open landscaped spaces",
      "Clubhouse facilities",
      "Sports courts",
      "Wellness areas",
      "Swimming pools",
      "Senior citizen spaces",
      "School access",
      "Temple access",
      "Pet-friendly areas",
      "Community amenities",
    ],
    featuredImage: "/images/properties/lodha-belmont-clean.png",
    originalCreativeImage: "/images/properties/lodha-belmont.png",
    galleryImages: [
      {
        src: "/images/properties/lodha-belmont-clean.png",
        alt: "Lodha Belmont Richmond Drive entrance gateway and landscaped avenue",
        caption: "Lodha Belmont at Richmond Drive — Richmond County arrival vista",
      },
      {
        src: "/images/properties/lodha-belmont.png",
        alt: "Lodha Belmont Richmond Drive project overview by John Real Estate",
        caption: "Official Lodha Belmont Richmond Drive project visual",
      },
    ],
    featured: true,
    hasMaharashtraTag: true,
    disclaimer:
      "This project page is for customer awareness and sales assistance. Lodha, Lodha Belmont, Richmond County and related project names, marks and brand assets belong to their respective owner / developer / promoter. John Real Estate is an authorised channel partner / sales partner and may receive brokerage, commission or professional remuneration from the developer on successful transactions. Prices, offers, availability, inventory, payment plans, carpet areas, layouts, possession timelines, amenities, specifications and approvals are subject to change and must be verified with the developer, MahaRERA and official booking documents. Travel times are indicative and may vary depending on traffic, road work, weather, vehicle type and time of travel.",
    detailsTable: [
      { label: "Project Name", value: "Lodha Belmont" },
      { label: "Location", value: "Richmond Drive, Thane" },
      { label: "Neighbourhood", value: "Richmond County" },
      { label: "Configurations", value: "3 Bed and 3 Bed-with-Study Residences" },
      { label: "Starting Price", value: "From ₹1.70 Cr+" },
      { label: "MahaRERA No.", value: "PR1330002600931" },
      { label: "Property Type", value: "New Projects, Residential" },
      { label: "Booking Assistance", value: "Arosh John / John Real Estate – 9819881455" },
    ],
    faqs: [
      {
        question: "What is Lodha Belmont?",
        answer:
          "Lodha Belmont is a premium residential project at Richmond Drive, Thane, offering 3 Bed and 3 Bed-with-Study residences inside Richmond County by Lodha.",
      },
      {
        question: "Where is Lodha Belmont located?",
        answer:
          "Lodha Belmont is located at Richmond Drive, within Richmond County, in the TDLR / Upper Thane growth corridor.",
      },
      {
        question: "What is the starting price of Lodha Belmont?",
        answer:
          "The current project communication mentions 3 Bed Residences from ₹1.70 Cr+ and 3 Bed-with-Study Residences from ₹2.00 Cr+.",
      },
      {
        question: "What is the RERA number of Lodha Belmont?",
        answer: "The RERA number mentioned for Lodha Belmont is PR1330002600931.",
      },
      {
        question: "How far is Lodha Belmont from Lake Shore Mall / Majiwada?",
        answer:
          "In regular site-visit conditions, Richmond Drive is being reached from the Majiwada / Lake Shore Mall side in around 15 to 20 minutes, subject to traffic, weather, road work and time of travel.",
      },
    ],
  },
  {
    slug: "lodha-villa-royale-thane",
    title: "Lodha Villa Royale Thane",
    shortTitle: "Lodha Villa Royale",
    developer: "Lodha",
    location: "Thane",
    city: "Thane",
    state: "Maharashtra",
    microMarket: "Off. Thane–Dombivli Link Road",
    category: "Luxury / New Projects",
    categories: ["Luxury", "New Projects", "Villas", "Plots", "Residential"],
    propertyTypes: ["New Projects", "Plots", "Villa", "Residential"],
    status: "New Projects",
    labels: ["Featured", "Luxury", "MahaRERA Registered", "ZERO Brokerage"],
    startingPriceDisplay: "₹1.79 Cr onwards",
    startingPriceNumeric: 1.79,
    configurationSummary: "Independent Villa on Your Own Land",
    sizeOrLandSummary: "200 Sq. Yards Land Parcel",
    reraNumber: "P51700026503",
    reraNote:
      "The project is registered with MahaRERA under the registration No. P51700026503 available at https://maharera.mahaonline.gov.in.",
    bookingContact: "John Real Estate – 9820148755 / 9819881455",
    shortDescription:
      "A gated estate consisting solely of private villas on your own land, featuring tree-bordered streets, expansive grounds, and a tranquil lake in the Mumbai Metropolitan Region.",
    overviewParagraphs: [
      "Introducing Lodha Villa Royale, your ideal abode where you have complete control, from the identification at the entrance to the plot of land on which your villa is situated.",
      "Nestled in a lush environment lies Mumbai Region’s most well-kept secret: an estate consisting solely of villas with a tranquil lake, tree-bordered streets, expansive grounds, and a community of like-minded individuals who have chosen to live life on their own conditions and possess their own property.",
      "This gated community offers a unique opportunity to own your very own villa on your very own property. Enjoy morning coffee on your private terrace with views of the surrounding nature, spacious interiors, and landscaped gardens along with a community clubhouse.",
    ],
    highlights: [
      {
        title: "Estate Highlights",
        items: [
          "Exclusive all-villa gated residential estate",
          "Own villa situated on your own land parcel (200 Sq. Yards)",
          "Tranquil lake and tree-bordered internal avenues",
          "Private terrace and lush landscaped garden surroundings",
          "Clubhouse and community lifestyle amenities",
        ],
      },
    ],
    connectivityNotes: [
      "Situated off Thane–Dombivli Link Road in the Thane region, offering an unhurried gated estate setting within easy reach of the Mumbai Metropolitan Region.",
    ],
    amenities: [
      "Tranquil estate lake",
      "Tree-bordered streets",
      "Landscaped gardens",
      "Private terrace living",
      "Community clubhouse",
      "Gated estate security",
    ],
    featuredImage: "/images/properties/lodha-villa-royale-clean.jpg",
    originalCreativeImage: "/images/properties/lodha-villa-royale.jpg",
    galleryImages: [
      {
        src: "/images/properties/lodha-villa-royale-clean.jpg",
        alt: "Lodha Villa Royale Thane classical brick and stone villa facade",
        caption: "Lodha Villa Royale Thane — Classical villa architecture on private land",
      },
      {
        src: "/images/properties/lodha-villa-royale.jpg",
        alt: "Lodha Villa Royale Thane Elite Collection presentation",
        caption: "Lodha Villa Royale — Elite Collection overview",
      },
    ],
    featured: true,
    hasMaharashtraTag: false,
    detailsTable: [
      { label: "Project Name", value: "Lodha Villa Royale Thane" },
      { label: "Location", value: "Off. Thane–Dombivli Link Road, Thane" },
      { label: "Starting Price", value: "₹1,79,00,000 / Onwards (₹1.79 Cr onwards)" },
      { label: "Land Parcel", value: "200 Sq. Yards" },
      { label: "Property Type", value: "New Projects, Plots, Villa, Residential" },
      { label: "Property Status", value: "New Projects" },
      { label: "MahaRERA No.", value: "P51700026503" },
    ],
  },
  {
    slug: "amoda-reserve-south-park-lonavala",
    title: "Amoda Reserve South Park",
    shortTitle: "Amoda Reserve South Park",
    developer: "Kalpataru",
    location: "Lonavala",
    city: "Lonavala",
    state: "Maharashtra",
    microMarket: "Kunenama Hills · Lonavala",
    category: "Luxury Villas / New Projects",
    categories: ["Luxury", "New Projects", "Villas", "Residential"],
    propertyTypes: ["New Projects", "Villa", "Residential"],
    status: "New Projects",
    labels: ["Luxury", "MahaRERA Registered", "ZERO Brokerage"],
    startingPriceDisplay: "₹4.10 Cr",
    startingPriceNumeric: 4.1,
    configurationSummary: "3, 4 & 5 Bed Luxury Villas",
    sizeOrLandSummary: "2,324 Sq. Ft.",
    possessionDate: "June 2025",
    reraNumber: "P52100003084",
    reraNote:
      "Amoda Reserve – South Park : MahaRERA Reg. No: P52100003084. For further details, please visit https://maharera.mahaonline.gov.in/.",
    bookingContact: "John Real Estate – 9820148755 / 9819881455",
    shortDescription:
      "Nestled amidst the Kunenama hills in Lonavala, South Park at Amoda Reserve by Kalpataru presents 3, 4, and 5-bedroom luxury villas with themed gardens and a 6+ acre grand club.",
    overviewParagraphs: [
      "Nestled amidst the Kunenama hills in Lonavala, South Park at Amoda Reserve is an exclusive residential enclave by Kalpataru cherished by a select few. The meticulously planned landscapes surrounding the villas pair with themed gardens—including fruit parks, rock gardens, salad and herb gardens—water bodies, camping grounds, and pet parks.",
      "These exquisitely designed 3, 4, and 5-bedroom villas offer a serene mountain sanctuary built for comfort and elegance, complemented by priority membership to a grand club spanning over 6 acres.",
    ],
    highlights: [
      {
        title: "Enclave & Lifestyle Highlights",
        items: [
          "Developed by Kalpataru amidst the Kunenama hills, Lonavala",
          "Typology: 3, 4, and 5 Bed Luxury Villas (starting size 2,324 Sq. Ft.)",
          "Priority membership to a grand club spanning over 6 acres",
          "Themed gardens: Fruit Park, Rock Garden, Salad & Herb Gardens, and Water Bodies",
        ],
      },
    ],
    connectivityNotes: [
      "Located in the scenic Kunenama hills micro-market of Lonavala, accessible from both Mumbai and Pune for weekend retreats and primary villa living.",
    ],
    amenities: [
      "Aerobics Zone",
      "Banquet Hall",
      "Camping Zone",
      "Club House",
      "Fitness Zone",
      "Fruit Park",
      "Gym",
      "Kids Play Area",
      "Open Air Jacuzzi",
      "Pet Park",
      "Rock Garden",
      "Spa",
      "Squash Court",
      "Swimming Pool",
      "Table Tennis Room",
    ],
    featuredImage: "/images/properties/amoda-reserve.jpg",
    galleryImages: [
      {
        src: "/images/properties/amoda-reserve.jpg",
        alt: "Amoda Reserve South Park Lonavala contemporary hillside villa with infinity pool",
        caption: "Amoda Reserve South Park, Lonavala — Hillside villa overlooking the Kunenama valley",
      },
    ],
    featured: true,
    hasMaharashtraTag: false,
    detailsTable: [
      { label: "Project Name", value: "Amoda Reserve South Park Lonavala by Kalpataru" },
      { label: "Location", value: "Kunenama Hills, Lonavala" },
      { label: "Typology", value: "3, 4, and 5 Bed Luxury Villas" },
      { label: "Starting Price", value: "Starting ₹4,10,00,000 (₹4.10 Cr)" },
      { label: "Property Size", value: "2324 SqFt" },
      { label: "Possession Date (Listed)", value: "June 2025" },
      { label: "Property Type", value: "New Projects, Villa, Residential" },
      { label: "MahaRERA No.", value: "P52100003084" },
    ],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}
