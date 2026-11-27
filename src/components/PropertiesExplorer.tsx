"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X, Building2 } from "lucide-react";
import Link from "next/link";
import { Property } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";

interface PropertiesExplorerProps {
  initialProperties: Property[];
  presetCategory?: string;
  presetLocation?: string;
  presetType?: string;
  heading?: string;
  subheading?: string;
}

const LOCATION_OPTIONS = ["All Locations", "Thane", "Lonavala"];
const TYPE_OPTIONS = [
  "All Types",
  "New Projects",
  "Residential",
  "Villas",
  "Plots",
  "Commercial",
];
const CATEGORY_OPTIONS = [
  "All Categories",
  "New Projects",
  "Luxury",
  "Residential",
  "Villas",
  "Plots",
  "Commercial",
];
const PRICE_OPTIONS = [
  { label: "All Price Ranges", value: "all" },
  { label: "Under ₹2.00 Cr", value: "under-2" },
  { label: "₹1.70 Cr – ₹3.00 Cr", value: "1.7-3" },
  { label: "₹3.00 Cr+", value: "3-plus" },
];
const SORT_OPTIONS = [
  { label: "Featured First", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Project Name (A–Z)", value: "name-asc" },
];

export function PropertiesExplorer({
  initialProperties,
  presetCategory = "All Categories",
  presetLocation = "All Locations",
  presetType = "All Types",
  heading = "Explore Properties.",
  subheading = "Discover carefully selected residential developments and property opportunities.",
}: PropertiesExplorerProps) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState(presetLocation);
  const [propertyType, setPropertyType] = useState(presetType);
  const [category, setCategory] = useState(presetCategory);
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const hasActiveFilters =
    search.trim() !== "" ||
    location !== "All Locations" ||
    propertyType !== "All Types" ||
    category !== "All Categories" ||
    priceRange !== "all" ||
    sortBy !== "featured";

  const clearFilters = () => {
    setSearch("");
    setLocation("All Locations");
    setPropertyType("All Types");
    setCategory("All Categories");
    setPriceRange("all");
    setSortBy("featured");
  };

  const filteredProperties = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = initialProperties.filter((p) => {
      if (q) {
        const hay = `${p.title} ${p.location} ${p.microMarket} ${p.category} ${p.developer} ${p.configurationSummary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (location !== "All Locations" && p.city !== location) {
        return false;
      }

      if (propertyType !== "All Types") {
        const normalizedType = propertyType.toLowerCase();
        const matchesType =
          p.propertyTypes.some(
            (t) =>
              t.toLowerCase() === normalizedType ||
              (normalizedType === "villas" && t.toLowerCase() === "villa")
          ) || p.categories.some((c) => c.toLowerCase() === normalizedType);
        if (!matchesType) return false;
      }

      if (category !== "All Categories") {
        const normalizedCat = category.toLowerCase();
        const matchesCat =
          p.categories.some((c) => c.toLowerCase() === normalizedCat) ||
          p.labels.some((l) => l.toLowerCase() === normalizedCat) ||
          p.status.toLowerCase() === normalizedCat;
        if (!matchesCat) return false;
      }

      if (priceRange === "under-2" && p.startingPriceNumeric >= 2.0) {
        return false;
      }
      if (
        priceRange === "1.7-3" &&
        (p.startingPriceNumeric < 1.7 || p.startingPriceNumeric > 3.0)
      ) {
        return false;
      }
      if (priceRange === "3-plus" && p.startingPriceNumeric < 3.0) {
        return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") {
        return a.startingPriceNumeric - b.startingPriceNumeric;
      }
      if (sortBy === "price-desc") {
        return b.startingPriceNumeric - a.startingPriceNumeric;
      }
      if (sortBy === "name-asc") {
        return a.title.localeCompare(b.title);
      }
      // featured
      return Number(b.featured) - Number(a.featured);
    });
  }, [
    initialProperties,
    search,
    location,
    propertyType,
    category,
    priceRange,
    sortBy,
  ]);

  return (
    <div className="pt-28 sm:pt-36 pb-20 lg:pb-28 bg-ivory min-h-screen">
      <div className="editorial-container">
        {/* Header */}
        <div className="max-w-3xl pb-10 border-b border-hairline">
          <p className="eyebrow mb-3">CURATED PORTFOLIO</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal">
            {heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Category Quick Pills */}
        <div className="py-6 border-b border-hairline flex flex-wrap items-center gap-2">
          {CATEGORY_OPTIONS.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors border ${
                  active
                    ? "bg-charcoal text-ivory border-charcoal"
                    : "bg-white text-charcoal/80 border-hairline hover:border-bronze"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="py-6 bg-stone/60 border-b border-hairline px-4 sm:px-6 mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            {/* Search */}
            <div className="lg:col-span-4">
              <label
                htmlFor="property-search"
                className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-1.5"
              >
                Search Project or Micro-Market
              </label>
              <div className="relative">
                <Search className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="property-search"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Lodha Belmont, Thane, Lonavala..."
                  className="w-full bg-white border border-hairline pl-10 pr-4 py-2.5 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:border-bronze"
                />
              </div>
            </div>

            {/* Location */}
            <div className="lg:col-span-2">
              <label
                htmlFor="filter-location"
                className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-1.5"
              >
                Location
              </label>
              <select
                id="filter-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white border border-hairline px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
              >
                {LOCATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div className="lg:col-span-2">
              <label
                htmlFor="filter-type"
                className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-1.5"
              >
                Property Type
              </label>
              <select
                id="filter-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-white border border-hairline px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
              >
                {TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="lg:col-span-2">
              <label
                htmlFor="filter-price"
                className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-1.5"
              >
                Price Range
              </label>
              <select
                id="filter-price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full bg-white border border-hairline px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
              >
                {PRICE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="lg:col-span-2">
              <label
                htmlFor="filter-sort"
                className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-1.5"
              >
                Sort Order
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-white border border-hairline px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-hairline/70 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <div className="inline-flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-bronze" />
              <span>
                Showing{" "}
                <strong className="text-charcoal">
                  {filteredProperties.length}
                </strong>{" "}
                verified{" "}
                {filteredProperties.length === 1 ? "property" : "properties"}
              </span>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal hover:text-bronze-dark transition-colors"
              >
                <X className="h-3.5 w-3.5" />
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Grid or Advisory Empty State */}
        {filteredProperties.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.slug}
                property={property}
                variant="catalog"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 bg-white border border-hairline p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <Building2 className="h-8 w-8 text-bronze mx-auto mb-4" />
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              No Public Listings Match This Filter
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {category === "Commercial" || propertyType === "Commercial"
                ? "Commercial & warehousing mandates are handled directly through private advisory briefs rather than public listings. Speak with our advisory desk for curated commercial spaces in Thane and along the Mankoli / Thane–Nashik corridor."
                : "Try broadening your selected criteria, or connect directly with our advisory team for discreet residential and resale mandates not shown in public listings."}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
              >
                Clear All Filters
              </button>
              <Link
                href="/contact-john-real-estate-thane/"
                className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-charcoal text-ivory hover:bg-bronze transition-colors"
              >
                Speak With an Advisor
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
