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
  const href = `/property/${property.slug}/`;
  const stats = getVerifiedStats(property);
  const imageSizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";

  return (
    <article
      aria-label={property.title}
      className="group relative isolate flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-white/40 bg-dark-surface text-ivory shadow-[0_14px_34px_rgba(20,21,19,0.2)] transition-[border-color,box-shadow] duration-300 hover:border-[#C4A577] hover:shadow-[0_18px_40px_rgba(20,21,19,0.28)] focus-within:border-[#C4A577]"
    >
      <Link
        href={href}
        className="relative block h-[240px] w-full shrink-0 overflow-hidden bg-dark-surface focus-visible:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#DFC7A2] sm:h-[255px]"
      >
        <Image
          src={property.featuredImage}
          alt={property.title}
          fill
          sizes={imageSizes}
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent"
        />
        <div className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-full border border-white/25 bg-black/65 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
          {property.category}
        </div>
        <div className="absolute bottom-9 right-4 max-w-[calc(100%-2rem)] rounded-[14px] border border-[#DFC7A2]/60 bg-[#352b21]/85 px-4 py-2 text-sm font-semibold tracking-wide text-[#F8E7CC] shadow-lg backdrop-blur-md sm:text-base">
          {property.startingPriceDisplay}
        </div>
      </Link>

      <div className="relative isolate -mt-5 flex flex-1 flex-col overflow-hidden rounded-t-[20px]">
        <Image
          src={property.featuredImage}
          alt=""
          fill
          sizes={imageSizes}
          className="pointer-events-none -z-20 scale-110 object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 border-t border-white/30 bg-gradient-to-br from-[#292b27]/80 via-[#222420]/[0.88] to-[#191b18]/[0.96] backdrop-blur-xl"
        />

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-2 flex items-center gap-1.5 text-xs text-[#DFC7A2]">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            <span>{property.location}</span>
          </div>

          <h3 className="font-serif text-[26px] font-medium leading-[1.15] tracking-tight text-white sm:text-[28px]">
            <Link
              href={href}
              className="transition-colors hover:text-[#DFC7A2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC7A2]"
            >
              {property.title}
            </Link>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ivory/85">
            {property.shortDescription}
          </p>

          <div className="mb-6 mt-5 grid grid-cols-3 gap-2.5">
            {stats.map((item) => (
              <div
                key={item.label}
                title={item.tooltip}
                className="rounded-[14px] border border-white/15 bg-gradient-to-br from-white/[0.12] to-white/[0.04] px-1 py-3 text-center transition-colors duration-300 group-hover:border-[#C4A577]/45 sm:px-2"
              >
                <StatIcon type={item.icon} />
                <div className="mt-1.5 text-[11px] font-medium leading-snug text-ivory">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <Link
            href={href}
            aria-label={`Explore ${property.title}`}
            className="mt-auto flex min-h-11 w-full items-center justify-center gap-2 rounded-[16px] border border-[#DFC7A2]/55 bg-gradient-to-br from-[#C4A577]/25 to-[#C4A577]/10 px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#F8E7CC] transition-colors hover:border-[#DFC7A2] hover:bg-[#C4A577]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC7A2]"
          >
            <span>Explore Project</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
