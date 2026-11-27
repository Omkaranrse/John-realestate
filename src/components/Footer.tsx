"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "./Logo";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const PUSH = 12e3;
const SIDE = 0.25;
const RIPPLE_SPEED = 1400;
const RIPPLE_KICK = 900;
const COMPACT_BELOW = 600;

interface FooterLinkItem {
  label: string;
  href: string | null;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Consultancy",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-john-real-estate-top-agent-thane/" },
      { label: "Services", href: "/services/" },
      { label: "Our Team", href: "/our-team/" },
      { label: "Contact", href: "/contact-john-real-estate-thane/" },
    ],
  },
  {
    title: "Properties",
    links: [
      { label: "All Properties", href: "/properties/" },
      { label: "New Projects", href: "/status/new-projects/" },
      { label: "Luxury Properties", href: "/label/luxury/" },
      { label: "Maharashtra", href: "/state/maharashtra/" },
      { label: "NRI Advisory", href: "/services/#nri-transactions" },
    ],
  },
  {
    title: "Advisory Desk",
    links: [
      ...siteConfig.phones.map((p) => ({
        label: p.label,
        href: p.tel,
        external: false,
      })),
      {
        label: siteConfig.email,
        href: `mailto:${siteConfig.email}`,
        external: false,
      },
      { label: siteConfig.workingHours, href: null },
      { label: `MahaRERA Reg: ${siteConfig.mahareraNumber}`, href: null },
    ],
  },
  {
    title: "Offices",
    links: siteConfig.offices.map((office) => ({
      label: `${office.name}: ${office.fullAddress}`,
      href: office.mapsUrl,
      external: true,
    })),
  },
];

function tierFor(width: number, two: number, one: number) {
  if (width < one) return "one" as const;
  if (width < two) return "two" as const;
  return "full" as const;
}

function useReduce() {
  const [reduce, setReduce] = useState<boolean | null>(null);
  useIsoLayoutEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      setReduce(true);
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduce;
}

function FooterAnchor({ link }: { link: FooterLinkItem }) {
  if (!link.href) {
    return <span className="fffp-plain">{link.label}</span>;
  }
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
        <span className="fffp-sr"> (opens in a new tab)</span>
      </a>
    );
  }
  if (link.href.startsWith("tel:") || link.href.startsWith("mailto:")) {
    return <a href={link.href}>{link.label}</a>;
  }
  return <Link href={link.href}>{link.label}</Link>;
}

