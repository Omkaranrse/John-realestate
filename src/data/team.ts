export interface TeamMember {
  slug: string;
  name: string;
  designation: string;
  tier: "founder" | "senior" | "associate";
  image: string;
  serviceAreas?: string;
  specialties?: string[];
  phone?: string;
  bio?: string;
  hasDedicatedProfile: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    slug: "arosh-john",
    name: "Arosh John",
    designation: "Founder",
    tier: "founder",
    image: "/images/team/arosh-john.jpg",
    serviceAreas: "Thane, Mumbai & Beyond",
    specialties: [
      "Luxury & Premium Transactions",
      "Resale Advisory",
      "NRI Transactions",
      "Property Management",
      "New Developer Projects",
    ],
    phone: "9820148755",
    bio: "Founder of John Real Estate (est. 2014) and Founder & Editor of Thane Real Estate News (TREN). Over a decade of experience in real estate consulting with a background in Information Technology, bringing an analytical, process-driven, and transparent advisory approach to Thane and MMR.",
    hasDedicatedProfile: false,
  },
  {
    slug: "kamlesh-raut",
    name: "Kamlesh Raut",
    designation: "Senior Partner Associate",
    tier: "senior",
    image: "/images/team/kamlesh-raut.png",
    serviceAreas: "Thane",
    specialties: ["Real Estate Sales", "Property Management"],
    phone: "98198 81623",
    hasDedicatedProfile: true,
  },
  {
    slug: "akash-john",
    name: "Akash John",
    designation: "Senior Partner Associate",
    tier: "senior",
    image: "/images/team/akash-john.png",
    serviceAreas: "Thane",
    specialties: ["Real Estate Sales", "Property Management"],
    phone: "80756 81169",
    hasDedicatedProfile: true,
  },
  {
    slug: "aniket-sawant",
    name: "Aniket Sawant",
    designation: "Senior Partner Associate",
    tier: "senior",
    image: "/images/team/aniket-sawant.png",
    serviceAreas: "Thane",
    specialties: ["Real Estate Sales", "Property Management", "Property Registration"],
    phone: "93264 48751",
    hasDedicatedProfile: true,
  },
  {
    slug: "sahil-thakur",
    name: "Sahil Thakur",
    designation: "Senior Partner Associate",
    tier: "senior",
    image: "/images/team/sahil-thakur.png",
    serviceAreas: "Thane",
    specialties: ["Real Estate Sales", "Property Management", "Property Registration"],
    phone: "93722 10521",
    hasDedicatedProfile: true,
  },
  {
    slug: "chandrakant-bhandwalkar",
    name: "Chandrakant Bhandwalkar",
    designation: "Sales Associate",
    tier: "associate",
    image: "/images/team/chandrakant-bhandwalkar.png",
    serviceAreas: "Thane",
    specialties: ["Residential Advisory", "Client Coordination"],
    hasDedicatedProfile: false,
  },
  {
    slug: "sujay-chavan",
    name: "Sujay Chavan",
    designation: "Sales Associate",
    tier: "associate",
    image: "/images/team/sujay-chavan.png",
    serviceAreas: "Thane",
    specialties: ["Residential Advisory", "Site Visits & Client Support"],
    hasDedicatedProfile: false,
  },
  {
    slug: "kimaya-gawade",
    name: "Kimaya Gawade",
    designation: "Office Admin",
    tier: "associate",
    image: "/images/team/kimaya-gawade.png",
    serviceAreas: "Thane Offices",
    specialties: ["Client Coordination", "Documentation Administration"],
    hasDedicatedProfile: false,
  },
];

export const dedicatedAgents = teamMembers.filter((m) => m.hasDedicatedProfile);

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((m) => m.slug === slug);
}
