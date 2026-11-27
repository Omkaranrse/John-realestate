import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pt-36 pb-28 bg-ivory min-h-[70vh] flex items-center">
      <div className="editorial-container max-w-2xl text-center space-y-6">
        <p className="eyebrow">PAGE NOT FOUND</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-charcoal">
          The Page You Requested Could Not Be Found.
        </h1>
        <p className="text-base text-muted leading-relaxed">
          Explore our curated properties in Thane and Lonavala or speak directly
          with a John Real Estate advisor.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-charcoal text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/properties/"
            className="inline-flex items-center px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
          >
            Explore Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
