"use client";

import React, { useRef, useState, useEffect, memo } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  useReducedMotion,
  MotionValue,
} from "framer-motion";
import { siteConfig } from "@/data/site";

export interface DockSocialItem {
  title: string;
  image: string;
  link: string;
}

const DEFAULT_SOCIAL_ITEMS: DockSocialItem[] = [
  {
    title: "WhatsApp",
    image: "/images/socials/whatsapp.svg",
    link: siteConfig.whatsappUrl,
  },
  {
    title: "LinkedIn",
    image: "/images/socials/linkedin.svg",
    link:
      siteConfig.social.find((s) => s.name === "LinkedIn")?.href ??
      "https://in.linkedin.com/company/john-real-estate",
  },
  {
    title: "Instagram",
    image: "/images/socials/instagram.svg",
    link:
      siteConfig.social.find((s) => s.name === "Instagram")?.href ??
      "https://www.instagram.com/johnrealestate.in/",
  },
  {
    title: "Facebook",
    image: "/images/socials/facebook.svg",
    link:
      siteConfig.social.find((s) => s.name === "Facebook")?.href ??
      "https://www.facebook.com/johnrealestate.in/",
  },
  {
    title: "YouTube",
    image: "/images/socials/youtube.svg",
    link:
      siteConfig.social.find((s) => s.name === "YouTube")?.href ??
      "https://www.youtube.com/channel/UCbAGcC5mPLJMbXVWMqGnN6g",
  },
  {
    title: "Email",
    image: "/images/socials/gmail.svg",
    link: `mailto:${siteConfig.email}`,
  },
];

function squircleRadius(r: number): React.CSSProperties {
  return {
    borderRadius: r,
    ["cornerShape" as string]: "squircle",
  };
}

interface AppleSocialDockProps {
  items?: DockSocialItem[];
  baseSize?: number;
  magnification?: number;
  distance?: number;
  gap?: number;
  borderRadius?: number;
  trayPaddingX?: number;
  trayPaddingY?: number;
  trayBorderRadius?: number;
}

export function AppleSocialDock({
  items = DEFAULT_SOCIAL_ITEMS,
  baseSize = 44,
  magnification = 1.48,
  distance = 175,
  gap = 10,
  borderRadius = 12,
  trayPaddingX = 10,
  trayPaddingY = 10,
  trayBorderRadius = 20,
}: AppleSocialDockProps) {
  const mouseY = useMotionValue(Infinity);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const effectiveBaseSize = isMobile ? 34 : baseSize;
  const effectiveMagnification = isMobile ? 1.28 : magnification;
  const effectiveGap = isMobile ? 7 : gap;
  const effectivePadX = isMobile ? 7 : trayPaddingX;
  const effectivePadY = isMobile ? 8 : trayPaddingY;
  const effectiveRadius = isMobile ? 10 : borderRadius;
  const effectiveTrayRadius = isMobile ? 16 : trayBorderRadius;

  // Fixed tray width along the right edge — never grows horizontally out of shape
  const trayWidth = effectiveBaseSize + effectivePadX * 2;

  return (
    <motion.nav
      aria-label="Social Channels Dock"
      role="menubar"
      className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-end pointer-events-none"
    >
      <motion.div
        layout
        onMouseMove={(e) => mouseY.set(e.clientY)}
        onMouseLeave={() => mouseY.set(Infinity)}
        transition={{
          layout: { type: "spring", mass: 0.1, stiffness: 150, damping: 12 },
        }}
        className="pointer-events-auto"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          width: trayWidth,
          paddingTop: effectivePadY,
          paddingBottom: effectivePadY,
          paddingLeft: effectivePadX,
          paddingRight: effectivePadX,
          ...squircleRadius(effectiveTrayRadius),
          position: "relative",
          overflow: "visible",
        }}
      >
        {/* Core Liquid Glass Fill (ported from Framer Apple_Dock_Navigation) */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            ...squircleRadius(effectiveTrayRadius),
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 0,
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.48) 0%, rgba(247,246,242,0.28) 100%)",
            backdropFilter: "blur(28px) saturate(190%) brightness(1.04)",
            WebkitBackdropFilter: "blur(28px) saturate(190%) brightness(1.04)",
            border: "1px solid rgba(255, 255, 255, 0.45)",
            boxShadow: [
              "0 0 0 0.5px rgba(32, 33, 31, 0.08)",
              "0 12px 36px rgba(0, 0, 0, 0.16)",
              "0 2px 8px rgba(0, 0, 0, 0.08)",
              "inset 0 1.5px 0 rgba(255, 255, 255, 0.65)",
              "inset 0 -1px 0 rgba(0, 0, 0, 0.06)",
              "inset 0 0 24px rgba(255, 255, 255, 0.18)",
            ].join(", "),
            transform: "translateZ(0)",
            WebkitMaskImage: "-webkit-radial-gradient(white, black)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              ...squircleRadius(effectiveTrayRadius),
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.00) 60%)",
              boxShadow:
                "inset 1.5px 1.5px 1px -1px rgba(255,255,255,0.8), inset -1.5px -1.5px 1px -1px rgba(255,255,255,0.22)",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Vertical Stack of Real Social Logo Icons */}
        <ul
          style={{
            display: "flex",
            flexDirection: "column",
            margin: 0,
            padding: 0,
            listStyle: "none",
            gap: effectiveGap,
            alignItems: "flex-end",
            zIndex: 1,
            position: "relative",
          }}
        >
          {items.map((item) => (
            <DockIcon
              key={item.title}
              mouseY={mouseY}
              item={item}
              baseSize={effectiveBaseSize}
              magnification={effectiveMagnification}
              distance={distance}
              borderRadius={effectiveRadius}
            />
          ))}
        </ul>
      </motion.div>
    </motion.nav>
  );
}

