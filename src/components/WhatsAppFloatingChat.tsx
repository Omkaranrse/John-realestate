"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { teamMembers } from "@/data/team";
import { siteConfig } from "@/data/site";

export interface WhatsAppAdvisorMember {
  name: string;
  role: string;
  phone: string;
  avatar?: string;
  message?: string;
  isOnline?: boolean;
  useSchedule?: boolean;
  startHour?: number;
  endHour?: number;
  workDays?: "everyday" | "weekdays";
}

export interface WhatsAppFloatingChatProps {
  members?: WhatsAppAdvisorMember[];
  headerTitle?: string;
  headerSubtitle?: string;
  responseText?: string;
  defaultMessage?: string;
  timezone?: string;
  accentColor?: string;
  headerBackground?: string;
  bodyBackground?: string;
  offlineColor?: string;
  buttonSize?: number;
  popupWidth?: number;
  popupRadius?: number;
  showLabel?: boolean;
  labelText?: string;
  animationType?: "none" | "pulse" | "focus" | "satellite";
}

const DEFAULT_ADVISORS: WhatsAppAdvisorMember[] = teamMembers
  .filter((m) => Boolean(m.phone))
  .map((m) => ({
    name: m.name,
    role: m.designation,
    phone: m.phone!,
    avatar: m.image,
    message: `Hello ${m.name}, I would like to connect with John Real Estate regarding a property inquiry.`,
    useSchedule: true,
    startHour: 10,
    endHour: 19,
    workDays: "everyday" as const,
  }));

function WhatsAppIcon({ size = 28, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 478.165 478.165"
      width={size}
      height={size}
      fill={color}
      aria-hidden="true"
    >
      <path d="M478.165 232.946c0 128.567-105.057 232.966-234.679 232.966-41.102 0-79.814-10.599-113.445-28.969L0 478.165l42.437-125.04c-21.438-35.065-33.77-76.207-33.77-120.159C8.667 104.34 113.763 0 243.485 0c129.623 0 234.68 104.34 234.68 232.946zM243.485 37.098c-108.802 0-197.422 87.803-197.422 195.868 0 42.915 13.986 82.603 37.576 114.879l-24.586 72.542 75.849-23.968c31.121 20.481 68.457 32.296 108.583 32.296 108.723 0 197.323-87.843 197.323-195.908 0-107.886-88.6-195.709-197.323-195.709zM361.931 286.62c-1.395-2.331-5.22-3.746-10.898-6.814-5.917-2.849-34.089-16.497-39.508-18.37-5.16-1.913-8.986-2.849-12.811 2.829-4.005 5.638-14.903 18.629-18.23 22.354-3.546 3.785-6.854 4.264-12.552 1.435-5.618-2.809-24.267-8.866-46.203-28.391-17.055-15.042-28.67-33.711-31.997-39.508-3.427-5.758-.398-8.826 2.471-11.635 2.69-2.59 5.778-6.734 8.627-10.041 2.969-3.287 3.905-5.638 5.798-9.424 1.913-3.905.936-7.192-.478-10.141-1.415-2.849-13.01-30.881-17.752-42.337-4.841-11.416-9.543-9.523-12.871-9.523-3.467 0-7.212-.478-11.117-.478-3.785 0-10.041 1.395-15.381 7.192-5.2 5.658-20.123 19.465-20.123 47.597 0 28.052 20.601 55.308 23.55 59.053 2.869 3.785 39.747 63.197 98.303 86.07 58.476 22.872 58.476 15.321 69.115 14.365 10.38-.956 34.069-13.867 38.811-27.096 4.66-13.45 4.66-24.766 3.246-27.137z" />
    </svg>
  );
}

function CloseIcon({ size = 14, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14 14"
      aria-hidden="true"
    >
      <path
        d="m8.659 6.998 5-5a1.177 1.177 0 0 0 0-1.657 1.177 1.177 0 0 0-1.657 0l-5 5-5-5A1.172 1.172 0 0 0 .345 1.998l5 5-5 5a1.172 1.172 0 0 0 0 1.657 1.177 1.177 0 0 0 1.657 0l5-5 5 5a1.177 1.177 0 0 0 1.657 0 1.177 1.177 0 0 0 0-1.657l-5-5Z"
        fill={color}
      />
    </svg>
  );
}

