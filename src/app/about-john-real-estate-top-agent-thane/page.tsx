import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { aboutData } from "@/data/about";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";
import { SectionHeader } from "@/components/SectionHeader";
import { TeamCard } from "@/components/TeamCard";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About John Real Estate",
  description:
    "Established in 2014 in Thane, John Real Estate is a MahaRERA-registered real estate consultancy built on trust, transparency, and lifelong relationships.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      {/* Editorial Hero */}
      <section className="pt-32 sm:pt-40 pb-16 lg:pb-24 border-b border-hairline">
        <div className="editorial-container">
          <div className="max-w-3xl space-y-6">
            <p className="eyebrow">{aboutData.heroEyebrow}</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight text-charcoal">
              {aboutData.heroHeading}
            </h1>
            <p className="text-lg sm:text-xl leading-relaxed text-muted">
              {aboutData.heroSubheading}
            </p>
          </div>
        </div>
      </section>

      {/* 1. Company Introduction + Architectural Photography */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5 text-base leading-relaxed text-charcoal/85">
            <p className="eyebrow">OUR CONSULTANCY</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
              Trusted Real Estate Advisors in Thane, Mumbai & Beyond.
            </h2>
            {aboutData.companyIntro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-stone">
              <Image
                src="/images/editorial/hero-skyline-crop.png"
                alt="Thane residential skyline viewed from a private marble balcony"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company History Since 2014 */}
      <section className="py-16 lg:py-24 bg-stone border-y border-hairline">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="OUR JOURNEY"
            heading="Over a Decade of Advisory Since 2014."
            description="Built steadily on ethical conduct, regulatory compliance, and lasting client relationships across Thane and the Mumbai Metropolitan Region."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {aboutData.historyMilestones.map((m) => (
              <Reveal key={m.year}>
                <div className="bg-ivory border border-hairline p-7 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-serif text-3xl font-medium text-bronze-dark">
                      {m.year}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-medium text-charcoal">
                      {m.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {m.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Founder Introduction — Arosh John */}
      <section id="founder" className="py-16 lg:py-28 scroll-mt-24">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-stone">
              <Image
                src={aboutData.founder.image}
                alt={`${aboutData.founder.name} — ${aboutData.founder.role}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
            <blockquote className="mt-6 border-l-2 border-bronze pl-5 font-serif text-xl italic text-charcoal">
              {aboutData.founder.quote}
              <footer className="mt-2 font-sans text-xs not-italic uppercase tracking-[0.16em] text-muted">
                — {aboutData.founder.name}
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="eyebrow">FOUNDER & LEADERSHIP</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-charcoal">
              {aboutData.founder.name} — Founder
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-charcoal/85 pt-2">
              {aboutData.founder.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Philosophy & 5. Our Vision */}
      <section className="py-16 lg:py-24 bg-dark-surface text-ivory">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-6">
            <p className="eyebrow">COLLECTIVE EXPERTISE</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ivory">
              {aboutData.philosophy.heading}
            </h2>
            <p className="text-base leading-relaxed text-ivory/80">
              {aboutData.philosophy.intro}
            </p>
            <ul className="space-y-3.5 pt-2">
              {aboutData.philosophy.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-3 text-sm sm:text-base text-ivory/85 leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 text-bronze shrink-0 mt-1" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white/[0.03] border border-white/15 p-8 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="eyebrow">OUR VISION</p>
              <h3 className="font-serif text-3xl font-medium text-ivory">
                Setting the Standard for Advisory Real Estate.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-ivory/80">
                {aboutData.vision}
              </p>
            </div>

            <div className="pt-6 border-t border-white/15">
              <p className="font-serif text-xl italic text-bronze">
                {aboutData.promiseMotto}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Values */}
      <section className="py-16 lg:py-24 border-b border-hairline">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="OUR CORE PRINCIPLES"
            heading="Five Values That Guide Every Recommendation."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {aboutData.values.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white border border-hairline p-6 space-y-3"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-medium text-charcoal">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Team */}
      <section id="team" className="py-16 lg:py-24 bg-stone/50 border-b border-hairline scroll-mt-24">
        <div className="editorial-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="MEET OUR TEAM"
              heading="Dedicated Consultants & Associates."
              description="Trained to simplify processes, protect your interests, and support every stage from first evaluation through registration."
            />
            <Link
              href="/our-team/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:text-bronze-dark underline decoration-bronze underline-offset-4 shrink-0"
            >
              View Full Team Directory
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {teamMembers.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Our Credentials & 9. Our Promise */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="eyebrow">CREDENTIALS & AFFILIATIONS</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
              Registered, Certified & Accountable.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siteConfig.associations.map((assoc) => (
                <div
                  key={assoc.code}
                  className="bg-white border border-hairline p-5 flex items-start gap-3.5"
                >
                  {assoc.image ? (
                    <div className="relative h-10 w-10 shrink-0">
                      <Image
                        src={assoc.image}
                        alt={assoc.name}
                        fill
                        sizes="40px"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <ShieldCheck className="h-5 w-5 text-bronze shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h3 className="font-serif text-xl font-medium text-charcoal">
                      {assoc.code}
                    </h3>
                    <p className="text-xs font-medium text-charcoal/80">
                      {assoc.name}
                    </p>
                    <p className="mt-1 text-xs text-muted">{assoc.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-hairline p-8 sm:p-10 space-y-6">
            <p className="eyebrow">OUR PROMISE</p>
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              Clarity From Consultation to Handover.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              {aboutData.promiseSummary}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                "MahaRERA Registered Projects",
                "Professional Service",
                "Verified Properties",
                "After Sales Support",
              ].map((item) => (
                <div
                  key={item}
                  className="border-l-2 border-bronze pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="pt-4">
              <Link
                href="/contact-john-real-estate-thane/"
                className="inline-flex items-center justify-center bg-charcoal text-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-bronze transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
