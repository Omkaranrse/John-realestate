export const siteConfig = {
  name: "John Real Estate",
  tagline: "Defined By Trust | Driven By Expertise",
  positioning: "More Than Realtors, We're Your Advisors.",
  established: 2014,
  mahareraRegisteredSince: 2017,
  mahareraNumber: "A51700001835",
  description:
    "John Real Estate – Your trusted real estate consultancy in Thane, Mumbai & Beyond. We specialize in Luxury & Premium Transactions, Resale Advisory, NRI Transactions, Property Management, Commercial & Warehousing Solutions, and New Developer Projects.",
  shortFooterDescription:
    "Your trusted real estate consultancy in Thane, Mumbai & Beyond since 2014. MahaRERA-registered property advisors committed to transparency, compliance, and lifelong client relationships.",
  email: "info@johnrealestate.in",
  phones: [
    { label: "9820148755", raw: "+919820148755", tel: "tel:+919820148755" },
    { label: "9819881455", raw: "+919819881455", tel: "tel:+919819881455" },
  ],
  whatsappUrl: "https://wa.me/919820148755",
  workingHours: "10 AM – 7 PM, All 7 Days",
  offices: [
    {
      name: "Ghodbunder Road Office (Primary)",
      shortAddress:
        "Shop No.19, Boulevard Premium Shopping, Lodha Splendora, GB Road, Thane West",
      fullAddress:
        "Shop No.19, Boulevard Premium Shopping, Lodha Splendora, Bhayandarpada, Ghodbunder Road, Thane West - 400615",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Shop+No.19+Boulevard+Premium+Shopping+Lodha+Splendora+Bhayandarpada+Ghodbunder+Road+Thane+West+400615",
    },
    {
      name: "Upper Thane / Mankoli Office",
      shortAddress:
        "Office No.105 & 106, RK Royal City, Mankoli, Near Lodha Upper Thane",
      fullAddress:
        "Office No.105 & 106, 1st Floor, RK Royal City, Mankoli, Near Lodha Upper Thane, Off. Thane-Nashik Highway - 421302",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=RK+Royal+City+Mankoli+Near+Lodha+Upper+Thane+Off+Thane+Nashik+Highway+421302",
    },
  ],
  social: [
    { name: "Facebook", href: "https://www.facebook.com/johnrealestate.in/" },
    { name: "WhatsApp", href: "https://wa.me/+919820148755" },
    { name: "LinkedIn", href: "https://in.linkedin.com/company/john-real-estate" },
    { name: "Instagram", href: "https://www.instagram.com/johnrealestate.in/" },
    {
      name: "YouTube",
      href: "https://www.youtube.com/channel/UCbAGcC5mPLJMbXVWMqGnN6g",
    },
  ],
  associations: [
    {
      code: "MahaRERA",
      name: "MahaRERA Registered",
      detail: "Reg. No. A51700001835 · Registered & Certified Since 2017",
      image: "/images/trust/maharera.png",
    },
    {
      code: "NAR India",
      name: "National Association of Realtors – India",
      detail: "Member Realtor Association",
    },
    {
      code: "TEAA",
      name: "Thane Estate Agents Association",
      detail: "Member Realtor Association",
    },
    {
      code: "GREAAT",
      name: "GREAAT",
      detail: "Member Realtor Association",
    },
  ],
  pillars: [
    {
      label: "Verified Properties",
      image: "/images/trust/verified.png",
      description:
        "Complete document checks for resale properties and MahaRERA-registered developments for new projects.",
    },
    {
      label: "Professional Service",
      image: "/images/trust/professional-services.png",
      description:
        "Advisory-driven guidance focused on transparency, accountability, and protecting client interests.",
    },
    {
      label: "After-Sales Support",
      image: "/images/trust/support.png",
      description:
        "Continued assistance with documentation clarity, registrations, and ongoing property advisory.",
    },
  ],
  copyright: "© 2026 John Real Estate | All Rights Reserved",
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about-john-real-estate-top-agent-thane/",
  },
  {
    label: "Properties",
    href: "/properties/",
    children: [
      {
        label: "All Properties",
        href: "/properties/",
        description: "Explore all curated residential opportunities",
      },
      {
        label: "New Projects",
        href: "/status/new-projects/",
        description: "MahaRERA-registered developer launches",
      },
      {
        label: "Luxury Properties",
        href: "/label/luxury/",
        description: "Exclusive homes and gated villa estates",
      },
      {
        label: "Maharashtra",
        href: "/state/maharashtra/",
        description: "Thane & Maharashtra portfolio",
      },
    ],
  },
  { label: "Services", href: "/services/" },
  { label: "Our Team", href: "/our-team/" },
  { label: "Contact", href: "/contact-john-real-estate-thane/" },
];
