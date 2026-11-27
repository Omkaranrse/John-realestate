"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Phone,
  Mail,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";
import { TeamMember } from "@/data/team";
import { siteConfig } from "@/data/site";

interface TeamCardProps {
  member: TeamMember;
}

const FRAMER_CARD_SPRING = {
  type: "spring" as const,
  duration: 0.4,
  bounce: 0.2,
  delay: 0,
};

const FRAMER_ICON_SPRING = {
  type: "spring" as const,
  duration: 0.4,
  bounce: 0,
  delay: 0,
};

interface GlassActionButtonProps {
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}

function GlassActionButton({
  href,
  label,
  external = false,
  children,
}: GlassActionButtonProps) {
  const [hovered, setHovered] = useState(false);

  const sharedProps = {
    "aria-label": label,
    title: label,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    className:
      "relative z-20 flex h-6 w-6 items-center justify-center rounded-full cursor-pointer no-underline",
  };

  const inner = (
    <motion.span
      animate={{
        backgroundColor: hovered
          ? "rgba(51, 51, 51, 0.85)"
          : "rgb(255, 255, 255)",
        color: hovered ? "rgb(255, 255, 255)" : "rgb(5, 5, 5)",
      }}
      transition={FRAMER_ICON_SPRING}
      className="flex h-6 w-6 items-center justify-center rounded-full"
    >
      <motion.span
        animate={{ scale: hovered ? 1.1 : 1 }}
        transition={FRAMER_ICON_SPRING}
        className="flex items-center justify-center"
      >
        {children}
      </motion.span>
    </motion.span>
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...sharedProps}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} {...sharedProps}>
      {inner}
    </Link>
  );
}

export function TeamCard({ member }: TeamCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const isFounderPhoto = member.image.endsWith(".jpg");
  const profileHref = member.hasDedicatedProfile
    ? `/agent/${member.slug}/`
    : member.slug === "arosh-john"
    ? `/about-john-real-estate-top-agent-thane/#founder`
    : `/our-team/#${member.slug}`;

  const linkedinLink =
    siteConfig.social.find((s) => s.name === "LinkedIn")?.href ??
    "https://in.linkedin.com/company/john-real-estate";

  return (
    <motion.article
      id={member.slug}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative flex h-[380px] sm:h-[390px] w-full flex-col justify-end overflow-hidden rounded-[16px] p-[18px] bg-[#242320] scroll-mt-28 select-none"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 28%, rgba(168, 139, 99, 0.24) 0%, rgba(44, 42, 38, 0.92) 56%, #181917 100%)",
      }}
    >
      {/* Full-bleed clickable link overlay to member profile */}
      <Link
        href={profileHref}
        aria-label={`View profile for ${member.name}`}
        className="absolute inset-0 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded-[16px]"
      />

      {/* Portrait Image with Framer GlassTeamCards Hover Gesture */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : isHovered
            ? {
                scale: 1.1,
                rotate: 2,
                filter: "grayscale(1)",
              }
            : {
                scale: 1,
                rotate: 0,
                filter: "grayscale(0)",
              }
        }
        transition={FRAMER_CARD_SPRING}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src={member.image}
          alt={`${member.name} — ${member.designation}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={
            isFounderPhoto
              ? "object-cover object-top"
              : "object-contain object-bottom pt-5 px-2"
          }
        />
        {/* Subtle bottom contrast vignette so the frosted glass card stays crisp */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#141513]/75 via-[#141513]/25 to-transparent" />
      </motion.div>

      {/* Frosted Glass Info Card — Ported from Framer GlassTeamCards (Om_RyNSr7) */}
      <div
        className="relative z-20 flex w-full flex-col items-center justify-center gap-3 rounded-[14px] border border-[#757575]/80 bg-[#1B1C1A]/55 px-4 py-3.5 text-center shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
        style={{
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      >
        {/* Name + Position */}
        <div className="flex flex-col items-center gap-0.5">
          <h3 className="font-serif text-[26px] leading-[1.12] font-normal tracking-tight text-white">
            <Link
              href={profileHref}
              className="hover:text-ivory/90 transition-colors"
            >
              {member.name}
            </Link>
          </h3>
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-white/90">
            {member.designation}
          </p>
        </div>

        {/* Circular Action Icons Row (24px white -> dark hover pills) */}
        <div className="flex items-center justify-center gap-2.5">
          {member.phone && (
            <GlassActionButton
              href={`tel:+91${member.phone.replace(/\s+/g, "")}`}
              label={`Call ${member.name} at ${member.phone}`}
            >
              <Phone className="h-3.5 w-3.5" />
            </GlassActionButton>
          )}

          <GlassActionButton
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
              `Advisory Inquiry — ${member.name}`
            )}`}
            label={`Email advisory desk regarding ${member.name}`}
          >
            <Mail className="h-3.5 w-3.5" />
          </GlassActionButton>

          <GlassActionButton
            href={linkedinLink}
            label="John Real Estate on LinkedIn"
            external
          >
            <Linkedin className="h-3.5 w-3.5" />
          </GlassActionButton>

          <GlassActionButton
            href={profileHref}
            label={`View Profile — ${member.name}`}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </GlassActionButton>
        </div>
      </div>
    </motion.article>
  );
}
