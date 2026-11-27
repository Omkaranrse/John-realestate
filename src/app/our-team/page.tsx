import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { teamMembers } from "@/data/team";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";
import { TeamCard } from "@/components/TeamCard";

export const metadata: Metadata = {
  title: "Our Team & Real Estate Advisors",
  description:
    "Meet Arosh John and the senior partner associates and advisors at John Real Estate in Thane.",
};

export default function OurTeamPage() {
  const founder = teamMembers.find((m) => m.tier === "founder");
  const seniors = teamMembers.filter((m) => m.tier === "senior");
  const associates = teamMembers.filter((m) => m.tier === "associate");

  return (
    <div className="pt-32 sm:pt-40 pb-24 bg-ivory">
      <div className="editorial-container space-y-20">
        {/* Page Header */}
        <div className="max-w-3xl pb-10 border-b border-hairline">
          <p className="eyebrow mb-3">THE PEOPLE BEHIND THE ADVICE</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal">
            Meet Your Real Estate Advisors.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
            Advisors who simplify processes, protect your interests, and build
            lifelong relationships across Thane, Mumbai & Beyond.
          </p>
        </div>

        {/* Founder Spotlight */}
        {founder && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-white border border-hairline p-6 sm:p-10">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="eyebrow">FOUNDER & PRINCIPAL ADVISOR</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                {founder.name}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {founder.designation} · Established {siteConfig.established}
              </p>
              <p className="text-base leading-relaxed text-charcoal/85">
                {founder.bio}
              </p>
              {founder.specialties && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {founder.specialties.map((sp) => (
                    <span
                      key={sp}
                      className="bg-stone px-3 py-1.5 text-xs font-medium text-charcoal"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              )}
              <div className="pt-3 flex flex-wrap gap-4">
                <Link
                  href="/about-john-real-estate-top-agent-thane/#founder"
                  className="inline-flex items-center gap-2 bg-charcoal text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
                >
                  Read Founder Profile
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {founder.phone && (
                  <a
                    href={`tel:+91${founder.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 border border-hairline px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:border-charcoal transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-bronze" />
                    Call {founder.phone}
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Senior Partner Associates */}
        <section className="space-y-10">
          <SectionHeader
            eyebrow="SENIOR ADVISORY PARTNERS"
            heading="Senior Partner Associates."
            description="Dedicated specialists guiding residential transactions, property management, and registration formalities across Thane."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {seniors.map((agent) => (
              <div key={agent.slug} className="space-y-3">
                <TeamCard member={agent} />
                <div className="px-1 space-y-1 text-xs text-muted">
                  {agent.serviceAreas && (
                    <p>
                      <strong className="text-charcoal font-semibold">
                        Service Area:
                      </strong>{" "}
                      {agent.serviceAreas}
                    </p>
                  )}
                  {agent.specialties && (
                    <p className="leading-relaxed">
                      <strong className="text-charcoal font-semibold">
                        Specialties:
                      </strong>{" "}
                      {agent.specialties.join(", ")}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sales Associates & Office Administration */}
        <section className="space-y-10 pt-8 border-t border-hairline">
          <SectionHeader
            eyebrow="CLIENT & OPERATIONS SUPPORT"
            heading="Associates & Office Administration."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 max-w-5xl">
            {associates.map((member) => (
              <div key={member.slug} className="space-y-3">
                <TeamCard member={member} />
                {member.serviceAreas && (
                  <p className="px-1 text-xs text-muted">
                    <strong className="text-charcoal font-semibold">
                      Service Area:
                    </strong>{" "}
                    {member.serviceAreas}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