export function Footer() {
  const wordmark = "JOHN REAL ESTATE";
  const letters = Array.from(wordmark);
  const reduce = useReduce();

  const [fitPx, setFitPx] = useState<number | null>(null);
  const [layout, setLayout] = useState<{
    tier: "one" | "two" | "full";
    compact: boolean;
  } | null>(null);

  const rootRef = useRef<HTMLElement | null>(null);
  const wmRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const letterEls = useRef<(HTMLSpanElement | null)[]>([]);
  const measureRef = useRef<(() => void) | null>(null);

  const physics = useRef({
    radius: 150,
    strength: 1,
    stiffness: 170,
    damping: 16,
    touchRipple: true,
    entryRise: true,
    riseDistance: 70,
    riseStagger: 0.04,
  });

  const active = reduce === false && letters.length > 0;
  const twoColBelow = 900;
  const oneColBelow = 480;

  const computeFit = () => {
    const wm = wmRef.current;
    const line = lineRef.current;
    if (!wm || !line) return null;
    const avail = wm.clientWidth;
    const natural = line.offsetWidth;
    const current = parseFloat(getComputedStyle(line).fontSize);
    if (!avail || !natural || !current) return null;
    return Math.max(
      16,
      Math.min(1200, Math.floor(((current * avail) / natural) * 0.992 * 10) / 10)
    );
  };

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let debounce: ReturnType<typeof setTimeout> | undefined;

    const syncLayout = () => {
      const w = root.clientWidth;
      const next = {
        tier: tierFor(w, twoColBelow, oneColBelow),
        compact: w < COMPACT_BELOW,
      };
      setLayout((cur) =>
        cur && cur.tier === next.tier && cur.compact === next.compact
          ? cur
          : next
      );
    };

    const syncFit = () => {
      setFitPx(computeFit());
    };

    syncLayout();
    syncFit();

    let lastRoot = root.clientWidth;
    let lastWm = wmRef.current ? wmRef.current.clientWidth : -1;

    const ro = new ResizeObserver(() => {
      const rw = root.clientWidth;
      const ww = wmRef.current ? wmRef.current.clientWidth : -1;
      if (Math.abs(rw - lastRoot) >= 0.5) {
        lastRoot = rw;
        syncLayout();
      }
      if (Math.abs(ww - lastWm) < 0.5) return;
      lastWm = ww;
      if (debounce) clearTimeout(debounce);
      debounce = setTimeout(() => {
        debounce = undefined;
        syncFit();
      }, 90);
    });

    ro.observe(root);
    if (wmRef.current) ro.observe(wmRef.current);

    return () => {
      ro.disconnect();
      if (debounce) clearTimeout(debounce);
    };
  }, []);

  useIsoLayoutEffect(() => {
    if (!active) {
      for (const el of letterEls.current) {
        if (el) {
          el.style.transform = "";
          el.style.willChange = "";
          el.style.opacity = "";
        }
      }
      return;
    }

    const root = rootRef.current;
    if (!root) return;
    const n = letters.length;
    const els = letterEls.current.slice(0, n);
    const x = new Float64Array(n);
    const y = new Float64Array(n);
    const vx = new Float64Array(n);
    const vy = new Float64Array(n);
    const cx = new Float64Array(n);
    const cy = new Float64Array(n);
    const hold = new Float64Array(n);
    const rising = new Uint8Array(n);
    const kickT = new Float64Array(n).fill(-1);
    const kickX = new Float64Array(n);
    const kickY = new Float64Array(n);

    let riseOff = 1;
    let riseLeft = 0;
    const wmEl = wmRef.current;

    const unclip = () => {
      if (wmEl) wmEl.style.clipPath = "";
    };

    let rootLeft = 0;
    let rootTop = 0;
    let rectStale = true;
    let px = 0;
    let py = 0;
    let inside = false;
    let raf = 0;
    let prev = 0;
    let running = false;
    let riseArmed = false;

    const readRect = () => {
      const r = root.getBoundingClientRect();
      rootLeft = r.left;
      rootTop = r.top;
      rectStale = false;
    };

    const measure = () => {
      for (let i = 0; i < n; i++) {
        const el = els[i];
        if (!el) continue;
        let left = 0;
        let top = 0;
        let node: HTMLElement | null = el;
        while (node && node !== root) {
          left += node.offsetLeft;
          top += node.offsetTop;
          const parent: Element | null = node.offsetParent;
          node =
            parent instanceof HTMLElement && root.contains(parent)
              ? parent
              : null;
        }
        cx[i] = left + el.offsetWidth / 2;
        cy[i] = top + el.offsetHeight / 2;
      }
      rectStale = true;
    };

    measureRef.current = measure;

    const write = (i: number, clear: boolean) => {
      const el = els[i];
      if (!el) return;
      if (clear) {
        el.style.transform = "";
        el.style.willChange = "";
        el.style.opacity = "";
        if (rising[i]) {
          rising[i] = 0;
          riseLeft--;
          if (riseLeft <= 0) unclip();
        }
        return;
      }
      el.style.transform = `translate3d(${x[i].toFixed(2)}px, ${y[i].toFixed(
        2
      )}px, 0)`;
      if (rising[i]) {
        const op =
          hold[i] > 0 ? 0 : Math.max(0, Math.min(1, 1 - y[i] / riseOff));
        if (op >= 0.999) {
          rising[i] = 0;
          el.style.opacity = "";
          riseLeft--;
          if (riseLeft <= 0) unclip();
        } else {
          el.style.opacity = op.toFixed(3);
        }
      }
    };

    const stop = (snap: boolean) => {
      running = false;
      raf = 0;
      for (let i = 0; i < n; i++) {
        if (snap) {
          x[i] = 0;
          y[i] = 0;
          vx[i] = 0;
          vy[i] = 0;
          write(i, true);
        } else {
          const el = els[i];
          if (el) el.style.willChange = "";
        }
      }
    };

    const tick = (now: number) => {
      const dt = prev ? Math.min((now - prev) / 1e3, 1 / 30) : 1 / 60;
      prev = now;
      const { radius, strength, stiffness: k, damping: c } = physics.current;
      const r = Math.max(1, radius);
      let maxX = 0;
      let maxV = 0;
      let maxA = 0;
      let pending = false;

      for (let i = 0; i < n; i++) {
        if (hold[i] > 0) {
          hold[i] -= dt;
          pending = true;
          continue;
        }
        if (kickT[i] >= 0) {
          kickT[i] -= dt;
          pending = true;
          if (kickT[i] < 0) {
            vx[i] += kickX[i];
            vy[i] += kickY[i];
          }
        }
        let fx = 0;
        let fy = 0;
        if (inside && strength > 0) {
          const dx = cx[i] + x[i] - px;
          const dy = cy[i] + y[i] - py;
          const d = Math.hypot(dx, dy);
          if (d < r) {
            const f = PUSH * strength * (1 - d / r);
            fx = d > 0.001 ? (dx / d) * f * SIDE : 0;
            fy = (dy > 0 ? 1 : -1) * f;
          }
        }
        const ax = -k * x[i] - c * vx[i] + fx;
        const ay = -k * y[i] - c * vy[i] + fy;
        vx[i] += ax * dt;
        vy[i] += ay * dt;
        x[i] += vx[i] * dt;
        y[i] += vy[i] * dt;
        maxX = Math.max(maxX, Math.abs(x[i]), Math.abs(y[i]));
        maxV = Math.max(maxV, Math.abs(vx[i]), Math.abs(vy[i]));
        maxA = Math.max(maxA, Math.abs(ax), Math.abs(ay));
        write(i, false);
      }

      if (!pending) {
        if (!inside && maxX < 0.05 && maxV < 0.05) return stop(true);
        if (inside && maxV < 0.05 && maxA < 1) return stop(false);
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      prev = 0;
      for (const el of els) if (el) el.style.willChange = "transform";
      raf = requestAnimationFrame(tick);
    };

    const onEnter = (e: PointerEvent) => {
      readRect();
      if (e.pointerType === "touch") return;
      px = e.clientX - rootLeft;
      py = e.clientY - rootTop;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (rectStale) readRect();
      px = e.clientX - rootLeft;
      py = e.clientY - rootTop;
      inside = true;
      start();
    };

    const onLeave = () => {
      if (!inside) return;
      inside = false;
      start();
    };

    const onWheel = () => {
      rectStale = true;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || !physics.current.touchRipple) return;
      readRect();
      const tx = e.clientX - rootLeft;
      const ty = e.clientY - rootTop;
      const reach = Math.max(1, physics.current.radius) * 4;
      const s = physics.current.strength;
      for (let i = 0; i < n; i++) {
        const dx = cx[i] - tx;
        const dy = cy[i] - ty;
        const d = Math.hypot(dx, dy);
        const fall = Math.max(0, 1 - d / reach);
        if (fall <= 0 || s <= 0) continue;
        const ux = d > 0.001 ? dx / d : 0;
        const uy = d > 0.001 ? dy / d : -1;
        kickT[i] = d / RIPPLE_SPEED;
        kickX[i] = ux * RIPPLE_KICK * s * fall * SIDE;
        kickY[i] = (uy > 0 ? 1 : -1) * RIPPLE_KICK * s * fall;
      }
      start();
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(root);

    let io: IntersectionObserver | null = null;
    if (physics.current.entryRise && wmEl) {
      riseArmed = true;
      const lineEl = lineRef.current;
      const fs = lineEl ? parseFloat(getComputedStyle(lineEl).fontSize) : 0;
      riseOff = Math.max(
        12,
        (fs || 120) * (Math.max(0, physics.current.riseDistance) / 100)
      );
      const stagger = Math.max(0, physics.current.riseStagger);
      wmEl.style.clipPath = `inset(-100% -50% ${-Math.min(
        28,
        Math.round((fs || 120) * 0.11)
      )}px -50%)`;
      riseLeft = n;
      for (let i = 0; i < n; i++) {
        y[i] = riseOff;
        hold[i] = i * stagger;
        rising[i] = 1;
        write(i, false);
      }
      io = new IntersectionObserver(
        (entries) => {
          if (!riseArmed || !entries.some((en) => en.isIntersecting)) return;
          riseArmed = false;
          if (io) {
            io.disconnect();
            io = null;
          }
          start();
        },
        { threshold: 0.35 }
      );
      io.observe(wmEl);
    }

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("wheel", onWheel);
      ro.disconnect();
      if (io) io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      measureRef.current = null;
      unclip();
      for (const el of els) {
        if (el) {
          el.style.transform = "";
          el.style.willChange = "";
          el.style.opacity = "";
        }
      }
    };
  }, [active, letters.length]);

  useIsoLayoutEffect(() => {
    if (measureRef.current) measureRef.current();
  }, [fitPx, layout]);

  const vars: Record<string, string> = {
    "--fffp-bg": "#20221F",
    "--fffp-text": "#F7F6F2",
    "--fffp-muted": "#A3A096",
    "--fffp-accent": "#A88B63",
    "--fffp-divider": "rgba(255, 255, 255, 0.12)",
    "--fffp-wm": "#F7F6F2",
    "--fffp-pad": "56px",
    "--fffp-size": "15px",
    "--fffp-chars": String(Math.max(1, letters.length)),
    "--fffp-n": String(FOOTER_COLUMNS.length),
    "--fffp-n2": String(Math.min(2, FOOTER_COLUMNS.length)),
  };
  if (fitPx !== null) {
    vars["--fffp-wm-fs"] = `${fitPx}px`;
  }

  const className = `fffp-root fffp-left ${
    layout
      ? `fffp-t-${layout.tier}${layout.compact ? " fffp-compact" : ""}`
      : "fffp-auto"
  }`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={rootRef}
      className={className}
      style={vars as React.CSSProperties}
    >
      <div className="fffp-in">
        {/* Top Brand Intro Row */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="space-y-4 max-w-xl">
            <BrandLogo variant="light" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-ivory/75">
              {siteConfig.shortFooterDescription}
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 border border-white/15 px-4 py-2.5 text-xs text-ivory/90 self-start lg:self-end">
            <ShieldCheck className="h-4 w-4 text-bronze shrink-0" />
            <span>MahaRERA Reg No: {siteConfig.mahareraNumber}</span>
          </div>
        </div>

        {/* Navigation & Office Columns */}
        <div className="fffp-cols">
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} className="fffp-col" aria-label={col.title}>
              <h2 className="fffp-h">{col.title}</h2>
              <ul className="fffp-list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterAnchor link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="fffp-rule" aria-hidden="true" />

        {/* Interactive Spring-Physics Wordmark (FooterField) */}
        <div className="fffp-wm" ref={wmRef}>
          <span className="fffp-sr">{wordmark}</span>
          <span
            className="fffp-wm-line font-serif"
            aria-hidden="true"
            ref={lineRef}
            style={{ fontWeight: 500 }}
          >
            {letters.map((ch, i) => (
              <span
                key={i}
                className="fffp-l"
                ref={(el) => {
                  letterEls.current[i] = el;
                }}
              >
                {ch}
              </span>
            ))}
          </span>
        </div>

        {/* Bottom Copyright, Legal, Socials & Back to Top */}
        <div className="fffp-bottom">
          <p className="fffp-copy">{siteConfig.copyright}</p>

          <div className="fffp-end">
            <nav aria-label="Legal links">
              <ul className="fffp-socials">
                <li>
                  <Link href="/privacy/">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions/">
                    Terms and Conditions
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Social links">
              <ul className="fffp-socials">
                {siteConfig.social.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.name}
                      <span className="fffp-sr"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              className="fffp-top"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
