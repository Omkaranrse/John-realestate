"use client";

import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const src =
    variant === "light"
      ? "/images/brand/logo-white.png"
      : "/images/brand/logo-dark.png";

  return (
    <Link
      href="/"
      aria-label="John Real Estate — Home"
      className={`inline-flex items-center gap-3 focus:outline-none ${className}`}
    >
      <Image
        src={src}
        alt="John Real Estate"
        width={144}
        height={50}
        priority
        className="h-10 w-auto object-contain sm:h-11"
      />
    </Link>
  );
}
