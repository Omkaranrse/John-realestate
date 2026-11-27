import type { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";
import { FFMap, FFMapLocation } from "@/components/FFMap";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Speak with John Real Estate’s advisory team in Thane West and Upper Thane. Working hours 10 AM – 7 PM, all 7 days.",
};

const OFFICE_MAP_LOCATIONS: FFMapLocation[] = [
  {
    id: "ghodbunder-office",
    label: "Ghodbunder Road Office",
    address: siteConfig.offices[0].fullAddress,
    query:
      "Shop No.19 Boulevard Premium Shopping Lodha Splendora Bhayandarpada Ghodbunder Road Thane West 400615",
    mapsUrl: siteConfig.offices[0].mapsUrl,
    zoom: 15,
  },
  {
    id: "mankoli-office",
    label: "Upper Thane / Mankoli Office",
    address: siteConfig.offices[1].fullAddress,
    query: "RK Royal City Mankoli Near Lodha Upper Thane 421302",
    mapsUrl: siteConfig.offices[1].mapsUrl,
    zoom: 14,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 lg:pb-28 bg-ivory">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Advisory Info & Offices */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="eyebrow">GET IN TOUCH</p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] tracking-tight text-charcoal">
                Start a Conversation With Our Advisors.
              </h1>
              <p className="text-base leading-relaxed text-muted">
                Have a question or need guidance on buying, selling, NRI
                transactions, or property management? Connect directly with our
                Thane advisory offices or submit your brief.
              </p>
            </div>

            {/* Direct Phone & Email + WhatsApp */}
            <div className="pt-8 border-t border-hairline space-y-5">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted mb-2">
                  Contact Numbers
                </span>
                <div className="flex flex-wrap gap-5">
                  {siteConfig.phones.map((p) => (
                    <a
                      key={p.label}
                      href={p.tel}
                      className="inline-flex items-center gap-2 text-base font-medium text-charcoal hover:text-bronze-dark transition-colors"
                    >
                      <Phone className="h-4 w-4 text-bronze" />
                      {p.label}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted mb-1.5">
                  Email Advisory
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-base font-medium text-charcoal hover:text-bronze-dark transition-colors"
                >
                  <Mail className="h-4 w-4 text-bronze" />
                  {siteConfig.email}
                </a>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-charcoal text-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Consultation
                </a>
                <a
                  href={siteConfig.phones[0].tel}
                  className="inline-flex items-center gap-2 border border-charcoal text-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call {siteConfig.phones[0].label}
                </a>
              </div>
            </div>

            {/* Both Office Locations with Google Maps Links */}
            <div className="pt-8 border-t border-hairline space-y-6">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Our Offices
              </span>
              {siteConfig.offices.map((office) => (
                <div
                  key={office.name}
                  className="bg-white border border-hairline p-5 space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-bronze shrink-0 mt-1" />
                    <div>
                      <h2 className="font-serif text-xl font-medium text-charcoal">
                        {office.name}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {office.fullAddress}
                      </p>
                    </div>
                  </div>
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pl-6 text-xs font-semibold uppercase tracking-[0.14em] text-bronze-dark hover:text-charcoal transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>

            {/* Working Hours & MahaRERA */}
            <div className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Working Hours
                  </span>
                  <span className="text-charcoal font-medium">
                    {siteConfig.workingHours}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    MahaRERA Registration
                  </span>
                  <span className="text-charcoal font-medium">
                    {siteConfig.mahareraNumber}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Split Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-hairline p-7 sm:p-10 lg:p-12 space-y-8">
              <div className="space-y-2 pb-6 border-b border-hairline">
                <p className="eyebrow">SCHEDULE A CONSULTATION</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                  Tell Us About Your Requirement
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  Whether you are evaluating residential projects in Thane,
                  planning a resale, or seeking NRI property management, share
                  a few details below.
                </p>
              </div>

              <InquiryForm
                mode="contact"
                submitLabel="Submit Inquiry"
              />
            </div>
          </div>
        </div>

        {/* Interactive Office Locations Map (FF Map) */}
        <section className="mt-16 pt-14 border-t border-hairline space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="eyebrow">OFFICE LOCATIONS</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
              Visit Our Thane Advisory Offices.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Switch between our Ghodbunder Road primary office and Upper Thane
              / Mankoli branch office, open {siteConfig.workingHours}.
            </p>
          </div>

          <FFMap
            locations={OFFICE_MAP_LOCATIONS}
            defaultVariant="dark"
            radius={12}
          />
        </section>
      </div>
    </div>
  );
}
