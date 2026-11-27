import type { Metadata } from "next";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/data/site";
import { nriAdvisoryFaqs } from "@/data/faqs";
import { LiquidGlassFAQ } from "@/components/LiquidGlassFAQ";
import StepsFlow, { type StepItem } from "@/components/StepsFlow";

export const metadata: Metadata = {
  title: "Advisory Services",
  description:
    "Comprehensive real estate advisory in Thane, Mumbai & Beyond: Buyer Advisory, Seller Advisory, Property Management, NRI Transactions, Resale, Commercial & New Projects.",
};

export default function ServicesPage() {
  const serviceSteps: StepItem[] = servicesData.map((service) => ({
    id: service.id,
    number: service.number,
    title: service.title,
    paragraphs: service.fullDescription,
    bulletsHeading: "What You Receive",
    bullets: service.whatYouReceive,
    primaryCta: {
      label: "Schedule a Consultation",
      href: "/contact-john-real-estate-thane/",
    },
    secondaryCta: {
      label: siteConfig.phones[0].label,
      href: siteConfig.phones[0].tel,
    },
    image: service.image,
    alt: service.imageAlt,
  }));

  return (
    <div className="bg-ivory">
      {/* Editorial Header */}
      <section className="pt-32 sm:pt-40 pb-16 lg:pb-24 border-b border-hairline">
        <div className="editorial-container">
          <div className="max-w-3xl space-y-5">
            <p className="eyebrow">OUR ADVISORY PRACTICE</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight text-charcoal">
              Guidance at Every Step of Your Property Journey.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted">
              Since 2014, John Real Estate has built an advisory-led practice
              serving homebuyers, sellers, NRIs, investors, and commercial
              occupiers across Thane, Mumbai & Beyond.
            </p>

            {/* Anchor Navigation Pills */}
            <div className="pt-4 flex flex-wrap gap-2">
              {servicesData.map((srv) => (
                <a
                  key={srv.id}
                  href={`#${srv.id}`}
                  className="bg-white border border-hairline px-3.5 py-2 text-xs font-medium text-charcoal hover:border-bronze hover:text-bronze-dark transition-colors"
                >
                  {srv.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Guidance Flow (All 8 Advisory Services via StepsFlow) */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="editorial-container">
          <StepsFlow
            steps={serviceSteps}
            accentColor="#A88B63"
            lineColor="#E2DFD7"
            cornerMaskColor="#F7F6F2"
            numberColor="#A88B63"
            titleColor="#20211F"
            textColor="#20211FD9"
            numberFont={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: 88,
              fontWeight: 400,
              lineHeight: "1.05",
              letterSpacing: "-0.02em",
            }}
            titleFont={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: 34,
              fontWeight: 500,
              lineHeight: "1.2",
              letterSpacing: "-0.01em",
            }}
            textFont={{
              fontFamily: "var(--font-sans), system-ui, sans-serif",
              fontSize: 15,
              fontWeight: 400,
              lineHeight: "1.65",
            }}
            numberTitleGap={20}
            titleTextGap={16}
            gridGap={64}
            imageRadius={12}
            lineWidth={6}
            dotSize={20}
            cornerRadius={44}
          />
        </div>
      </section>

      {/* NRI & Advisory FAQs (Liquid Glass FAQ Pro) */}
      <section
        id="faq"
        className="py-16 lg:py-24 bg-stone/60 border-t border-hairline scroll-mt-24"
      >
        <div className="editorial-container max-w-4xl space-y-8">
          <div className="space-y-3">
            <p className="eyebrow">NRI CORNER & ADVISORY GUIDANCE</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              Essential regulatory and transaction guidance for Non-Resident
              Indians (NRIs), Persons of Indian Origin (PIOs), and Overseas
              Citizens of India (OCIs) investing or managing property in India.
            </p>
          </div>

          <LiquidGlassFAQ items={nriAdvisoryFaqs} defaultOpenIndex={0} />
        </div>
      </section>
    </div>
  );
}
