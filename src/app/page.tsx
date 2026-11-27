import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { properties } from "@/data/properties";
import { servicesData } from "@/data/services";
import { teamMembers } from "@/data/team";
import { aboutData } from "@/data/about";
import { pinfoldReviewNotes, reviewsOverview } from "@/data/reviews";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { TeamCard } from "@/components/TeamCard";
import { PinfoldReviews } from "@/components/PinfoldReviews";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Real Estate Advisory in Thane, Mumbai & Beyond`,
  description:
    "Established in 2014, John Real Estate is a MahaRERA-registered real estate advisory in Thane, Mumbai & Beyond. Defined By Trust | Driven By Expertise.",
};

const APPROACH_HIGHLIGHTS = [
  "Luxury and premium transactions",
  "Resale advisory",
  "NRI transactions",
  "Property management",
  "Commercial and warehousing solutions",
];

const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Verified & Compliant Properties",
    description:
      "Every property we recommend is thoroughly verified. We conduct document checks for resale properties and work with MahaRERA-registered developments for new projects.",
  },
  {
    number: "02",
    title: "Advisory-Driven Professionalism",
    description:
      "We are not salespeople. We are advisors. Our focus is on transparent guidance, informed decisions and protecting our clients' interests.",
  },
  {
    number: "03",
    title: "Beyond the Transaction",
    description:
      "Our relationship doesn't end at the sale. We provide after-sales support, documentation clarity and continued guidance.",
  },
];

export default function HomePage() {
  const featuredServices = servicesData.filter((s) => s.featuredOnHome);

  return (
    <div className="bg-ivory">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#121412] text-ivory">
        {/* Crisp Full-Bleed Architectural Twilight Photograph */}
        <div className="absolute inset-0">
          <Image
            src="/images/editorial/hero-architecture.jpg"
            alt="Luxury glass and bronze residential high-rise towers overlooking lush green hills at golden twilight from a stone terrace"
            fill
            priority
            quality={92}
            sizes="100vw"
            className="object-cover object-[62%_center] sm:object-center"
          />
          {/* Balanced Directional Scrims — keep skyline & terrace luminous */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1110]/88 via-[#0F1110]/45 to-transparent sm:w-[72%]" />
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#0F1110]/60 via-[#0F1110]/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#0F1110]/92 via-[#0F1110]/45 to-transparent" />
        </div>

        {/* Spacer preserving clearance below floating Liquid Gold navbar */}
        <div className="h-28 sm:h-32 shrink-0" aria-hidden="true" />

        {/* Monumental Foreground Editorial Content */}
        <div className="editorial-container relative z-10 py-10 sm:py-14 my-auto">
          <div className="max-w-2xl space-y-7">
            <div className="flex items-center gap-3.5">
              <span
                className="h-px w-8 bg-[#C6A97A] shrink-0"
                aria-hidden="true"
              />
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DFC99B]">
                Thane&apos;s Real Estate Advisory · Est. {siteConfig.established}
              </p>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[72px] xl:text-[78px] font-medium leading-[1.01] tracking-[-0.02em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
              Real Estate Decisions Deserve{" "}
              <span className="italic font-normal text-[#EFE4CE]">
                Better Advice.
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#F7F6F2]/88 max-w-xl font-normal">
              From finding the right home to making strategic property decisions,
              we bring clarity, expertise and trust to every step of your real
              estate journey.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/properties/"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#F7F6F2] text-[#20211F] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A97A] hover:text-white transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
              >
                <span>Explore Properties</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact-john-real-estate-thane/"
                className="inline-flex items-center justify-center border border-white/30 bg-white/[0.06] backdrop-blur-md px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-[#20211F] transition-all duration-300"
              >
                Speak With an Advisor
              </Link>
            </div>
          </div>
        </div>

        {/* Architectural Bottom Specification Bar (kept clear of bottom-right WhatsApp widget) */}
        <div className="relative z-10 border-t border-white/15 bg-[#111311]/70 backdrop-blur-md">
          <div className="editorial-container py-5 sm:py-6 lg:pr-56">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 items-center">
              <div className="flex items-center gap-3 sm:border-r sm:border-white/15 sm:pr-5">
                <ShieldCheck className="h-4 w-4 text-[#C6A97A] shrink-0" />
                <div>
                  <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC99B]">
                    Advisory Legacy
                  </span>
                  <span className="block text-xs sm:text-[13px] font-medium text-white mt-0.5">
                    Trusted Real Estate Advisors Since {siteConfig.established}
                  </span>
                </div>
              </div>

              <div className="sm:border-r sm:border-white/15 sm:pr-5">
                <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC99B]">
                  MahaRERA Registration
                </span>
                <span className="block text-xs sm:text-[13px] font-medium text-white mt-0.5">
                  Reg. No. {siteConfig.mahareraNumber}
                </span>
              </div>

              <div className="lg:border-r lg:border-white/15 lg:pr-5">
                <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC99B]">
                  Advisory Markets
                </span>
                <span className="block text-xs sm:text-[13px] font-medium text-white mt-0.5">
                  Thane · Mumbai &amp; Beyond
                </span>
              </div>

              <div className="hidden lg:flex justify-start">
                <a
                  href="#featured-properties"
                  className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F6F2]/85 hover:text-[#DFC99B] transition-colors"
                >
                  <span>Curated Residences</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION (OUR APPROACH) */}
      <section className="py-20 lg:py-28 border-b border-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-stone">
              <Image
                src="/images/editorial/approach-interior.jpg"
                alt="Sunlit contemporary residence opening onto a private terrace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
            <p className="eyebrow">OUR APPROACH</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.12] tracking-tight text-charcoal">
              More Than Realtors. We&apos;re Your Advisors.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-charcoal/85">
              At John Real Estate, we believe real estate is not about
              transactions. It&apos;s about relationships. Since 2014, we have
              built our reputation on trust, professionalism and advisory-driven
              solutions.
            </p>

            <ul className="pt-2 space-y-3 border-t border-hairline">
              {APPROACH_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 pt-1 text-sm sm:text-base text-charcoal"
                >
                  <Check className="h-4 w-4 text-bronze shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link
                href="/about-john-real-estate-top-agent-thane/"
                className="inline-flex items-center gap-2 bg-charcoal text-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-bronze transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: FEATURED PROPERTIES */}
      <section
        id="featured-properties"
        className="py-20 lg:py-28 bg-stone/60 border-b border-hairline"
      >
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              eyebrow="CURATED OPPORTUNITIES"
              heading="Properties Worth Your Attention."
              description="Selected MahaRERA-registered residential developments across Thane and Lonavala, evaluated for neighbourhood strength, livability, and long-term value."
            />
            <Link
              href="/properties/"
              className="inline-flex items-center gap-2 border border-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Explore All Properties</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property, idx) => (
              <Reveal key={property.slug} delay={idx * 0.06}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR ADVISORY SERVICES */}
      <section className="py-20 lg:py-28 border-b border-hairline">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              eyebrow="HOW WE HELP"
              heading="Guidance at Every Step of Your Property Journey."
            />
            <Link
              href="/services/"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:text-bronze-dark underline decoration-bronze underline-offset-4 shrink-0"
            >
              View All 8 Advisory Services
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <article className="group bg-white border border-hairline flex flex-col h-full transition-colors duration-300 hover:border-bronze/60">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                        {service.number}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-hairline">
                      <Link
                        href={`/services/#${service.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal group-hover:text-bronze-dark transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY JOHN REAL ESTATE */}
      <section className="py-20 lg:py-28 bg-dark-surface text-ivory">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="EXPERIENCE. INTEGRITY. RESULTS."
            heading="Trust Is Built Into Everything We Do."
            theme="dark"
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border-t border-white/15">
            {DIFFERENTIATORS.map((diff, idx) => (
              <Reveal
                key={diff.number}
                delay={idx * 0.08}
                className={`py-10 md:py-12 ${
                  idx > 0
                    ? "border-t md:border-t-0 md:border-l border-white/15 md:pl-10"
                    : ""
                } ${idx < 2 ? "md:pr-10" : ""}`}
              >
                <div className="space-y-4">
                  <span className="font-serif text-4xl font-medium text-bronze">
                    {diff.number}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ivory">
                    {diff.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-ivory/75">
                    {diff.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: COMPANY STORY & FOUNDER */}
      <section className="py-20 lg:py-28 border-b border-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-stone">
              <Image
                src={aboutData.founder.image}
                alt="Arosh John — Founder of John Real Estate"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <p className="eyebrow">FOUNDER & LEADERSHIP</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.12] tracking-tight text-charcoal">
              Built on Relationships. Driven by Trust.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-charcoal/85">
              Founded in 2014 by <strong>Arosh John</strong>, John Real Estate
              brings more than a decade of real estate consulting experience to
              Thane, Mumbai & Beyond—combining analytical rigor, regulatory
              accountability, and client-first counsel.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  title: "Founded in 2014",
                  sub: "More than a decade of real estate consulting experience",
                },
                {
                  title: "MahaRERA Certified Since 2017",
                  sub: `Registration No. ${siteConfig.mahareraNumber}`,
                },
                {
                  title: "Advisory Focus",
                  sub: "Luxury, premium, resale, NRI & property management",
                },
                {
                  title: "Thane Market Authority",
                  sub: "Founder & Editor of Thane Real Estate News (TREN)",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-hairline p-5"
                >
                  <p className="font-serif text-xl font-medium text-charcoal">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3">
              <Link
                href="/about-john-real-estate-top-agent-thane/"
                className="inline-flex items-center gap-2 bg-charcoal text-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-bronze transition-colors"
              >
                <span>Know Our Story</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: TEAM */}
      <section className="py-20 lg:py-28 bg-stone/50 border-b border-hairline">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              eyebrow="THE PEOPLE BEHIND THE ADVICE"
              heading="Meet Your Real Estate Advisors."
              description="Skilled and trained consultants committed to clear communication, verified documentation, and attentive support."
            />
            <Link
              href="/our-team/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:text-bronze-dark underline decoration-bronze underline-offset-4 shrink-0"
            >
              <span>Full Team Directory</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {teamMembers.map((member, idx) => (
              <Reveal key={member.slug} delay={idx * 0.04}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: TRUST & CREDENTIALS */}
      <section className="py-20 lg:py-24 bg-ivory border-b border-hairline">
        <div className="editorial-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="CREDENTIALS & ASSURANCE"
                heading="Accountability Backed by Regulatory Standing."
              />
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <div className="inline-flex items-center gap-3 bg-white border border-hairline px-5 py-3.5">
                <div className="relative h-9 w-9 shrink-0">
                  <Image
                    src="/images/trust/maharera.png"
                    alt="MahaRERA Registration Seal"
                    fill
                    sizes="36px"
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    MahaRERA Registration
                  </span>
                  <span className="font-serif text-xl font-semibold text-charcoal">
                    {siteConfig.mahareraNumber}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Associations Row (Restrained Typography + MahaRERA Seal) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline bg-white">
            {siteConfig.associations.map((assoc) => (
              <div
                key={assoc.code}
                className="p-6 sm:p-7 border-r border-b border-hairline flex flex-col justify-between space-y-3"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                  Affiliation
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-charcoal">
                    {assoc.code}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{assoc.name}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Service Commitments Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="bg-stone/60 border border-hairline p-6 flex items-start gap-4"
              >
                <div className="relative h-10 w-10 shrink-0 mt-0.5">
                  <Image
                    src={pillar.image}
                    alt={pillar.label}
                    fill
                    sizes="40px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-charcoal">
                    {pillar.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8B: GOOGLE REVIEWS & PUBLIC STANDING (PINFOLD) */}
      <section className="py-20 lg:py-24 bg-stone/40 border-b border-hairline">
        <div className="editorial-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              eyebrow={reviewsOverview.eyebrow}
              heading={reviewsOverview.heading}
              description={reviewsOverview.subtitle}
            />

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <div className="bg-white border border-hairline px-4 py-2.5 flex items-center gap-3">
                <span className="font-serif text-2xl font-semibold text-charcoal leading-none">
                  {reviewsOverview.rating}
                </span>
                <div className="flex flex-col">
                  <div className="flex items-center gap-0.5 text-bronze">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#A88B63] text-[#A88B63]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-muted mt-0.5">
                    {reviewsOverview.ratingCountLabel}
                  </span>
                </div>
              </div>

              <a
                href={reviewsOverview.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-charcoal text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-bronze transition-colors"
              >
                <span>View on Google Maps</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <PinfoldReviews
            notes={pinfoldReviewNotes}
            heading={{
              show: true,
              title: reviewsOverview.boardTitle,
              subtitle: reviewsOverview.boardSubtitle,
            }}
          />

          <p className="text-xs leading-relaxed text-muted max-w-3xl">
            {reviewsOverview.disclaimer}
          </p>
        </div>
      </section>

      {/* SECTION 9: CONTACT CTA */}
      <section className="relative py-24 lg:py-32 bg-dark-surface text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/properties/amoda-reserve.jpg"
            alt="Evening architectural residence setting"
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#20221F] via-[#20221F]/90 to-[#20221F]/75" />
        </div>

        <div className="editorial-container relative z-10 max-w-3xl text-center mx-auto space-y-6">
          <p className="eyebrow">PRIVATE CONSULTATION</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.12] tracking-tight text-white">
            Your Next Property Decision Starts With the Right Conversation.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-ivory/80 max-w-2xl mx-auto">
            Whether you&apos;re buying, selling or looking for professional
            property advice, our team is here to guide you.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact-john-real-estate-thane/"
              className="inline-flex items-center justify-center gap-2 bg-bronze text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-bronze-dark transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={siteConfig.phones[0].tel}
              className="inline-flex items-center justify-center gap-2 border border-white/40 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-white hover:text-charcoal transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Call Our Team</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
