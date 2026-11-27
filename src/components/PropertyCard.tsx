"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Home,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  variant?: "editorial" | "catalog";
}

interface CardStat {
  icon: "location" | "home" | "size" | "rera";
  label: string;
  tooltip?: string;
}

function getVerifiedStats(property: Property): CardStat[] {
  const stats: CardStat[] = [
    {
      icon: "location",
      label: property.city,
      tooltip: property.location,
    },
  ];

  if (property.slug === "lodha-villa-royale-thane") {
    stats.push({
      icon: "size",
      label: "200 Sq. Yds",
      tooltip: property.sizeOrLandSummary,
    });
  } else if (property.slug === "amoda-reserve-south-park-lonavala") {
    stats.push({
      icon: "size",
      label: "2,324 Sq. Ft.",
      tooltip: property.sizeOrLandSummary,
    });
  } else {
    stats.push({
      icon: "home",
      label: "3 Bed & Study",
      tooltip: property.configurationSummary,
    });
  }

  stats.push({
    icon: "rera",
    label: "MahaRERA",
    tooltip: `MahaRERA No. ${property.reraNumber}`,
  });

  return stats;
}

function StatIcon({ type }: { type: CardStat["icon"] }) {
  const cls = "h-4 w-4 text-[#C4A577] mx-auto";
  switch (type) {
    case "location":
      return <MapPin className={cls} />;
    case "size":
      return <Maximize2 className={cls} />;
    case "home":
      return <Home className={cls} />;
    case "rera":
      return <ShieldCheck className={cls} />;
  }
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const stats = getVerifiedStats(property);

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] bg-[#20221F] text-ivory transition-[border-color,box-shadow] duration-300 ease-out"
      style={{
        border: isHovered
          ? "1.5px solid #C4A577"
          : "1.5px solid rgba(255, 255, 255, 0.14)",
        boxShadow: isHovered
          ? "0 0 0 1px rgba(196, 165, 119, 0.7), 0 0 32px rgba(168, 139, 99, 0.32), 0 18px 40px rgba(20, 21, 19, 0.32)"
          : "0 14px 34px rgba(20, 21, 19, 0.2)",
      }}
      aria-label={property.title}
    >
      {/* Subtle Top-Right Glow Orb (ported from EstateGlowCard without 3D motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[90px] -right-[90px] h-[220px] w-[220px] rounded-full blur-[24px] transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 139, 99, 0.42), transparent 70%)",
          opacity: isHovered ? 0.9 : 0.42,
        }}
      />

      {/* Upper Media Frame (steady 2D framing) */}
      <Link
        href={`/property/${property.slug}/`}
        className="relative block h-[240px] sm:h-[255px] w-full overflow-hidden bg-[#181917]"
      >
        <Image
          src={property.featuredImage}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(20, 22, 19, 0.78) 0%, rgba(20, 22, 19, 0.12) 55%, rgba(20, 22, 19, 0) 100%)",
          }}
        />

        {/* Top-Left Glass Category Pill */}
        <div
          className="absolute top-4 left-4 max-w-[calc(100%-32px)] truncate rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
          style={{
            background: "rgba(28, 30, 27, 0.58)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          {property.category}
        </div>

        {/* Bottom-Right Accent Price Pill */}
        <div
          className="absolute bottom-4 right-4 max-w-[calc(100%-32px)] truncate rounded-[14px] px-4 py-2 text-sm sm:text-base font-semibold tracking-wide text-white"
          style={{
            background: "linear-gradient(135deg, #B8986C, #8E714B)",
            boxShadow: "0 10px 26px rgba(142, 113, 75, 0.38)",
          }}
        >
          {property.startingPriceDisplay}
        </div>
      </Link>

      {/* Lower Details Container */}
      <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-1.5 text-xs text-[#C4A577] mb-2">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{property.location}</span>
        </div>

        <h3 className="font-serif text-[26px] sm:text-[28px] font-medium leading-[1.15] tracking-tight text-white">
          <Link
            href={`/property/${property.slug}/`}
            className="hover:text-[#DFC7A2] transition-colors"
          >
            {property.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-ivory/75 line-clamp-3">
          {property.shortDescription}
        </p>

        {/* 3 Glass Stat Tiles (Verified Project Specs Only) */}
        <div className="mt-5 mb-6 grid grid-cols-3 gap-2.5">
          {stats.map((item) => (
            <div
              key={item.label}
              title={item.tooltip}
              className="rounded-[14px] px-2 py-3 text-center transition-colors duration-300"
              style={{
                background: "rgba(255, 255, 255, 0.045)",
                border: isHovered
                  ? "1px solid rgba(196, 165, 119, 0.38)"
                  : "1px solid rgba(255, 255, 255, 0.09)",
              }}
            >
              <StatIcon type={item.icon} />
              <div className="mt-1.5 truncate text-[11px] font-medium text-ivory/85">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Accent Action CTA */}
        <Link
          href={`/property/${property.slug}/`}
          aria-label={`Explore ${property.title}`}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-[16px] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-[filter] duration-200 hover:brightness-110"
          style={{
            background: "linear-gradient(135deg, #B8986C, #8E714B)",
            boxShadow: "0 10px 26px rgba(142, 113, 75, 0.3)",
          }}
        >
          <span>Explore Project</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