interface DockIconProps {
  mouseY: MotionValue<number>;
  item: DockSocialItem;
  baseSize: number;
  magnification: number;
  distance: number;
  borderRadius: number;
}

const DockIcon = memo(function DockIcon({
  mouseY,
  item,
  baseSize,
  magnification,
  distance,
  borderRadius,
}: DockIconProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setHovered] = useState(false);
  const [isFocused, setFocused] = useState(false);

  const distanceCalc = useTransform(mouseY, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? {
      top: 0,
      height: 0,
    };
    return val - bounds.top - bounds.height / 2;
  });

  const sizeSync = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [baseSize, baseSize * magnification, baseSize]
  );

  const size = useSpring(sizeSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const finalSize = shouldReduceMotion ? baseSize : size;
  const isMail = item.link.startsWith("mailto:");

  return (
    <li
      role="none"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      <motion.a
        ref={ref}
        href={item.link}
        target={isMail ? undefined : "_blank"}
        rel={isMail ? undefined : "noopener noreferrer"}
        role="menuitem"
        aria-label={item.title}
        tabIndex={0}
        whileTap={{ scale: 0.85 }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: finalSize,
          height: finalSize,
          ...squircleRadius(borderRadius),
          cursor: "pointer",
          display: "block",
          position: "relative",
          outline: isFocused ? "2px solid #A88B63" : "none",
          outlineOffset: 3,
          overflow: "visible",
          willChange: "transform",
          transform: "translateZ(0)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Left-aligned Tooltip for Sticky Right-Edge Dock */}
          <AnimatePresence>
            {(isHovered || isFocused) && (
              <motion.div
                role="tooltip"
                initial={{ opacity: 0, x: 8, y: "-50%" }}
                animate={{ opacity: 1, x: -4, y: "-50%" }}
                exit={{ opacity: 0, x: 8, y: "-50%" }}
                transition={{ duration: 0.15 }}
                style={{
                  position: "absolute",
                  right: "calc(100% + 12px)",
                  top: "50%",
                  background: "rgba(32, 33, 31, 0.86)",
                  color: "#F7F6F2",
                  padding: "6px 11px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                  pointerEvents: "none",
                  zIndex: 20,
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.16)",
                }}
              >
                {item.title}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Real Brand Logo Squircle Image */}
          <div
            style={{
              width: "100%",
              height: "100%",
              ...squircleRadius(borderRadius),
              overflow: "hidden",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "101%",
                height: "101%",
                objectFit: "cover",
                display: "block",
                pointerEvents: "none",
                ...squircleRadius(borderRadius),
              }}
            />
          </div>
        </div>
      </motion.a>
    </li>
  );
});
