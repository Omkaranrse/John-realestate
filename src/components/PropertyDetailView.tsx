"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  Check,
  Phone,
  ArrowLeft,
  Building2,
  Compass,
} from "lucide-react";
import { Property } from "@/data/properties";
import { siteConfig } from "@/data/site";
import { InquiryForm } from "./InquiryForm";
import { PropertyCard } from "./PropertyCard";
import { FFMap } from "./FFMap";
import { LiquidGlassFAQ } from "./LiquidGlassFAQ";

interface PropertyDetailViewProps {
  property: Property;
  relatedProperties: Property[];
}

export function PropertyDetailView({
  property,
  relatedProperties,
}: PropertyDetailViewProps) {
  const [activeImage, setActiveImage] = useState(0);

  const currentImg =
    property.galleryImages[activeImage] || property.galleryImages[0];

  return (
    <div className="pt-24 sm:pt-28 pb-20 lg:pb-28 bg-ivory">
      <div className="editorial-container">
        {/* Breadcrumb */}
        <div className="py-5 border-b border-hairline flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-charcoal transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/properties/"
              className="hover:text-charcoal transition-colors"
            >
              Properties
            </Link>
            <span>/</span>
            <span className="text-charcoal font-medium">{property.title}</span>
          </div>

          <Link
            href="/properties/"
            className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-charcoal hover:text-bronze-dark transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Properties
          </Link>
        </div>

        {/* 1. Large Image Gallery + Header */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {property.labels.map((label) => (
                <span
                  key={label}
                  className="bg-stone border border-hairline px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal"
                >
                  {label}
                </span>
              ))}
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.1] tracking-tight text-charcoal">
              {property.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-bronze" />
                {property.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-bronze" />
                {property.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-bronze" />
                MahaRERA: {property.reraNumber}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 pt-5 lg:pt-0 border-hairline">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Starting Price
            </span>
            <p className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              {property.startingPriceDisplay}
            </p>
            <p className="mt-1 text-xs text-muted">
              {property.configurationSummary}
            </p>
          </div>
        </div>

        {/* Gallery Frame */}
        <div className="mt-8 space-y-4">
          <div className="relative aspect-[16/9] max-h-[600px] w-full overflow-hidden bg-stone border border-hairline">
            <Image
              src={currentImg.src}
              alt={currentImg.alt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1360px"
              className="object-cover"
            />
            {currentImg.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent px-6 py-4">
                <p className="text-xs sm:text-sm text-ivory/90">
                  {currentImg.caption}
                </p>
              </div>
            )}
          </div>

          {property.galleryImages.length > 1 && (
            <div className="flex flex-wrap gap-3">
              {property.galleryImages.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`relative h-20 w-32 overflow-hidden border transition-all ${
                    activeImage === idx
                      ? "border-bronze ring-1 ring-bronze"
                      : "border-hairline opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Content + Sticky Desktop Inquiry Sidebar */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Body */}
          <div className="lg:col-span-8 space-y-12">
            {/* Project Overview & Description */}
            <section className="space-y-5">
              <p className="eyebrow">PROJECT OVERVIEW</p>
              <h2 className="font-serif text-3xl font-medium text-charcoal">
                {property.shortTitle} — {property.microMarket}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-charcoal/85">
                {property.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {/* Key Project Details Grid */}
            <section className="pt-10 border-t border-hairline space-y-6">
              <p className="eyebrow">SPECIFICATIONS & SUMMARY</p>
              <h2 className="font-serif text-3xl font-medium text-charcoal">
                Key Project Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-hairline bg-white">
                {property.detailsTable.map((row) => (
                  <div
                    key={row.label}
                    className="p-5 border-r border-b border-hairline"
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {row.label}
                    </span>
                    <span className="mt-1.5 block text-sm font-medium text-charcoal">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Home Configurations (when verified) */}
            {property.configurations && property.configurations.length > 0 && (
              <section className="pt-10 border-t border-hairline space-y-6">
                <p className="eyebrow">RESIDENCES</p>
                <h2 className="font-serif text-3xl font-medium text-charcoal">
                  Configurations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.configurations.map((cfg) => (
                    <div
                      key={cfg.name}
                      className="bg-stone/70 border border-hairline p-6"
                    >
                      <h3 className="font-serif text-2xl font-medium text-charcoal">
                        {cfg.name}
                      </h3>
                      <p className="mt-2 text-sm font-semibold text-bronze-dark">
                        {cfg.price}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Why Consider / Highlights */}
            {property.whyConsider && property.whyConsider.length > 0 && (
              <section className="pt-10 border-t border-hairline space-y-4">
                <p className="eyebrow">ADVISORY PERSPECTIVE</p>
                <h2 className="font-serif text-3xl font-medium text-charcoal">
                  Why Consider {property.shortTitle}?
                </h2>
                <div className="space-y-3 text-base leading-relaxed text-charcoal/85">
                  {property.whyConsider.map((item, idx) => (
                    <p key={idx}>{item}</p>
                  ))}
                </div>
              </section>
            )}

            {property.highlights.map((block) => (
              <section
                key={block.title}
                className="pt-10 border-t border-hairline space-y-5"
              >
                <h2 className="font-serif text-3xl font-medium text-charcoal">
                  {block.title}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal/85"
                    >
                      <Check className="h-4 w-4 text-bronze shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <section className="pt-10 border-t border-hairline space-y-5">
                <p className="eyebrow">LIFESTYLE & COMMUNITY</p>
                <h2 className="font-serif text-3xl font-medium text-charcoal">
                  Amenities & Facilities
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="bg-white border border-hairline px-4 py-3 text-sm text-charcoal flex items-center gap-2.5"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-bronze shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Location & Connectivity */}
            {property.connectivityNotes &&
              property.connectivityNotes.length > 0 && (
                <section className="pt-10 border-t border-hairline space-y-4">
                  <p className="eyebrow">LOCATION & CONNECTIVITY</p>
                  <h2 className="font-serif text-3xl font-medium text-charcoal">
                    Neighbourhood & Access
                  </h2>
                  <div className="bg-stone/60 border border-hairline p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
                      <Compass className="h-4 w-4" />
                      <span>{property.microMarket}</span>
                    </div>
                    {property.connectivityNotes.map((note, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-base leading-relaxed text-charcoal/85"
                      >
                        {note}
                      </p>
                    ))}
                  </div>
                  <FFMap
                    locations={[
                      {
                        id: property.slug,
                        label: `${property.shortTitle} · ${property.location}`,
                        address: property.microMarket,
                        query: `${property.title} ${property.location}`,
                        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${property.title} ${property.location}`
                        )}`,
                        zoom: 14,
                      },
                    ]}
                    defaultVariant="dark"
                    radius={12}
                    showStyleSwitcher={true}
                  />
                </section>
              )}

            {/* MahaRERA Registration Block */}
            <section className="pt-10 border-t border-hairline space-y-4">
              <p className="eyebrow">REGULATORY COMPLIANCE</p>
              <h2 className="font-serif text-3xl font-medium text-charcoal">
                MahaRERA Registration Information
              </h2>
              <div className="bg-white border border-hairline p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5">
                <div className="relative h-14 w-14 shrink-0">
                  <Image
                    src="/images/trust/maharera.png"
                    alt="MahaRERA Registered"
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
                    Project MahaRERA No: {property.reraNumber}
                  </p>
                  <p className="text-sm leading-relaxed text-charcoal/85">
                    {property.reraNote}
                  </p>
                  <p className="text-xs text-muted">
                    Advisory Partner: John Real Estate · MahaRERA Consultant Reg.
                    No. {siteConfig.mahareraNumber}
                  </p>
                </div>
              </div>
              {property.disclaimer && (
                <p className="text-xs leading-relaxed text-muted pt-2">
                  {property.disclaimer}
                </p>
              )}
            </section>

            {/* FAQs when available (Liquid Glass FAQ Pro) */}
            {property.faqs && property.faqs.length > 0 && (
              <section className="pt-10 border-t border-hairline space-y-6">
                <p className="eyebrow">CLARITY & GUIDANCE</p>
                <h2 className="font-serif text-3xl font-medium text-charcoal">
                  Frequently Asked Questions
                </h2>
                <LiquidGlassFAQ items={property.faqs} defaultOpenIndex={0} />
              </section>
            )}
          </div>

          {/* Right Sticky Inquiry Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-white border border-hairline p-6 sm:p-8 space-y-6">
              <div className="pb-5 border-b border-hairline">
                <p className="eyebrow mb-2">ADVISORY DESK</p>
                <h3 className="font-serif text-2xl font-medium text-charcoal">
                  Inquire About {property.shortTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Connect with our advisory team for verified project details,
                  site visit coordination, and price sheet walkthroughs.
                </p>
              </div>

              <InquiryForm
                mode="property"
                subjectName={property.title}
                submitLabel="Request Project Details"
              />

              <div className="pt-4 border-t border-hairline space-y-2 text-xs text-muted">
                <p className="font-semibold uppercase tracking-[0.14em] text-charcoal">
                  Direct Advisory Line
                </p>
                <div className="flex flex-wrap gap-4">
                  {siteConfig.phones.map((p) => (
                    <a
                      key={p.label}
                      href={p.tel}
                      className="inline-flex items-center gap-1.5 text-charcoal hover:text-bronze-dark font-medium"
                    >
                      <Phone className="h-3.5 w-3.5 text-bronze" />
                      {p.label}
                    </a>
                  ))}
                </div>
                <p>{siteConfig.workingHours}</p>
              </div>
            </div>
          </aside>
        </div>

        {/* 12. Related Properties */}
        {relatedProperties.length > 0 && (
          <section className="mt-20 pt-16 border-t border-hairline">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow mb-2">CURATED PORTFOLIO</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                  Other Selected Developments
                </h2>
              </div>
              <Link
                href="/properties/"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:text-bronze-dark underline decoration-bronze underline-offset-4"
              >
                Explore All Properties
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProperties.map((rel) => (
                <PropertyCard key={rel.slug} property={rel} variant="catalog" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
