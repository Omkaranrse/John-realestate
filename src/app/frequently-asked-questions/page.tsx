import type { Metadata } from "next";
import Link from "next/link";
import { nriAdvisoryFaqs } from "@/data/faqs";
import { getPropertyBySlug } from "@/data/properties";
import { LiquidGlassFAQ } from "@/components/LiquidGlassFAQ";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Frequently asked questions covering NRI property guidelines, RBI/FEMA norms, taxation, and curated project queries at John Real Estate.",
};

export default function FaqPage() {
  const belmont = getPropertyBySlug("lodha-belmont-richmond-drive-thane");
  const projectFaqs = belmont?.faqs ?? [];

  return (
    <div className="pt-32 sm:pt-40 pb-24 bg-ivory">
      <div className="editorial-container max-w-4xl space-y-16">
        <div className="pb-10 border-b border-hairline space-y-4">
          <p className="eyebrow">CLARITY & GUIDANCE</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal">
            Frequently Asked Questions.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted">
            Verified answers on NRI real estate regulations, taxation, and
            curated developments from John Real Estate&apos;s advisory practice.
          </p>
        </div>

        <section className="space-y-6">
          <h2 className="font-serif text-3xl font-medium text-charcoal">
            NRI, PIO &amp; OCI Real Estate Advisory
          </h2>
          <LiquidGlassFAQ items={nriAdvisoryFaqs} defaultOpenIndex={0} />
        </section>

        {projectFaqs.length > 0 && (
          <section className="pt-10 border-t border-hairline space-y-6">
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              Lodha Belmont Richmond Drive
            </h2>
            <LiquidGlassFAQ items={projectFaqs} defaultOpenIndex={null} />
          </section>
        )}

        <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">
            Have a specific question about buying, selling, or property
            management in Thane?
          </p>
          <Link
            href="/contact-john-real-estate-thane/"
            className="inline-flex items-center justify-center bg-charcoal text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
          >
            Speak With an Advisor
          </Link>
        </div>
      </div>
    </div>
  );
}
