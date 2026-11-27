"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface FAQItem {
  question: string;
  answer: string;
}

interface LiquidGlassFAQProps {
  items: FAQItem[];
  defaultOpenIndex?: number | null;
}

const LIQUID_SPRING = {
  type: "spring" as const,
  duration: 0.45,
  bounce: 0.12,
};

export function LiquidGlassFAQ({
  items,
  defaultOpenIndex = 0,
}: LiquidGlassFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="flex w-full flex-col gap-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const isHovered = hoveredIndex === idx;

        return (
          <motion.div
            key={item.question}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            whileTap={reduce ? undefined : { scale: 0.994 }}
            transition={LIQUID_SPRING}
            className="relative w-full p-[3px] rounded-[28px] sm:rounded-[32px]"
            style={{
              background:
                "linear-gradient(180deg, rgb(255, 255, 255) 0%, rgb(212, 209, 202) 10%, rgb(174, 170, 162) 34%, rgb(138, 134, 126) 74%, rgb(255, 255, 255) 100%)",
              boxShadow:
                "0.29px 4.36px 2.18px 0px rgba(0, 0, 0, 0.01), 0.48px 7.24px 3.63px 0px rgba(0, 0, 0, 0.01), 0.78px 11.7px 5.86px 0px rgba(0, 0, 0, 0.02), 1.28px 19.15px 9.6px 0px rgba(0, 0, 0, 0.03), 2.2px 32.97px 16.52px 0px rgba(0, 0, 0, 0.03), 4px 60px 30.07px 0px rgba(0, 0, 0, 0.06)",
            }}
          >
            {/* Inner Liquid Glass Surface */}
            <div
              className="relative w-full overflow-hidden rounded-[25px] sm:rounded-[29px] px-5 sm:px-6 py-3.5 sm:py-4 transition-all duration-300"
              style={{
                background:
                  isHovered || isOpen
                    ? "linear-gradient(150deg, rgb(247, 245, 240) 0%, rgb(255, 254, 251) 50.17%, rgb(238, 235, 228) 100%)"
                    : "linear-gradient(150deg, rgb(234, 231, 224) 0%, rgb(246, 244, 239) 50.17%, rgb(226, 222, 214) 100%)",
                boxShadow: isHovered
                  ? "inset 0px 1px 1.5px 0px rgba(255, 255, 255, 0.85), inset 0px -1px 1.5px 0px rgba(0, 0, 0, 0.08)"
                  : "inset 0px 1px 1.5px 0px rgba(0, 0, 0, 0.07), inset 0px -1px 1.5px 0px rgba(0, 0, 0, 0.07)",
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full min-h-[44px] items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
              >
                <span className="font-serif text-xl sm:text-[22px] font-medium leading-snug text-charcoal pr-2">
                  {item.question}
                </span>

                {/* Liquid Glass Plus/Close Toggle Pill */}
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200"
                  style={{
                    backgroundColor: isOpen
                      ? "rgba(255, 255, 255, 0.45)"
                      : isHovered
                      ? "rgba(255, 255, 255, 0.52)"
                      : "rgba(255, 255, 255, 0.28)",
                    boxShadow:
                      "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.75), 0px 4px 9px -6px rgba(25, 25, 30, 0.22)",
                  }}
                >
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[18px] w-[18px]"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={LIQUID_SPRING}
                  >
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="#20211F"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={
                      reduce ? { opacity: 1 } : { height: 0, opacity: 0 }
                    }
                    animate={
                      reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }
                    }
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={LIQUID_SPRING}
                    className="overflow-hidden"
                  >
                    <div className="pt-2 pb-2 pr-12 text-sm sm:text-[15px] leading-relaxed text-charcoal/80">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
