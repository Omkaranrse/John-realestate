"use client";

import * as React from "react";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Check, ArrowUpRight, Phone } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

const MOBILE_DOT_CENTER = 25;

export interface StepItem {
  id?: string;
  number: string;
  title: string;
  text?: string;
  paragraphs?: string[];
  bulletsHeading?: string;
  bullets?: string[];
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  image?: string;
  alt?: string;
}

export interface StepsFlowProps {
  steps?: StepItem[];
  accentColor?: string;
  lineColor?: string;
  cornerMaskColor?: string;
  numberFont?: React.CSSProperties;
  numberColor?: string;
  titleFont?: React.CSSProperties;
  titleColor?: string;
  textFont?: React.CSSProperties;
  textColor?: string;
  numberTitleGap?: number;
  titleTextGap?: number;
  gridGap?: number;
  imageRadius?: number;
  mobileBreakpoint?: number;
  imageAnimation?: "none" | "fade" | "slideUp";
  mobileImageGap?: number;
  lineWidth?: number;
  dotSize?: number;
  showDots?: boolean;
  cornerRadius?: number;
}

function useIsMobile(
  bp: number,
  containerRef: React.RefObject<HTMLDivElement | null>
) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const check = (width: number) => setIsMobile(width < bp);
    check(el.offsetWidth);
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (typeof width === "number") check(width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [bp, containerRef]);

  return isMobile;
}

function parseFontSize(font?: React.CSSProperties) {
  if (!font?.fontSize) return 16;
  const value = String(font.fontSize);
  return parseFloat(value) || 16;
}

function getImageAnimation(type: "none" | "fade" | "slideUp") {
  if (type === "none") {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: undefined,
      transition: { duration: 0 },
    };
  }
  if (type === "slideUp") {
    return {
      initial: { opacity: 0, y: 40 },
      whileInView: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] as const },
    };
  }
  return {
    initial: { opacity: 0, y: 0 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] as const },
  };
}

export default function StepsFlow(props: StepsFlowProps) {
  const {
    steps = [],
    accentColor = "#B8956A",
    lineColor = "#E8E0D4",
    cornerMaskColor = "#FFFFFF",
    numberFont = {
      fontSize: 96,
      fontWeight: 300,
      lineHeight: "1.1",
      letterSpacing: "-0.02em",
    },
    numberColor = "#B8956A",
    titleFont = {
      fontSize: 24,
      fontWeight: 600,
      lineHeight: "1.3",
      letterSpacing: "-0.01em",
    },
    titleColor = "#2C2418",
    textFont = {
      fontSize: 14,
      fontWeight: 400,
      lineHeight: "1.65em",
    },
    textColor = "#7A7060",
    numberTitleGap = 36,
    titleTextGap = 12,
    gridGap = 80,
    imageRadius = 24,
    mobileBreakpoint = 809,
    imageAnimation = "fade",
    mobileImageGap = 16,
    lineWidth = 10,
    dotSize = 30,
    showDots = true,
    cornerRadius = 50,
  } = props;

  const lastIndex = steps.length - 1;
  const lastReversed = lastIndex % 2 !== 0;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useIsMobile(mobileBreakpoint, containerRef);
  const mobileDotLeft = MOBILE_DOT_CENTER - dotSize / 2;
  const mobileLineLeft = MOBILE_DOT_CENTER - lineWidth / 2;
  const dotOffset = dotSize / 2 - lineWidth / 2;

  return (
    <div ref={containerRef} style={{ width: "100%" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: isMobile ? "100%" : "calc(100% - 60px)",
          margin: "0 auto",
          paddingLeft: isMobile ? 30 : 0,
          paddingRight: isMobile ? 15 : 0,
        }}
      >
        {steps.map((step, index) => (
          <AnimatedStepRow
            key={step.id ?? `${index}-${lineWidth}-${cornerRadius}`}
            step={step}
            index={index}
            isFirst={index === 0}
            isLast={index === lastIndex}
            accentColor={accentColor}
            lineColor={lineColor}
            cornerMaskColor={cornerMaskColor}
            numberFont={numberFont}
            numberColor={numberColor}
            titleFont={titleFont}
            titleColor={titleColor}
            textFont={textFont}
            textColor={textColor}
            numberTitleGap={numberTitleGap}
            titleTextGap={titleTextGap}
            gridGap={gridGap}
            imageRadius={imageRadius}
            isMobile={isMobile}
            imageAnimation={imageAnimation}
            mobileImageGap={mobileImageGap}
            lineWidth={lineWidth}
            dotSize={dotSize}
            showDots={showDots}
            cornerRadius={cornerRadius}
          />
        ))}
        {showDots && steps.length > 0 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: isMobile ? mobileDotLeft : -dotOffset,
              width: dotSize,
              height: dotSize,
              borderRadius: "50%",
              backgroundColor: accentColor,
              zIndex: 3,
            }}
          />
        )}
        {showDots && steps.length > 0 && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: isMobile
                ? mobileDotLeft
                : lastReversed
                  ? `calc(50% - ${dotOffset}px)`
                  : -dotOffset,
              width: dotSize,
              height: dotSize,
              borderRadius: "50%",
              backgroundColor: accentColor,
              zIndex: 3,
            }}
          />
        )}
        {isMobile && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: mobileLineLeft,
              width: lineWidth,
              height: "100%",
              backgroundColor: lineColor,
              borderRadius: showDots ? 0 : lineWidth / 2,
              zIndex: 0,
            }}
          />
        )}
      </div>
    </div>
  );
}