function DefaultAvatar({ size = 44, name = "" }: { size?: number; name?: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #25D366 0%, #1B9E4B 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.36,
        fontWeight: 700,
        color: "#fff",
        flexShrink: 0,
        letterSpacing: "0.5px",
      }}
    >
      {initials}
    </div>
  );
}

function getBusinessTime(timezone: string): { hour: number; day: number } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "numeric",
      hour12: false,
      weekday: "short",
    }).formatToParts(now);

    const hourVal = parseInt(parts.find((p) => p.type === "hour")?.value ?? "12", 10);
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    return {
      hour: hourVal === 24 ? 0 : hourVal,
      day: dayMap[weekday] ?? 1,
    };
  } catch {
    const now = new Date();
    return { hour: now.getHours(), day: now.getDay() };
  }
}

function isWithinHourRange(start: number, end: number, current: number): boolean {
  if (start <= end) return current >= start && current < end;
  return current >= start || current < end;
}

function resolveScheduleOnline(
  member: WhatsAppAdvisorMember,
  currentHour: number,
  currentDay: number
): boolean {
  const preset = member.workDays ?? "everyday";
  const workingDays = preset === "weekdays" ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6];
  if (!workingDays.includes(currentDay)) return false;
  return isWithinHourRange(member.startHour ?? 10, member.endHour ?? 19, currentHour);
}

function formatWhatsAppUrl(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const encoded = encodeURIComponent(text.trim());
  return `https://wa.me/${normalized}${encoded ? `?text=${encoded}` : ""}`;
}

interface ResolvedAdvisor extends WhatsAppAdvisorMember {
  resolvedOnline: boolean;
  resolvedStatusText: string;
}

function MemberRow({
  member,
  index,
  accentColor,
  offlineColor,
  defaultMessage,
}: {
  member: ResolvedAdvisor;
  index: number;
  accentColor: string;
  offlineColor: string;
  defaultMessage: string;
}) {
  const rawMessage = member.message?.trim() ? member.message : defaultMessage;
  const href = formatWhatsAppUrl(member.phone, rawMessage);
  const isOnline = member.resolvedOnline;
  const avatarSize = 44;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 + index * 0.07, duration: 0.28, ease: "easeOut" }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        background: "#FFFFFF",
        borderRadius: 10,
        border: "1px solid rgba(32, 33, 31, 0.07)",
        borderBottom: `3px solid ${isOnline ? accentColor : "#D4D8DD"}`,
        textDecoration: "none",
        cursor: "pointer",
        boxShadow: "0 2px 6px rgba(32, 33, 31, 0.04)",
      }}
      whileHover={{ y: -2, boxShadow: "0 8px 20px rgba(32, 33, 31, 0.08)" }}
    >
      {member.avatar ? (
        <div
          style={{ width: avatarSize, height: avatarSize }}
          className="relative rounded-full overflow-hidden shrink-0 bg-stone border border-hairline"
        >
          <Image
            src={member.avatar}
            alt={member.name}
            fill
            sizes="44px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <DefaultAvatar size={avatarSize} name={member.name} />
      )}

      <div className="flex-1 min-w-0">
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            marginBottom: 3,
            padding: "2px 8px 2px 6px",
            borderRadius: 20,
            background: isOnline
              ? "rgba(0, 210, 120, 0.1)"
              : "rgba(168, 139, 99, 0.14)",
          }}
        >
          <div style={{ position: "relative", width: 6, height: 6, flexShrink: 0 }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: isOnline ? "#00D278" : offlineColor,
              }}
            />
            {isOnline && (
              <motion.div
                animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 0.3,
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  border: "1.5px solid #00D278",
                  background: "transparent",
                  boxSizing: "border-box",
                  pointerEvents: "none",
                }}
              />
            )}
          </div>
          <span
            style={{
              fontSize: "9.5px",
              color: isOnline ? "#059E5B" : offlineColor,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: "0.04em",
            }}
          >
            {member.resolvedStatusText}
          </span>
        </div>

        <div className="font-sans text-[13.5px] font-semibold leading-tight text-charcoal truncate">
          {member.name}
        </div>
        <div className="font-sans text-[11px] leading-tight text-muted pt-0.5 truncate">
          {member.role}
        </div>
      </div>

      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: accentColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <WhatsAppIcon size={16} color="#fff" />
      </div>
    </motion.a>
  );
}

