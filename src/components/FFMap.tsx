"use client";

import { useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";

export type FFMapVariant = "dark" | "duplex" | "grayscale";

export interface FFMapLocation {
  id: string;
  label: string;
  address: string;
  query: string;
  mapsUrl: string;
  zoom?: number;
}

interface FFMapProps {
  locations: FFMapLocation[];
  defaultVariant?: FFMapVariant;
  radius?: number;
  zoom?: number;
  showStyleSwitcher?: boolean;
  className?: string;
}

const VARIANT_FILTERS: Record<
  FFMapVariant,
  { label: string; filter: string; overlayBg?: string; blend?: "overlay" | "multiply" }
> = {
  dark: {
    label: "Dark Mode",
    filter: "grayscale(1) invert(1) contrast(0.95)",
  },
  duplex: {
    label: "Bronze Duplex",
    filter: "grayscale(1) invert(1) sepia(0.55) contrast(0.95)",
  },
  grayscale: {
    label: "Grayscale",
    filter: "grayscale(1) contrast(1.02)",
  },
};

export function FFMap({
  locations,
  defaultVariant = "dark",
  radius = 12,
  zoom = 14,
  showStyleSwitcher = true,
  className = "",
}: FFMapProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [variant, setVariant] = useState<FFMapVariant>(defaultVariant);

  const active = locations[selectedIdx] ?? locations[0];
  if (!active) return null;

  const activeZoom = active.zoom ?? zoom;
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    active.query
  )}&z=${activeZoom}&output=embed`;
  const styleCfg = VARIANT_FILTERS[variant];

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Office / Location Selector + Style Controls */}
      {(locations.length > 1 || showStyleSwitcher) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {locations.length > 1 ? (
            <div className="flex flex-wrap gap-2">
              {locations.map((loc, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors border ${
                      isSelected
                        ? "bg-charcoal text-ivory border-charcoal"
                        : "bg-white text-charcoal border-hairline hover:border-bronze"
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 text-bronze shrink-0" />
                    <span>{loc.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
              <MapPin className="h-3.5 w-3.5 text-bronze shrink-0" />
              <span>{active.label}</span>
            </div>
          )}

          {showStyleSwitcher && (
            <div
              role="group"
              aria-label="Map style"
              className="inline-flex border border-hairline bg-white p-0.5"
            >
              {(Object.keys(VARIANT_FILTERS) as FFMapVariant[]).map((key) => {
                const isCurrent = variant === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setVariant(key)}
                    className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      isCurrent
                        ? "bg-charcoal text-ivory"
                        : "text-muted hover:text-charcoal"
                    }`}
                  >
                    {VARIANT_FILTERS[key].label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* FF Map Framed Container (14:9 aspect matching Framer 560x360) */}
      <div
        className="relative w-full overflow-hidden border border-hairline bg-[#1D1F1C]"
        style={{
          borderRadius: `${radius}px`,
          aspectRatio: "14 / 9",
        }}
      >
        <iframe
          key={`${active.id}-${activeZoom}`}
          title={`Map of ${active.label}`}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 transition-[filter] duration-300"
          style={{
            filter: styleCfg.filter,
            WebkitFilter: styleCfg.filter,
          }}
        />

        {/* Subtle Architectural Film Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: "inset 0 0 0 1px rgba(168, 139, 99, 0.22)",
            borderRadius: `${radius}px`,
          }}
        />
      </div>

      {/* Caption & External Google Maps Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted">
        <p className="leading-relaxed">{active.address}</p>
        <a
          href={active.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-bronze-dark hover:text-charcoal transition-colors shrink-0"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
