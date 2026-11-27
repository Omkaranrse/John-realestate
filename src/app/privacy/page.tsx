import type { Metadata } from "next";
import Link from "next/link";
import { privacyPolicyData } from "@/data/legal";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read John Real Estate’s Privacy Policy. Learn how we collect, protect, and use your personal data in property transactions. MahaRERA Registered.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 sm:pt-40 pb-24 bg-ivory">
      <div className="editorial-container max-w-4xl">
        <div className="pb-10 border-b border-hairline">
          <p className="eyebrow mb-3">LEGAL & COMPLIANCE</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-charcoal">
            {privacyPolicyData.title}
          </h1>
          <p className="mt-4 text-sm text-muted">
            Effective Date: {privacyPolicyData.effectiveDate} · MahaRERA Reg.
            No. {siteConfig.mahareraNumber}
          </p>
        </div>

        <div className="mt-10 space-y-10">
          <p className="text-base leading-relaxed text-charcoal/90">
            {privacyPolicyData.intro}
          </p>

          <div className="space-y-8">
            {privacyPolicyData.sections.map((section) => (
              <section
                key={section.title}
                className="pt-8 border-t border-hairline space-y-3"
              >
                <h2 className="font-serif text-2xl font-medium text-charcoal">
                  {section.title}
                </h2>
                <ul className="space-y-2.5 text-sm sm:text-base leading-relaxed text-charcoal/85">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-bronze shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="pt-8 border-t border-hairline flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-[0.14em]">
            <Link
              href="/terms-and-conditions/"
              className="text-charcoal hover:text-bronze-dark underline decoration-bronze underline-offset-4"
            >
              Terms and Conditions
            </Link>
            <Link
              href="/contact-john-real-estate-thane/"
              className="text-charcoal hover:text-bronze-dark underline decoration-bronze underline-offset-4"
            >
              Contact Advisory Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