export function WhatsAppFloatingChat({
  members = DEFAULT_ADVISORS,
  headerTitle = "Speak With an Advisor",
  headerSubtitle = "Select a John Real Estate advisor to start a WhatsApp conversation.",
  responseText = `Working Hours: ${siteConfig.workingHours} · Typically replies promptly`,
  defaultMessage = "Hello John Real Estate, I would like advisory assistance regarding a property in Thane.",
  timezone = "Asia/Kolkata",
  accentColor = "#25D366",
  headerBackground = "#20221F",
  bodyBackground = "#F7F6F2",
  offlineColor = "#A88B63",
  buttonSize = 56,
  popupWidth = 356,
  popupRadius = 12,
  showLabel = true,
  labelText = "Chat on WhatsApp",
  animationType = "focus",
}: WhatsAppFloatingChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [businessTime, setBusinessTime] = useState<{ hour: number; day: number }>({
    hour: 12,
    day: 1,
  });
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Sync business timezone after mount so SSR/CSR hydration stays identical
  useEffect(() => {
    setBusinessTime(getBusinessTime(timezone));
    const interval = setInterval(() => {
      setBusinessTime(getBusinessTime(timezone));
    }, 60_000);
    return () => clearInterval(interval);
  }, [timezone]);

  // Close popup on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const togglePopup = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const resolvedMembers = useMemo<ResolvedAdvisor[]>(() => {
    return members
      .map((member) => {
        const isOnline = member.useSchedule
          ? resolveScheduleOnline(member, businessTime.hour, businessTime.day)
          : member.isOnline !== false;

        return {
          ...member,
          resolvedOnline: isOnline,
          resolvedStatusText: isOnline ? "Online" : "Available via Message",
        };
      })
      .sort((a, b) => {
        if (a.resolvedOnline === b.resolvedOnline) return 0;
        return a.resolvedOnline ? -1 : 1;
      });
  }, [members, businessTime]);

  if (!members.length) return null;

  const shouldAnimate = !isOpen && !isHovering;
  const showFocusRing = shouldAnimate && animationType === "focus";
  const satelliteRingSize = buttonSize + 14;

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex flex-col items-end"
    >
      {/* Expandable WhatsApp Advisor Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            role="dialog"
            aria-label="WhatsApp Property Advisory"
            style={{
              position: "absolute",
              bottom: buttonSize + 14,
              right: 0,
              width: popupWidth,
              maxWidth: "calc(100vw - 32px)",
              borderRadius: popupRadius,
              overflow: "hidden",
              border: "1px solid rgba(32, 33, 31, 0.12)",
              boxShadow:
                "0 18px 40px rgba(32, 33, 31, 0.22), 0 4px 12px rgba(32, 33, 31, 0.1)",
            }}
          >
            {/* Header */}
            <div
              style={{
                background: headerBackground,
                color: "#FFFFFF",
                padding: "18px 20px",
                borderBottom: "1px solid rgba(168, 139, 99, 0.3)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  style={{ background: accentColor }}
                  className="h-9 w-9 rounded-full flex items-center justify-center shrink-0"
                >
                  <WhatsAppIcon size={19} color="#FFFFFF" />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-xl font-medium leading-tight text-white">
                    {headerTitle}
                  </div>
                  <div className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-light mt-0.5">
                    {siteConfig.name} · Thane
                  </div>
                </div>
              </div>
              <p className="font-sans text-xs leading-relaxed text-ivory/80 mt-2.5 mb-0">
                {headerSubtitle}
              </p>
            </div>

            {/* Advisor Rows Body */}
            <div
              style={{
                background: bodyBackground,
                maxHeight: "min(56vh, 420px)",
                overflowY: "auto",
              }}
              className="p-3.5 sm:p-4"
            >
              {responseText && (
                <div className="font-sans text-[11px] leading-snug text-muted pb-3 px-0.5">
                  {responseText}
                </div>
              )}

              <div className="flex flex-col gap-2.5">
                {resolvedMembers.map((member, idx) => (
                  <MemberRow
                    key={member.name}
                    member={member}
                    index={idx}
                    accentColor={accentColor}
                    offlineColor={offlineColor}
                    defaultMessage={defaultMessage}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill & Circular Floating Action Button */}
      <div className="flex items-center gap-2.5">
        {showLabel && !isOpen && (
          <motion.button
            type="button"
            onClick={togglePopup}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ y: -1 }}
            className="hidden sm:inline-flex items-center gap-2 bg-white border border-hairline text-charcoal px-3.5 py-2 rounded-full shadow-[0_6px_18px_rgba(32,33,31,0.12)] font-sans text-xs font-medium hover:border-bronze transition-colors cursor-pointer"
          >
            <span
              style={{ background: accentColor }}
              className="h-2 w-2 rounded-full shrink-0"
            />
            <span>{labelText}</span>
          </motion.button>
        )}

        <div
          className="relative inline-flex"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <AnimatePresence>
            {animationType === "satellite" && shouldAnimate && (
              <>
                <motion.div
                  key="satellite-ring-1"
                  initial={{ opacity: 0.4 }}
                  animate={{ rotate: 360, opacity: 0.4 }}
                  exit={{ opacity: 0, transition: { duration: 0.4 } }}
                  transition={{ rotate: { duration: 5, repeat: Infinity, ease: "linear" } }}
                  style={{
                    position: "absolute",
                    width: satelliteRingSize,
                    height: satelliteRingSize,
                    left: "50%",
                    top: "50%",
                    marginLeft: -(satelliteRingSize / 2),
                    marginTop: -(satelliteRingSize / 2),
                    borderRadius: "50%",
                    borderWidth: 5,
                    borderStyle: "solid",
                    borderTopColor: accentColor,
                    borderBottomColor: accentColor,
                    borderLeftColor: "transparent",
                    borderRightColor: "transparent",
                    pointerEvents: "none",
                    zIndex: -1,
                  }}
                />
                <motion.div
                  key="satellite-ring-2"
                  initial={{ opacity: 0.4 }}
                  animate={{ rotate: -360, opacity: 0.4 }}
                  exit={{ opacity: 0, transition: { duration: 0.4 } }}
                  transition={{ rotate: { duration: 2, repeat: Infinity, ease: "linear" } }}
                  style={{
                    position: "absolute",
                    width: satelliteRingSize,
                    height: satelliteRingSize,
                    left: "50%",
                    top: "50%",
                    marginLeft: -(satelliteRingSize / 2),
                    marginTop: -(satelliteRingSize / 2),
                    borderRadius: "50%",
                    borderWidth: 5,
                    borderStyle: "solid",
                    borderTopColor: accentColor,
                    borderBottomColor: accentColor,
                    borderLeftColor: "transparent",
                    borderRightColor: "transparent",
                    pointerEvents: "none",
                    zIndex: -1,
                  }}
                />
              </>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showFocusRing && (
              <motion.div
                key="focus-ring"
                animate={{ scale: [1, 1.55], opacity: [0.38, 0] }}
                exit={{ opacity: 0, scale: 1, transition: { duration: 0.3 } }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 0.3,
                }}
                style={{
                  position: "absolute",
                  width: buttonSize,
                  height: buttonSize,
                  borderRadius: "50%",
                  border: `5px solid ${accentColor}`,
                  background: "transparent",
                  pointerEvents: "none",
                  zIndex: -1,
                }}
              />
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={togglePopup}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.06 }}
            animate={
              shouldAnimate && animationType === "pulse"
                ? { scale: [1, 1.12, 1] }
                : undefined
            }
            transition={
              shouldAnimate && animationType === "pulse"
                ? { duration: 0.9, ease: "easeInOut", repeat: Infinity }
                : undefined
            }
            aria-label={isOpen ? "Close WhatsApp advisor menu" : "Open WhatsApp chat"}
            aria-expanded={isOpen}
            style={{
              width: buttonSize,
              height: buttonSize,
              borderRadius: "50%",
              background: isOpen ? "#20221F" : accentColor,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 22px rgba(32, 33, 31, 0.24)",
              position: "relative",
              padding: 0,
              outline: "none",
              transition: "background-color 0.25s ease",
            }}
          >
            <motion.div
              animate={{
                opacity: isOpen ? 0 : 1,
                scale: isOpen ? 0 : 1,
                rotate: isOpen ? 180 : 0,
              }}
              transition={{ duration: 0.28 }}
              style={{
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <WhatsAppIcon size={buttonSize * 0.52} color="#FFFFFF" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: isOpen ? 1 : 0,
                scale: isOpen ? 1 : 0,
                rotate: isOpen ? 0 : -180,
              }}
              transition={{ duration: 0.28 }}
              style={{
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CloseIcon size={buttonSize * 0.25} color="#FFFFFF" />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