interface StepRowProps {
  step: StepItem;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  accentColor: string;
  lineColor: string;
  cornerMaskColor: string;
  numberFont: React.CSSProperties;
  numberColor: string;
  titleFont: React.CSSProperties;
  titleColor: string;
  textFont: React.CSSProperties;
  textColor: string;
  numberTitleGap: number;
  titleTextGap: number;
  gridGap: number;
  imageRadius: number;
  isMobile: boolean;
  imageAnimation: "none" | "fade" | "slideUp";
  mobileImageGap: number;
  lineWidth: number;
  dotSize: number;
  showDots: boolean;
  cornerRadius: number;
}

function StepBody({
  step,
  textFont,
  textColor,
  accentColor,
}: {
  step: StepItem;
  textFont: React.CSSProperties;
  textColor: string;
  accentColor: string;
}) {
  const paragraphs =
    step.paragraphs && step.paragraphs.length > 0
      ? step.paragraphs
      : step.text
        ? [step.text]
        : [];

  return (
    <div className="space-y-4">
      {paragraphs.length > 0 && (
        <div className="space-y-3" style={{ ...textFont, color: textColor }}>
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      )}

      {step.bullets && step.bullets.length > 0 && (
        <div className="pt-1 space-y-2.5">
          {step.bulletsHeading && (
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
              {step.bulletsHeading}
            </h3>
          )}
          <ul className="space-y-2">
            {step.bullets.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
              >
                <Check
                  className="h-4 w-4 shrink-0 mt-1"
                  style={{ color: accentColor }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(step.primaryCta || step.secondaryCta) && (
        <div className="pt-2 flex flex-wrap items-center gap-3">
          {step.primaryCta && (
            <Link
              href={step.primaryCta.href}
              className="inline-flex items-center gap-2 bg-charcoal text-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
            >
              <span>{step.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
          {step.secondaryCta && (
            <a
              href={step.secondaryCta.href}
              className="inline-flex items-center gap-2 border border-hairline bg-white/70 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:border-charcoal transition-colors"
            >
              <Phone
                className="h-3.5 w-3.5"
                style={{ color: accentColor }}
              />
              <span>{step.secondaryCta.label}</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function AnimatedStepRow({
  step,
  index,
  isFirst,
  isLast,
  accentColor,
  lineColor,
  cornerMaskColor,
  numberFont,
  numberColor,
  titleFont,
  titleColor,
  textFont,
  textColor,
  numberTitleGap,
  titleTextGap,
  gridGap,
  imageRadius,
  isMobile,
  imageAnimation,
  mobileImageGap,
  lineWidth,
  dotSize,
  showDots,
  cornerRadius,
}: StepRowProps) {
  const reversed = !isMobile && index % 2 !== 0;
  const stepRef = useRef<HTMLDivElement | null>(null);
  const [isNumberTriggered, setIsNumberTriggered] = useState(isFirst);

  const { scrollYProgress } = useScroll({
    target: stepRef,
    offset: ["end end", "start start"],
  });

  const height = useTransform(
    scrollYProgress,
    [0, 0.02, 0.3],
    ["0%", "0%", "100%"]
  );
  const width = useTransform(
    scrollYProgress,
    [0, 0.3, 0.4],
    ["0%", "0%", "50%"]
  );
  const opacityTop = useTransform(scrollYProgress, [0, 0.01], ["0%", "100%"]);
  const opacityBottom = useTransform(
    scrollYProgress,
    [0, 0.29, 0.3],
    ["0%", "0%", "100%"]
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value >= 0.1) {
      setIsNumberTriggered(true);
    }
  });

  useEffect(() => {
    if (isFirst || scrollYProgress.get() >= 0.1) {
      setIsNumberTriggered(true);
    }
  }, [isFirst, scrollYProgress]);

  const numberValue = parseInt(step.number, 10) || 0;
  const tensDigit = Math.floor(numberValue / 10) % 10;
  const numFontSize = parseFontSize(numberFont);
  const numLH = Math.round(numFontSize * 0.93);
  const mobileNumSize = numFontSize * 0.7;
  const mobileNumLH = Math.round(mobileNumSize * 0.93);
  const mobileTitleSize = parseFontSize(titleFont) * 0.85;
  const imgAnim = getImageAnimation(imageAnimation);

  const rowLineOffset = MOBILE_DOT_CENTER - lineWidth / 2 - 30;
  const safeCornerRadius = Math.max(cornerRadius, lineWidth);
  const curveSize = safeCornerRadius * 2;
  const maskSize = safeCornerRadius;
  const curveLeftReversed = `calc(50% - ${curveSize - lineWidth}px)`;
  const maskLeftReversed = `calc(50% - ${maskSize - lineWidth}px)`;

  if (isMobile) {
    return (
      <motion.div
        ref={stepRef}
        id={step.id}
        style={{
          position: "relative",
          padding: "28px 0 28px 20px",
          scrollMarginTop: 112,
          zIndex: 1,
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: rowLineOffset,
            width: lineWidth,
            backgroundColor: accentColor,
            height,
            borderRadius: `${isFirst && !showDots ? lineWidth / 2 : 0}px ${isFirst && !showDots ? lineWidth / 2 : 0}px ${isLast && !showDots ? lineWidth / 2 : 0}px ${isLast && !showDots ? lineWidth / 2 : 0}px`,
          }}
        />
        <div>
          {step.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <motion.img
              src={step.image}
              alt={step.alt ?? step.title}
              initial={imgAnim.initial}
              whileInView={imgAnim.whileInView}
              transition={imgAnim.transition}
              viewport={{ once: true, amount: "some" }}
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                borderRadius: imageRadius,
                display: "block",
                marginBottom: mobileImageGap,
              }}
              loading="lazy"
            />
          ) : (
            <div
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: imageRadius,
                background: lineColor,
                marginBottom: mobileImageGap,
              }}
            />
          )}

          <motion.div
            onViewportEnter={() => setIsNumberTriggered(true)}
            viewport={{ once: true, amount: "some" }}
            style={{
              position: "relative",
              maxHeight: mobileNumLH,
              overflow: "hidden",
              ...numberFont,
              fontSize: mobileNumSize,
              lineHeight: `${mobileNumLH}px`,
              color: numberColor,
              opacity: isNumberTriggered ? 1 : 0,
            }}
          >
            {tensDigit}
            <motion.span
              initial={{ y: "0%" }}
              animate={{
                y: isNumberTriggered ? `-${10 * (numberValue % 10)}%` : "0%",
              }}
              transition={{
                type: "spring",
                damping: 30,
                stiffness: 100 + 20 * (numberValue % 10),
              }}
              style={{
                position: "absolute",
                top: 0,
                width: Math.round(mobileNumSize * 0.68),
                wordBreak: "break-all",
              }}
            >
              0123456789
            </motion.span>
          </motion.div>

          <motion.h2
            initial={isFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.42, 0, 0.58, 1] }}
            viewport={{ once: true, amount: "some" }}
            style={{
              marginTop: numberTitleGap,
              ...titleFont,
              fontSize: mobileTitleSize,
              color: titleColor,
            }}
          >
            {step.title}
          </motion.h2>

          <motion.div
            initial={isFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.42, 0, 0.58, 1] }}
            viewport={{ once: true, amount: "some" }}
            style={{ marginTop: titleTextGap }}
          >
            <StepBody
              step={step}
              textFont={textFont}
              textColor={textColor}
              accentColor={accentColor}
            />
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={stepRef}
      id={step.id}
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        paddingTop: 50,
        paddingBottom: isLast ? 50 : 50 + lineWidth,
        gap: gridGap,
        alignItems: "center",
        scrollMarginTop: 112,
        ...(reversed ? { direction: "ltr" } : {}),
      }}
    >
      {/* Background vertical line */}
      <div
        style={{
          position: "absolute",
          top: isFirst ? (showDots ? dotSize / 2 : 0) : 0,
          bottom: isLast ? (showDots ? dotSize / 2 : 0) : 0,
          left: reversed ? "50%" : 0,
          width: lineWidth,
          backgroundColor: lineColor,
          borderRadius: `${isFirst && !showDots ? lineWidth / 2 : 0}px ${isFirst && !showDots ? lineWidth / 2 : 0}px ${isLast && !showDots ? lineWidth / 2 : 0}px ${isLast && !showDots ? lineWidth / 2 : 0}px`,
        }}
      />

      {/* Background horizontal connector */}
      {!isLast && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: reversed ? "auto" : 0,
            right: reversed ? "50%" : "auto",
            width: "50%",
            height: lineWidth,
            backgroundColor: lineColor,
          }}
        />
      )}

      {/* Corner masks */}
      {!isFirst && (
        <div
          style={{
            position: "absolute",
            zIndex: 1,
            left: reversed ? maskLeftReversed : 0,
            top: -lineWidth,
            width: maskSize,
            height: maskSize,
            backgroundColor: cornerMaskColor,
          }}
        />
      )}
      {!isLast && (
        <div
          style={{
            position: "absolute",
            zIndex: 1,
            left: reversed ? maskLeftReversed : 0,
            bottom: 0,
            width: maskSize,
            height: maskSize,
            backgroundColor: cornerMaskColor,
          }}
        />
      )}

      {/* Background curved corners */}
      {!isFirst && (
        <div
          style={{
            position: "absolute",
            zIndex: 2,
            left: reversed ? curveLeftReversed : 0,
            top: -lineWidth,
            width: curveSize,
            height: curveSize,
            borderRadius: curveSize / 2,
            border: `${lineWidth}px solid transparent`,
            borderTopColor: lineColor,
            transform: reversed ? "rotate(45deg)" : "rotate(-45deg)",
          }}
        />
      )}
      {!isLast && (
        <div
          style={{
            position: "absolute",
            zIndex: 2,
            left: reversed ? curveLeftReversed : 0,
            bottom: 0,
            width: curveSize,
            height: curveSize,
            borderRadius: curveSize / 2,
            border: `${lineWidth}px solid transparent`,
            borderTopColor: lineColor,
            transform: reversed ? "rotate(135deg)" : "rotate(225deg)",
          }}
        />
      )}

      {/* Accent curved corners */}
      {!isFirst && (
        <motion.div
          style={{
            position: "absolute",
            zIndex: 2,
            left: reversed ? curveLeftReversed : 0,
            top: -lineWidth,
            width: curveSize,
            height: curveSize,
            borderRadius: curveSize / 2,
            border: `${lineWidth}px solid transparent`,
            borderTopColor: accentColor,
            transform: reversed ? "rotate(45deg)" : "rotate(-45deg)",
            opacity: opacityTop,
          }}
        />
      )}
      {!isLast && (
        <motion.div
          style={{
            position: "absolute",
            zIndex: 2,
            left: reversed ? curveLeftReversed : 0,
            bottom: 0,
            width: curveSize,
            height: curveSize,
            borderRadius: curveSize / 2,
            border: `${lineWidth}px solid transparent`,
            borderTopColor: accentColor,
            transform: reversed ? "rotate(135deg)" : "rotate(225deg)",
            opacity: opacityBottom,
          }}
        />
      )}

      {/* Accent vertical progress line */}
      <div
        style={{
          position: "absolute",
          top: isFirst ? (showDots ? dotSize / 2 : 0) : 0,
          bottom: isLast ? (showDots ? dotSize / 2 : 0) : 0,
          left: reversed ? "50%" : 0,
          width: lineWidth,
          overflow: "hidden",
          borderRadius: `${isFirst && !showDots ? lineWidth / 2 : 0}px ${isFirst && !showDots ? lineWidth / 2 : 0}px ${isLast && !showDots ? lineWidth / 2 : 0}px ${isLast && !showDots ? lineWidth / 2 : 0}px`,
        }}
      >
        <motion.div
          style={{ width: "100%", height, backgroundColor: accentColor }}
        />
      </div>

      {/* Accent horizontal progress connector */}
      {!isLast && (
        <motion.div
          style={{
            position: "absolute",
            bottom: 0,
            left: reversed ? "auto" : 0,
            right: reversed ? "50%" : "auto",
            height: lineWidth,
            backgroundColor: accentColor,
            width,
          }}
        />
      )}

      {/* Text column */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          padding: reversed ? "0 50px 0 0" : "0 0 0 50px",
          gridColumnStart: reversed ? 2 : "auto",
          gridRowStart: reversed ? 1 : "auto",
        }}
      >
        <motion.div
          onViewportEnter={() => setIsNumberTriggered(true)}
          viewport={{ once: true, amount: "some" }}
          style={{
            position: "relative",
            maxHeight: numLH,
            overflow: "hidden",
            ...numberFont,
            fontSize: numFontSize,
            lineHeight: `${numLH}px`,
            color: numberColor,
            opacity: isNumberTriggered ? 1 : 0,
          }}
        >
          {tensDigit}
          <motion.span
            initial={{ y: "0%" }}
            animate={{
              y: isNumberTriggered ? `-${10 * (numberValue % 10)}%` : "0%",
            }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 100 + 20 * (numberValue % 10),
            }}
            style={{
              position: "absolute",
              top: 0,
              width: Math.round(numFontSize * 0.68),
              wordBreak: "break-all",
            }}
          >
            0123456789
          </motion.span>
        </motion.div>

        <motion.h2
          initial={isFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.42, 0, 0.58, 1] }}
          viewport={{ once: true, amount: "some" }}
          style={{
            marginTop: numberTitleGap,
            ...titleFont,
            color: titleColor,
          }}
        >
          {step.title}
        </motion.h2>

        <motion.div
          initial={isFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.42, 0, 0.58, 1] }}
          viewport={{ once: true, amount: "some" }}
          style={{ marginTop: titleTextGap }}
        >
          <StepBody
            step={step}
            textFont={textFont}
            textColor={textColor}
            accentColor={accentColor}
          />
        </motion.div>
      </div>

      {/* Image column */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          gridColumnStart: reversed ? 1 : "auto",
          gridRowStart: reversed ? 1 : "auto",
        }}
      >
        {step.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <motion.img
            src={step.image}
            alt={step.alt ?? step.title}
            initial={imgAnim.initial}
            whileInView={imgAnim.whileInView}
            transition={imgAnim.transition}
            viewport={{ once: true, amount: "some" }}
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              objectFit: "cover",
              borderRadius: imageRadius,
              display: "block",
            }}
            loading="lazy"
          />
        ) : (
          <div
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              borderRadius: imageRadius,
              background: lineColor,
            }}
          />
        )}
      </div>
    </motion.div>
  );
}
