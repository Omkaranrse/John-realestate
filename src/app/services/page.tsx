import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowUpRight, Phone } from "lucide-react";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/data/site";
import { nriAdvisoryFaqs } from "@/data/faqs";
import { Reveal } from "@/components/MotionPrimitives";
import { LiquidGlassFAQ } from "@/components/LiquidGlassFAQ";

export const metadata: Metadata = {
  title: "Advisory Services",
  description:
    "Comprehensive real estate advisory in Thane, Mumbai & Beyond: Buyer Advisory, Seller Advisory, Property Management, NRI Transactions, Resale, Commercial & New Projects.",
};

export default function ServicesPage() {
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

      {/* Services Alternating Editorial Sections */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container space-y-20 lg:space-y-28">
          {servicesData.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-20 lg:pb-28 border-b border-hairline last:border-b-0 last:pb-0"
                >
                  {/* Image */}
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-stone">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
                        {service.number}
                      </span>
                      <span className="h-px w-8 bg-bronze/60" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Advisory Service
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                      {service.title}
                    </h2>

                    <div className="space-y-3 text-base leading-relaxed text-charcoal/85">
                      {service.fullDescription.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    <div className="pt-2 space-y-3">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
                        What You Receive
                      </h3>
                      <ul className="space-y-2.5">
                        {service.whatYouReceive.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                          >
                            <Check className="h-4 w-4 text-bronze shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href="/contact-john-real-estate-thane/"
                        className="inline-flex items-center gap-2 bg-charcoal text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
                      >
                        <span>Schedule a Consultation</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={siteConfig.phones[0].tel}
                        className="inline-flex items-center gap-2 border border-hairline px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:border-charcoal transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-bronze" />
                        <span>{siteConfig.phones[0].label}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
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
