"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Phone, ArrowUpRight } from "lucide-react";
import { navigationItems, siteConfig } from "@/data/site";
import { BrandLogo } from "./Logo";

const ROLL_SPRING = {
  type: "spring" as const,
  bounce: 0.05,
  duration: 0.65,
};

function RollText({
  label,
  hovered,
  baseColor,
  hoverColor,
  textClassName = "text-[11px] font-medium uppercase tracking-[1.5px]",
  lineHeightPx = 14,
}: {
  label: string;
  hovered: boolean;
  baseColor: string;
  hoverColor: string;
  textClassName?: string;
  lineHeightPx?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <span
      className="relative inline-block overflow-hidden select-none"
      style={{ height: lineHeightPx }}
    >
      <motion.span
        animate={{ y: !reduce && hovered ? -lineHeightPx : 0 }}
        transition={ROLL_SPRING}
        className="flex flex-col"
      >
        <span
          className={`block whitespace-nowrap ${textClassName}`}
          style={{
            height: lineHeightPx,
            lineHeight: `${lineHeightPx}px`,
            color: hovered && reduce ? hoverColor : baseColor,
          }}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`block whitespace-nowrap ${textClassName}`}
          style={{
            height: lineHeightPx,
            lineHeight: `${lineHeightPx}px`,
            color: hoverColor,
          }}
        >
          {label}
        </span>
      </motion.span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePropsOpen, setMobilePropsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [ctaHovered, setCtaHovered] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto w-full max-w-[1160px] pointer-events-auto"
      >
        {/* Outer Glow Ring + 2px Liquid Gold Rim */}
        <motion.div
          layout
          transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
          className={`relative p-[2px] transition-shadow duration-300 ${
            mobileOpen ? "rounded-[31px]" : "rounded-[31px] lg:rounded-full"
          }`}
          style={{
            boxShadow: scrolled
              ? "0px 14px 52px 0px rgba(201, 164, 92, 0.34), 0px 4px 16px 0px rgba(0, 0, 0, 0.42)"
              : "0px 14px 60px 0px rgba(201, 164, 92, 0.28), 0px 2px 12px 0px rgba(0, 0, 0, 0.35)",
          }}
        >
          {/* Animated Liquid Gold Perimeter Layer */}
          <div
            aria-hidden="true"
            className={`liquid-gold-rim absolute inset-0 pointer-events-none ${
              mobileOpen ? "rounded-[31px]" : "rounded-[31px] lg:rounded-full"
            }`}
          />

          {/* Inner Dark Obsidian Pill (rgb(13, 11, 9)) */}
          <div
            className={`relative z-10 w-full bg-[#0D0B09] text-[#F5EEE0] ${
              mobileOpen ? "rounded-[30px]" : "rounded-[30px] lg:rounded-full"
            }`}
          >
            {/* Main Horizontal Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 lg:px-5 lg:pl-7">
              {/* Left: Brand Logo */}
              <div className="shrink-0">
                <BrandLogo variant="light" className="[&_img]:h-8 sm:[&_img]:h-9" />
              </div>

              {/* Center: Desktop Links with Roll Mask */}
              <div className="hidden lg:flex items-center gap-1 xl:gap-2">
                {navigationItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href.replace(/\/$/, ""));
                  const isHovered = hoveredLink === item.label;

                  if (item.children) {
                    return (
                      <div
                        key={item.label}
                        ref={dropdownRef}
                        className="relative"
                        onMouseEnter={() => {
                          setDropdownOpen(true);
                          setHoveredLink(item.label);
                        }}
                        onMouseLeave={() => {
                          setDropdownOpen(false);
                          setHoveredLink(null);
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setDropdownOpen((v) => !v)}
                          aria-expanded={dropdownOpen}
                          className="inline-flex items-center gap-1 px-2.5 py-2.5 cursor-pointer focus:outline-none"
                        >
                          <RollText
                            label={item.label}
                            hovered={isHovered || dropdownOpen}
                            baseColor={
                              isActive
                                ? "rgb(212, 178, 116)"
                                : "rgba(245, 238, 224, 0.65)"
                            }
                            hoverColor="rgb(255, 250, 240)"
                          />
                          <ChevronDown
                            className={`h-3 w-3 transition-transform duration-200 ${
                              dropdownOpen
                                ? "rotate-180 text-[#FFFAF0]"
                                : isActive
                                ? "text-[#D4B274]"
                                : "text-[#F5EEE0]/65"
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {dropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.18 }}
                              className="absolute left-0 top-full pt-3 w-72 z-50"
                            >
                              <div
                                className="rounded-[20px] bg-[#0D0B09]/95 backdrop-blur-md p-2 border border-[#C9A45C]/40"
                                style={{
                                  boxShadow:
                                    "0 18px 44px rgba(0, 0, 0, 0.5), 0 0 24px rgba(201, 164, 92, 0.18)",
                                }}
                              >
                                {item.children.map((sub) => (
                                  <Link
                                    key={sub.href}
                                    href={sub.href}
                                    className="block rounded-[14px] px-4 py-3 transition-colors hover:bg-[#F5EEE0]/10 group"
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#F5EEE0] group-hover:text-[#D4B274]">
                                        {sub.label}
                                      </span>
                                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D4B274] opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    {sub.description && (
                                      <p className="mt-1 text-xs text-[#F5EEE0]/60">
                                        {sub.description}
                                      </p>
                                    )}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onMouseEnter={() => setHoveredLink(item.label)}
                      onMouseLeave={() => setHoveredLink(null)}
                      className="relative inline-flex items-center px-2.5 py-2.5"
                    >
                      <RollText
                        label={item.label}
                        hovered={isHovered}
                        baseColor={
                          isActive
                            ? "rgb(212, 178, 116)"
                            : "rgba(245, 238, 224, 0.65)"
                        }
                        hoverColor="rgb(255, 250, 240)"
                      />
                    </Link>
                  );
                })}
              </div>

              {/* Right: Phone + Liquid Gold CTA Pill */}
              <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
                <a
                  href={siteConfig.phones[0].tel}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-[#F5EEE0]/80 hover:text-[#D4B274] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C9A45C]" />
                  <span>{siteConfig.phones[0].label}</span>
                </a>

                <Link
                  href="/contact-john-real-estate-thane/"
                  onMouseEnter={() => setCtaHovered(true)}
                  onMouseLeave={() => setCtaHovered(false)}
                  className="inline-flex items-center justify-center rounded-full px-4 xl:px-5 py-2.5 transition-colors duration-300"
                  style={{
                    backgroundColor: ctaHovered
                      ? "rgb(212, 178, 116)"
                      : "rgb(245, 238, 224)",
                  }}
                >
                  <RollText
                    label="Schedule a Consultation"
                    hovered={ctaHovered}
                    baseColor="rgb(20, 16, 11)"
                    hoverColor="rgb(18, 14, 9)"
                    textClassName="text-[10.5px] xl:text-[11px] font-semibold uppercase tracking-[1.3px]"
                    lineHeightPx={13}
                  />
                </Link>
              </div>

              {/* Mobile Controls (Call + Liquid Gold Circular 2-Line Menu Toggle) */}
              <div className="flex lg:hidden items-center gap-2">
                <a
                  href={siteConfig.phones[0].tel}
                  aria-label="Call John Real Estate"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5EEE0]/[0.08] text-[#D4B274] hover:bg-[#F5EEE0]/[0.15] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                </a>

                <motion.button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  whileTap={{ scale: 0.9 }}
                  aria-label={
                    mobileOpen ? "Close navigation menu" : "Open navigation menu"
                  }
                  aria-expanded={mobileOpen}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
                  style={{
                    backgroundColor: mobileOpen
                      ? "rgba(245, 238, 224, 0.14)"
                      : "rgba(245, 238, 224, 0.08)",
                  }}
                >
                  <motion.span
                    animate={{
                      rotate: mobileOpen ? 45 : 0,
                      y: mobileOpen ? 0 : -3,
                    }}
                    transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
                    className="absolute h-[2px] w-4 rounded-full bg-[#F5EEE0]"
                  />
                  <motion.span
                    animate={{
                      rotate: mobileOpen ? -45 : 0,
                      y: mobileOpen ? 0 : 3,
                    }}
                    transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
                    className="absolute h-[2px] w-4 rounded-full bg-[#F5EEE0]"
                  />
                </motion.button>
              </div>
            </div>

            {/* Expandable Mobile Drawer Inside Liquid Gold Pill (Phone Open Variant) */}
            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden lg:hidden"
                >
                  <div className="border-t border-[#C9A45C]/20 px-5 pt-3 pb-6 space-y-1 max-h-[75vh] overflow-y-auto">
                    {navigationItems.map((item) => {
                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href.replace(/\/$/, ""));

                      if (item.children) {
                        return (
                          <div
                            key={item.label}
                            className="border-b border-white/10 py-1.5"
                          >
                            <button
                              type="button"
                              onClick={() => setMobilePropsOpen((v) => !v)}
                              className="w-full flex items-center justify-between py-2.5 text-[14px] font-medium uppercase tracking-[1.4px] text-[#F5EEE0]/85"
                            >
                              <span>{item.label}</span>
                              <ChevronDown
                                className={`h-4 w-4 text-[#D4B274] transition-transform ${
                                  mobilePropsOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                            <AnimatePresence>
                              {mobilePropsOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden pl-3 space-y-1 pb-2"
                                >
                                  {item.children.map((sub) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className="block py-2 text-xs uppercase tracking-[1.2px] text-[#F5EEE0]/65 hover:text-[#D4B274]"
                                    >
                                      {sub.label}
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      }

                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={`block border-b border-white/10 py-3.5 text-[14px] font-medium uppercase tracking-[1.4px] ${
                            isActive
                              ? "text-[#D4B274]"
                              : "text-[#F5EEE0]/75 hover:text-[#FFFAF0]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}

                    <div className="pt-5 space-y-4">
                      <div className="flex flex-wrap gap-4 text-xs">
                        {siteConfig.phones.map((p) => (
                          <a
                            key={p.label}
                            href={p.tel}
                            className="inline-flex items-center gap-1.5 text-[#F5EEE0]/90"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#D4B274]" />
                            {p.label}
                          </a>
                        ))}
                      </div>
                      <p className="text-[11px] text-[#F5EEE0]/55">
                        {siteConfig.workingHours}
                      </p>
                      <Link
                        href="/contact-john-real-estate-thane/"
                        className="block w-full text-center rounded-full bg-[#F5EEE0] hover:bg-[#D4B274] text-[#14100B] py-3 text-[11px] font-semibold uppercase tracking-[1.4px] transition-colors"
                      >
                        Schedule a Consultation
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}
