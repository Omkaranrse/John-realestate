import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { dedicatedAgents, getTeamMemberBySlug } from "@/data/team";
import { properties } from "@/data/properties";
import { siteConfig } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";
import { PropertyCard } from "@/components/PropertyCard";

interface AgentPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return dedicatedAgents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: AgentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const agent = getTeamMemberBySlug(slug);
  if (!agent) return { title: "Advisor Not Found" };
  return {
    title: `${agent.name} — ${agent.designation}`,
    description: `${agent.name}, ${agent.designation} at John Real Estate. Service areas: ${agent.serviceAreas || "Thane"}.`,
  };
}

export default async function AgentProfilePage({ params }: AgentPageProps) {
  const { slug } = await params;
  const agent = getTeamMemberBySlug(slug);
  if (!agent || !agent.hasDedicatedProfile) {
    notFound();
  }

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-ivory">
      <div className="editorial-container">
        <div className="pb-6 border-b border-hairline flex items-center justify-between text-xs text-muted">
          <Link
            href="/our-team/"
            className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-charcoal hover:text-bronze-dark transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Our Team
          </Link>
          <span>MahaRERA Consultant Firm: {siteConfig.mahareraNumber}</span>
        </div>

        {/* Profile Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <div className="bg-white border border-hairline">
              <div className="relative aspect-[4/5] w-full bg-stone overflow-hidden">
                <Image
                  src={agent.image}
                  alt={`${agent.name} — ${agent.designation}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-contain object-bottom pt-6 px-4"
                />
              </div>
              <div className="p-6 border-t border-hairline space-y-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                  {agent.designation}
                </p>
                <h1 className="font-serif text-3xl font-medium text-charcoal">
                  {agent.name}
                </h1>
                <p className="text-xs text-muted">John Real Estate</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white border border-hairline p-7 sm:p-10 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-hairline">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted mb-1.5">
                    Service Area
                  </span>
                  <div className="inline-flex items-center gap-2 text-base font-medium text-charcoal">
                    <MapPin className="h-4 w-4 text-bronze" />
                    <span>{agent.serviceAreas}</span>
                  </div>
                </div>

                {agent.phone && (
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted mb-1.5">
                      Direct Phone Contact
                    </span>
                    <a
                      href={`tel:+91${agent.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 text-base font-medium text-charcoal hover:text-bronze-dark transition-colors"
                    >
                      <Phone className="h-4 w-4 text-bronze" />
                      <span>{agent.phone}</span>
                    </a>
                  </div>
                )}
              </div>

              {agent.specialties && (
                <div className="space-y-3">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Advisory Specialties
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {agent.specialties.map((spec) => (
                      <div
                        key={spec}
                        className="flex items-center gap-2.5 bg-stone/60 border border-hairline px-4 py-3 text-sm text-charcoal"
                      >
                        <CheckCircle2 className="h-4 w-4 text-bronze shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-4">
                {agent.phone && (
                  <a
                    href={`tel:+91${agent.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 bg-charcoal text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Call {agent.phone}
                  </a>
                )}
                <Link
                  href="/contact-john-real-estate-thane/"
                  className="inline-flex items-center justify-center border border-charcoal text-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  Schedule a Consultation
                </Link>
              </div>
            </div>

            {/* Direct Inquiry Form */}
            <div className="bg-white border border-hairline p-7 sm:p-10 space-y-6">
              <div>
                <p className="eyebrow mb-2">DIRECT INQUIRY</p>
                <h2 className="font-serif text-3xl font-medium text-charcoal">
                  Connect With {agent.name}
                </h2>
              </div>
              <InquiryForm
                mode="property"
                subjectName={`Consultation with ${agent.name}`}
                submitLabel={`Request Callback from ${agent.name.split(" ")[0]}`}
              />
            </div>
          </div>
        </div>

        {/* Curated Developments Represented */}
        <section className="mt-20 pt-16 border-t border-hairline">
          <div className="mb-10">
            <p className="eyebrow mb-2">REPRESENTED PORTFOLIO</p>
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              Featured Developments
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.map((p) => (
              <PropertyCard key={p.slug} property={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
