import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, Compass, Handshake, ShieldCheck } from "lucide-react";
import { aboutData } from "@/data/about";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";
import { TeamCard } from "@/components/TeamCard";

export const metadata: Metadata = {
  title: "About John Real Estate",
  description:
    "Established in 2014 in Thane, John Real Estate is a MahaRERA-registered real estate consultancy built on trust, transparency, and lifelong relationships.",
};

const advisoryPrinciples = [
  {
    icon: Compass,
    title: "Understand your options",
    detail: "We explain the local market and what each option means for you.",
  },
  {
    icon: ClipboardCheck,
    title: "Check the details",
    detail: "We help you evaluate properties and work through the paperwork.",
  },
  {
    icon: Handshake,
    title: "Stay supported",
    detail: "You can come back to us for guidance after the transaction.",
  },
];

export default function AboutPage() {
  const { founder } = aboutData;

  return (
    <div className="bg-ivory text-charcoal">
      <section className="border-b border-hairline pb-12 pt-32 sm:pt-40 lg:pb-16">
        <div className="editorial-container">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-4 text-bronze-dark">{aboutData.heroEyebrow}</p>
              <h1 className="max-w-[14ch] text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                Real estate advice rooted in Thane
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/80 sm:text-lg">
                We help buyers, sellers, and investors make informed property
                decisions in Thane, Mumbai, and beyond.
              </p>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden bg-stone sm:aspect-[16/9] lg:col-span-6 lg:aspect-[5/4]">
              <Image
                src="/images/editorial/hero-skyline-crop.png"
                alt="Thane’s residential skyline viewed from a balcony"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-3 divide-x divide-hairline border-y border-hairline text-center text-xs font-semibold leading-snug sm:text-sm lg:mt-10">
            <li className="px-2 py-4">Established in {siteConfig.established}</li>
            <li className="px-2 py-4">Based in Thane</li>
            <li className="px-2 py-4">MahaRERA registered</li>
          </ul>
        </div>
      </section>

      <section id="founder" className="scroll-mt-28 py-14 sm:py-20 lg:py-24">
        <div className="editorial-container grid items-center gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden bg-stone">
            <Image
              src={founder.image}
              alt={founder.name}
              fill
              sizes="(max-width: 767px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="eyebrow mb-3 text-bronze-dark">Founder</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {founder.name}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Arosh founded John Real Estate to bring transparent advice to Thane’s
              property market. His background in information technology informs
              how he uses market research to guide clients.
            </p>
            <blockquote className="mt-6 border-l-2 border-bronze pl-4 text-lg italic leading-relaxed text-charcoal">
              {founder.quote}
            </blockquote>
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-stone/65 py-14 sm:py-20">
        <div className="editorial-container">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How we work</h2>
          <ul className="mt-7 grid md:grid-cols-3 md:gap-8 lg:gap-12">
            {advisoryPrinciples.map(({ icon: Icon, title, detail }) => (
              <li key={title} className="border-t border-bronze/40 py-5 md:pb-0">
                <Icon aria-hidden="true" className="mb-3 h-5 w-5 text-bronze-dark" />
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-charcoal/80">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="scroll-mt-28 py-14 sm:py-20 lg:py-24">
        <div className="editorial-container">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Meet the team</h2>
            <Link
              href="/our-team/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-bronze underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
            >
              View the full team
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark-surface py-14 text-ivory sm:py-20">
        <div className="editorial-container">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Credentials and contact</h2>
          <div className="mt-7 grid gap-5 border-y border-white/20 py-6 md:grid-cols-2 md:gap-10">
            <div className="flex items-start gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-[#D5BA91]" />
              <div>
                <h3 className="font-semibold">MahaRERA registration</h3>
                <p className="mt-1 text-sm leading-relaxed text-ivory/85">
                  Reg. No. {siteConfig.mahareraNumber}
                  <br />
                  Registered and certified since {siteConfig.mahareraRegisteredSince}
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold">Realtor association memberships</h3>
              <ul className="mt-1 space-y-1 text-sm leading-relaxed text-ivory/85">
                {siteConfig.associations.filter(({ code }) => code !== "MahaRERA").map(({ code, name }) => (
                  <li key={code}>{name === code ? code : `${name} (${code})`}</li>
                ))}
              </ul>
            </div>
          </div>
          <Link
            href="/contact-john-real-estate-thane/"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-ivory px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-[#DFC99B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
          >
            Speak with an advisor
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
