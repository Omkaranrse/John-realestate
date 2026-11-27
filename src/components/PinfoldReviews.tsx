"use client";

import * as React from "react";
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import type { PinfoldNoteItem } from "@/data/reviews";

export interface PinfoldBoardOptions {
  fill?: string;
  texture?: boolean;
  grain?: string;
  grainSize?: number;
  radius?: number;
  inset?: number;
  frameWidth?: number;
  frameColor?: string;
}

export interface PinfoldHeadingOptions {
  show?: boolean;
  title?: string;
  subtitle?: string;
  paper?: string;
  titleColor?: string;
  subtitleColor?: string;
  lean?: number;
}

export interface PinfoldSpreadOptions {
  columns?: number;
  noteSize?: number;
  scatter?: number;
  lean?: number;
  headroom?: number;
  seed?: number;
}

export interface PinfoldPaperOptions {
  ink?: string;
  roleInk?: string;
  padding?: number;
  avatar?: number;
  depth?: number;
  corner?: number;
  finish?: "soft" | "paper";
  tooth?: number;
  fibers?: boolean;
  curl?: boolean;
}

export interface PinfoldFastenersOptions {
  kind?: "pin" | "ball" | "tack" | "tape" | "none";
  size?: number;
  first?: string;
  second?: string;
  third?: string;
  tape?: string;
}

export interface PinfoldPlayOptions {
  draggable?: boolean;
  swing?: boolean;
  lift?: boolean;
  entrance?: boolean;
  stagger?: number;
  tools?: boolean;
  shuffleText?: string;
  tidyText?: string;
  toolPaper?: string;
  toolInk?: string;
}

export interface PinfoldReviewsProps {
  notes: PinfoldNoteItem[];
  board?: PinfoldBoardOptions;
  heading?: PinfoldHeadingOptions;
  spread?: PinfoldSpreadOptions;
  paper?: PinfoldPaperOptions;
  fasteners?: PinfoldFastenersOptions;
  play?: PinfoldPlayOptions;
  className?: string;
}

const DEFAULT_BOARD: Required<PinfoldBoardOptions> = {
  fill: "#EFEEE9",
  texture: true,
  grain: "rgba(32, 33, 31, 0.065)",
  grainSize: 7,
  radius: 4,
  inset: 28,
  frameWidth: 1,
  frameColor: "rgba(32, 33, 31, 0.1)",
};

const DEFAULT_HEADING: Required<PinfoldHeadingOptions> = {
  show: true,
  title: "Public Ratings & Standing",
  subtitle: "Drag notes around · Click Shuffle or Tidy",
  paper: "#FFFFFF",
  titleColor: "#20211F",
  subtitleColor: "#77766F",
  lean: -1.75,
};

const DEFAULT_SPREAD: Required<PinfoldSpreadOptions> = {
  columns: 3,
  noteSize: 256,
  scatter: 42,
  lean: 5.5,
  headroom: 112,
  seed: 4,
};

const DEFAULT_PAPER: Required<PinfoldPaperOptions> = {
  ink: "#20211F",
  roleInk: "#77766F",
  padding: 20,
  avatar: 30,
  depth: 52,
  corner: 8,
  finish: "paper",
  tooth: 38,
  fibers: true,
  curl: true,
};

const DEFAULT_FASTENERS: Required<PinfoldFastenersOptions> = {
  kind: "pin",
  size: 24,
  first: "#A88B63",
  second: "#2C2E2B",
  third: "#7A7367",
  tape: "rgba(255, 255, 255, 0.55)",
};

const DEFAULT_PLAY: Required<PinfoldPlayOptions> = {
  draggable: true,
  swing: true,
  lift: true,
  entrance: true,
  stagger: 0.07,
  tools: true,
  shuffleText: "Shuffle",
  tidyText: "Tidy",
  toolPaper: "#FFFFFF",
  toolInk: "#20211F",
};

const HAND_FONT =
  "'Comic Sans MS', 'Chalkboard SE', 'Segoe Print', cursive";

const TAPE_EDGE =
  "polygon(3% 0, 97% 0, 100% 20%, 97% 40%, 100% 60%, 97% 80%, 100% 100%, 3% 100%, 0 80%, 3% 60%, 0 40%, 3% 20%)";

const tileCache: Record<string, string> = {};

function r2(v: number): number {
  return Math.round(v * 100) / 100;
}

function r3(v: number): number {
  return Math.round(v * 1000) / 1000;
}

function px(v: number): string {
  const rounded = r2(v);
  return rounded === 0 ? "0px" : `${rounded}px`;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function grain(seed: number, i: number, k: number): number {
  let t = (seed * 374761393 + i * 668265263 + k * 1442695041) >>> 0;
  t = Math.imul(t ^ (t >>> 13), 1274126177);
  t ^= t >>> 16;
  t = Math.imul(t ^ (t >>> 7), 2246822519);
  return ((t ^ (t >>> 15)) >>> 0) / 4294967295;
}

interface ScatterSpot {
  left: number;
  top: number;
  turn: number;
}

function scatterSpots(
  count: number,
  columns: number,
  scatter: number,
  lean: number,
  seed: number
): ScatterSpot[] {
  const cols = Math.max(1, Math.min(columns, count || 1));
  const rows = Math.max(1, Math.ceil(count / cols));
  const loose = Math.max(0, Math.min(100, scatter)) / 100;
  const spots: ScatterSpot[] = [];

  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, count - row * cols);
    const slot = (i % cols) + (cols - inRow) / 2;
    const jx = (grain(seed, i, 1) * 2 - 1) * 0.18 * loose;
    const jy = (grain(seed, i, 2) * 2 - 1) * 0.22 * loose;
    const turn = r2((grain(seed, i, 3) * 2 - 1) * lean);

    spots.push({
      left: r3(((slot + 0.5 + jx) / cols) * 100),
      top: r3(((row + 0.5 + jy) / rows) * 100),
      turn,
    });
  }

  return spots;
}

function noteFrame(
  shape: PinfoldNoteItem["shape"],
  size: number,
  isSingleColumn: boolean
): { w: number; h: number } {
  if (isSingleColumn) {
    return { w: Math.round(Math.min(size, 320)), h: 272 };
  }
  if (shape === "tall") return { w: Math.round(size * 0.94), h: Math.round(size * 1.14) };
  if (shape === "wide") return { w: Math.round(size * 1.16), h: Math.round(size * 0.96) };
  return { w: Math.round(size), h: Math.round(size * 1.02) };
}

function noiseTile(
  key: string,
  size: number,
  freq: string,
  octaves: number,
  seed: number,
  rgb: string,
  slope: number,
  shift: number,
  kind = "fractalNoise"
): string {
  const id = `${kind}|${key}|${size}|${freq}|${octaves}|${seed}|${rgb}|${slope.toFixed(
    3
  )}|${shift.toFixed(3)}`;
  if (tileCache[id]) return tileCache[id];

  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>` +
    `<filter id='t' x='0' y='0' width='100%' height='100%'>` +
    `<feTurbulence type='${kind}' baseFrequency='${freq}' numOctaves='${octaves}' seed='${seed}' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 ${slope.toFixed(
      3
    )} ${shift.toFixed(3)}'/>` +
    `</filter><rect width='100%' height='100%' filter='url(#t)'/></svg>`;

  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  tileCache[id] = url;
  return url;
}

function paperSurface(
  color: string,
  paper: Required<PinfoldPaperOptions>
): React.CSSProperties {
  const tooth = clamp01(paper.tooth / 100);
  const layers = [
    "linear-gradient(172deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0) 52%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.06) 100%)",
    "radial-gradient(130% 90% at 100% 100%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0) 38%)",
    "radial-gradient(90% 60% at 0% 100%, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0) 40%)",
  ];
  const sizes = ["100% 100%", "100% 100%", "100% 100%"];

  if (tooth > 0) {
    layers.push(noiseTile("tooth", 150, "0.9", 4, 3, "0", 1.1 * tooth, -0.5 * tooth));
    sizes.push("150px 150px");
    layers.push(
      noiseTile("fleck", 170, "1.3", 2, 9, "1", 1.3 * tooth, -0.68 * tooth)
    );
    sizes.push("170px 170px");
    layers.push(
      noiseTile("cloud", 360, "0.018", 4, 33, "0", 0.42 * tooth, -0.15 * tooth)
    );
    sizes.push("360px 360px");
    if (paper.fibers) {
      layers.push(
        noiseTile(
          "fibre",
          300,
          "0.03",
          3,
          21,
          "0",
          1.4 * tooth,
          -0.92 * tooth,
          "turbulence"
        )
      );
      sizes.push("300px 300px");
    }
  }

  return {
    backgroundColor: color,
    backgroundImage: layers.join(", "),
    backgroundSize: sizes.join(", "),
  };
}

function softSurface(color: string): React.CSSProperties {
  return {
    backgroundColor: color,
    backgroundImage:
      "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.16) 34%, rgba(255,255,255,0) 62%), radial-gradient(120% 70% at 0% 0%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 55%), linear-gradient(0deg, rgba(0,0,0,0.035) 0%, rgba(0,0,0,0) 40%)",
    backgroundSize: "100% 100%",
  };
}

function paperEdges(depth: number, curl: boolean, raised: boolean): string {
  const s = Math.max(0, depth) / 55;
  const k = raised ? 2 : 1;
  const inner =
    "inset 0 0 0 0.5px rgba(32,33,31,0.08), inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -14px 20px -16px rgba(0,0,0,0.14)";
  if (curl) {
    return `${inner}, 0 1px 1.5px rgba(0,0,0,${r3(
      Math.min(0.28, 0.18 * s)
    )}), 0 ${r2(3 * k)}px ${r2(6 * k)}px rgba(0,0,0,${r3(
      Math.min(0.2, 0.09 * s)
    )})`;
  }
  return `${inner}, 0 ${r2(14 * s * k)}px ${r2(22 * s * k)}px rgba(0,0,0,${r3(
    Math.min(0.45, 0.24 * s)
  )}), 0 2px 3px rgba(0,0,0,${r3(Math.min(0.28, 0.13 * s))})`;
}

function softShadow(depth: number, raised: boolean): string {
  const s = Math.max(0, depth) / 55;
  const k = raised ? 1.7 : 1;
  return `inset 0 1px 0 rgba(255,255,255,0.8), inset 0 0 0 1px rgba(255,255,255,0.4), inset 0 -1px 0 rgba(0,0,0,0.04), 0 1px 2px rgba(24,22,40,${r3(
    Math.min(0.2, 0.06 * s)
  )}), 0 ${r2(8 * k)}px ${r2(18 * k)}px -6px rgba(24,22,40,${r3(
    Math.min(0.4, 0.16 * s)
  )}), 0 ${r2(26 * k)}px ${r2(44 * k)}px -18px rgba(24,22,40,${r3(
    Math.min(0.5, 0.24 * s)
  )})`;
}

function cardFill(
  color: string,
  paper: Required<PinfoldPaperOptions>
): React.CSSProperties {
  return paper.finish === "paper" ? paperSurface(color, paper) : softSurface(color);
}

function cardShadow(
  paper: Required<PinfoldPaperOptions>,
  raised: boolean
): string {
  return paper.finish === "paper"
    ? paperEdges(paper.depth, paper.curl, raised)
    : softShadow(paper.depth, raised);
}

function curlOn(paper: Required<PinfoldPaperOptions>): boolean {
  return paper.finish === "paper" && !!paper.curl;
}

function liftedCorner(
  side: "left" | "right",
  depth: number,
  raised: boolean
): React.CSSProperties {
  const s = Math.max(0, depth) / 55;
  const k = raised ? 1.8 : 1;
  const flip = side === "left" ? -1 : 1;
  return {
    position: "absolute",
    bottom: "9px",
    [side]: "7px",
    width: "46%",
    height: "26%",
    borderRadius: "4px",
    boxShadow: `0 ${r2(15 * s * k)}px ${r2(13 * s * k)}px rgba(0,0,0,${r3(
      Math.min(0.46, 0.3 * s)
    )})`,
    transform: `rotate(${r2(3.6 * flip)}deg) skewX(${r2(7 * flip)}deg)`,
    pointerEvents: "none",
  };
}

function hasPin(kind: Required<PinfoldFastenersOptions>["kind"]): boolean {
  return kind === "pin" || kind === "ball" || kind === "tack";
}

function pinAnchor(
  kind: Required<PinfoldFastenersOptions>["kind"],
  size: number
): number {
  if (kind === "ball") return r2(size * 0.95);
  if (kind === "tack") return r2(size * 0.62);
  return r2(size * 0.78);
}

function topRoomFor(
  fasteners: Required<PinfoldFastenersOptions>,
  padding: number
): number {
  if (hasPin(fasteners.kind)) {
    return r2(pinAnchor(fasteners.kind, fasteners.size) + fasteners.size * 0.55);
  }
  if (fasteners.kind === "tape") return padding + 10;
  return padding;
}

function pinParts(
  kind: Required<PinfoldFastenersOptions>["kind"],
  color: string,
  size: number
): React.CSSProperties[] {
  const S = size;
  const disc = (cx: number, cy: number, d: number): React.CSSProperties => ({
    position: "absolute",
    left: px(cx - d / 2),
    top: px(cy - d / 2),
    width: px(d),
    height: px(d),
    borderRadius: "50%",
  });

  const hole: React.CSSProperties = {
    ...disc(0, 0, 5),
    background:
      "radial-gradient(circle, rgba(0,0,0,0.52) 0, rgba(0,0,0,0.16) 45%, rgba(0,0,0,0) 72%)",
  };

  if (kind === "ball") {
    const cx = -S * 0.16;
    const cy = -S * 0.58;
    const len = r2(Math.hypot(cx, cy));
    const ang = r2((Math.atan2(cy, cx) * 180) / Math.PI);
    const sx = S * 0.44;
    const sy = S * 0.32;
    const slen = r2(Math.hypot(sx, sy));
    const sang = r2((Math.atan2(sy, sx) * 180) / Math.PI);
    return [
      hole,
      {
        position: "absolute",
        left: "0px",
        top: "-0.75px",
        width: px(slen),
        height: "1.5px",
        transformOrigin: "0 50%",
        transform: `rotate(${sang}deg)`,
        background: "linear-gradient(90deg, rgba(0,0,0,0.32), rgba(0,0,0,0.08))",
        borderRadius: "1px",
      },
      {
        ...disc(sx, sy, S * 0.95),
        transform: "scaleY(0.62) rotate(18deg)",
        background:
          "radial-gradient(closest-side, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.16) 50%, rgba(0,0,0,0) 100%)",
      },
      {
        position: "absolute",
        left: "0px",
        top: "-1px",
        width: px(len),
        height: "2px",
        transformOrigin: "0 50%",
        transform: `rotate(${ang}deg)`,
        background:
          "linear-gradient(180deg, #FDFDFD 0%, #B9BCC2 45%, #6E7178 100%)",
        borderRadius: "1px",
      },
      {
        ...disc(cx, cy, S * 0.84),
        background: `radial-gradient(circle at 33% 28%, rgba(255,255,255,0.95) 0, rgba(255,255,255,0.4) 12%, rgba(255,255,255,0) 30%), radial-gradient(circle at 62% 70%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.5) 100%), ${color}`,
        boxShadow:
          "inset 0 -1px 2px rgba(0,0,0,0.25), 0 1px 1px rgba(0,0,0,0.25)",
      },
      {
        ...disc(cx + S * 0.14, cy + S * 0.2, S * 0.16),
        background:
          "radial-gradient(circle, rgba(255,255,255,0.45) 0, rgba(255,255,255,0) 70%)",
      },
    ];
  }

  if (kind === "tack") {
    const cx = -S * 0.05;
    const cy = -S * 0.1;
    return [
      hole,
      {
        ...disc(cx + S * 0.2, cy + S * 0.24, S * 1.05),
        transform: "scaleY(0.82)",
        background:
          "radial-gradient(closest-side, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.14) 55%, rgba(0,0,0,0) 100%)",
      },
      {
        ...disc(cx, cy, S * 0.88),
        background:
          "radial-gradient(circle at 36% 30%, rgba(255,255,255,0.85) 0, rgba(255,255,255,0) 32%), conic-gradient(from 210deg, #F7E7AE, #B5852D, #F9EDC1, #8F6519, #E8CE7E, #F7E7AE)",
        boxShadow:
          "inset 0 0 0 1px rgba(110,78,20,0.45), inset 0 -1px 1px rgba(0,0,0,0.25), 0 1px 1px rgba(0,0,0,0.3)",
      },
      {
        ...disc(cx, cy, S * 0.22),
        background:
          "radial-gradient(circle at 40% 35%, #FFF6D6 0, #C79A3D 60%, #8F6519 100%)",
        boxShadow: "0 0 0 1px rgba(110,78,20,0.35)",
      },
    ];
  }

  // Classic 3D push pin (flange, grip, cap)
  const fx = -S * 0.1;
  const fy = -S * 0.22;
  const gx = -S * 0.16;
  const gy = -S * 0.36;
  const tx = -S * 0.2;
  const ty = -S * 0.46;
  const len = r2(Math.hypot(fx, fy));
  const ang = r2((Math.atan2(fy, fx) * 180) / Math.PI);

  return [
    hole,
    {
      ...disc(S * 0.38, S * 0.36, S * 1.3),
      transform: "scaleY(0.7) rotate(24deg)",
      background:
        "radial-gradient(closest-side, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.18) 42%, rgba(0,0,0,0) 100%)",
    },
    {
      position: "absolute",
      left: "0px",
      top: "-1px",
      width: px(len),
      height: "2px",
      transformOrigin: "0 50%",
      transform: `rotate(${ang}deg)`,
      background:
        "linear-gradient(180deg, #FFFFFF 0%, #B5B9C0 50%, #6A6E75 100%)",
      borderRadius: "1px",
    },
    {
      ...disc(fx, fy, S),
      background: `radial-gradient(circle at 36% 30%, rgba(255,255,255,0.42) 0, rgba(255,255,255,0) 48%), radial-gradient(circle at 66% 74%, rgba(0,0,0,0.45) 0, rgba(0,0,0,0) 70%), ${color}`,
      boxShadow:
        "inset 0 -1px 1.5px rgba(0,0,0,0.3), 0 1px 1.5px rgba(0,0,0,0.35)",
    },
    {
      ...disc(gx, gy, S * 0.64),
      background: `linear-gradient(125deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 38%, rgba(0,0,0,0.38) 100%), ${color}`,
      boxShadow: "0 1.5px 1.5px rgba(0,0,0,0.32)",
    },
    {
      ...disc(tx, ty, S * 0.58),
      background: `radial-gradient(circle at 38% 34%, rgba(255,255,255,0.62) 0, rgba(255,255,255,0.14) 42%, rgba(0,0,0,0.12) 100%), ${color}`,
      boxShadow:
        "inset 0 -1px 1px rgba(0,0,0,0.28), inset 0 1px 1px rgba(255,255,255,0.55)",
    },
    {
      ...disc(tx - S * 0.08, ty - S * 0.09, S * 0.2),
      transform: "scaleX(1.4) rotate(-32deg)",
      background:
        "radial-gradient(closest-side, rgba(255,255,255,0.9) 0, rgba(255,255,255,0) 100%)",
    },
  ];
}

function initialsOf(name: string): string {
  return (name || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

function GoogleMark() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function ShuffleGlyph() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 3h5v5" />
      <path d="M4 20 21 3" />
      <path d="M21 16v5h-5" />
      <path d="m15 15 6 6" />
      <path d="M4 4l5 5" />
    </svg>
  );
}

function TidyGlyph() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function useCalmPreference(): boolean {
  const [calm, setCalm] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setCalm(query.matches);
    read();
    if (query.addEventListener) {
      query.addEventListener("change", read);
      return () => query.removeEventListener("change", read);
    }
    query.addListener(read);
    return () => query.removeListener(read);
  }, []);

  return calm;
}

interface LiveNoteProps {
  index: number;
  note: PinfoldNoteItem;
  spot: ScatterSpot;
  box: { w: number; h: number };
  layer: number;
  raise: (index: number) => void;
  shellRef: React.RefObject<HTMLDivElement | null>;
  paper: Required<PinfoldPaperOptions>;
  padTop: number;
  fasteners: Required<PinfoldFastenersOptions>;
  pinColor: string;
  play: Required<PinfoldPlayOptions>;
  calm: boolean;
  landed: boolean;
  homing: number;
}

function LiveNote({
  index,
  note,
  spot,
  box,
  layer,
  raise,
  shellRef,
  paper,
  padTop,
  fasteners,
  pinColor,
  play,
  calm,
  landed,
  homing,
}: LiveNoteProps) {
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const base = useMotionValue(spot.turn);
  const speed = useVelocity(dx);

  const swingOn = React.useRef(true);
  swingOn.current = !!play.swing && !calm;

  const kick = useTransform(speed, (v) =>
    swingOn.current ? Math.max(-14, Math.min(14, -v * 0.012)) : 0
  );
  const swing = useSpring(kick, { stiffness: 260, damping: 16, mass: 0.8 });
  const turn = useTransform([base, swing], ([b, s]) => (b as number) + (s as number));

  const [held, setHeld] = React.useState(false);
  const moved = React.useRef(false);
  const firstHome = React.useRef(true);

  React.useEffect(() => {
    const ctl = animate(
      base,
      spot.turn,
      calm ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 18 }
    );
    return () => ctl.stop();
  }, [base, spot.turn, calm]);

  React.useEffect(() => {
    if (firstHome.current) {
      firstHome.current = false;
      return;
    }
    const cfg = calm
      ? { duration: 0 }
      : { type: "spring" as const, stiffness: 160, damping: 20 };
    const a = animate(dx, 0, cfg);
    const b = animate(dy, 0, cfg);
    return () => {
      a.stop();
      b.stop();
    };
  }, [homing, dx, dy, calm]);

  const dropIn = play.entrance && !calm;
  const restingState = {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 230,
      damping: 19,
      delay: dropIn ? index * play.stagger : 0,
    },
  };
  const waitingState = { opacity: 0, scale: 1.14 };

  const surface = React.useMemo(
    () => cardFill(note.color, paper),
    [note.color, paper]
  );

  const pinBits = React.useMemo(
    () =>
      hasPin(fasteners.kind)
        ? pinParts(fasteners.kind, pinColor, fasteners.size)
        : [],
    [fasteners.kind, pinColor, fasteners.size]
  );

  const displayedText = note.isQuote ? `“${note.quote}”` : note.quote;

  return (
    <div
      style={{
        position: "absolute",
        left: `clamp(${px(box.w / 2 + 6)}, ${spot.left}%, calc(100% - ${px(
          box.w / 2 + 6
        )}))`,
        top: `clamp(${px(box.h / 2 + 6)}, ${spot.top}%, calc(100% - ${px(
          box.h / 2 + 6
        )}))`,
        width: "0px",
        height: "0px",
        zIndex: layer,
        transition: calm
          ? "none"
          : "left 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
    >
      <motion.div
        drag={play.draggable}
        dragConstraints={shellRef}
        dragElastic={0.08}
        dragTransition={{ power: 0.25, timeConstant: 220 }}
        onPointerDown={() => {
          moved.current = false;
          raise(index);
        }}
        onDragStart={() => {
          moved.current = true;
          setHeld(true);
        }}
        onDragEnd={() => setHeld(false)}
        initial={dropIn ? waitingState : false}
        animate={landed ? restingState : waitingState}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        whileHover={play.lift && !calm ? { scale: 1.03 } : undefined}
        whileDrag={{ scale: 1.055 }}
        style={{
          position: "absolute",
          left: -box.w / 2,
          top: -box.h / 2,
          width: box.w,
          height: box.h,
          x: dx,
          y: dy,
          rotate: turn,
          cursor: play.draggable ? (held ? "grabbing" : "grab") : "default",
          touchAction: play.draggable ? "none" : "auto",
          userSelect: "none",
          WebkitUserSelect: "none",
        }}
      >
        <div style={{ position: "absolute", inset: 0 }}>
          {curlOn(paper) && (
            <span
              style={{
                ...liftedCorner("left", paper.depth, held),
                transition: "box-shadow 0.25s ease",
              }}
            />
          )}
          {curlOn(paper) && (
            <span
              style={{
                ...liftedCorner("right", paper.depth, held),
                transition: "box-shadow 0.25s ease",
              }}
            />
          )}

          <div
            style={{
              position: "absolute",
              inset: 0,
              boxSizing: "border-box",
              padding: `${padTop}px ${paper.padding}px ${paper.padding}px`,
              borderRadius: paper.corner,
              ...surface,
              boxShadow: cardShadow(paper, held),
              transition: "box-shadow 0.25s ease",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 10,
              overflow: "hidden",
              color: paper.ink,
            }}
          >
            {/* Source / Star Pill Row */}
            {(note.sourceBadge || note.rating) && (
              <div className="flex items-center justify-between gap-2 shrink-0 border-b border-charcoal/10 pb-2">
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze-dark">
                  {note.sourceBadge || "Verified Highlight"}
                </span>
                {note.rating ? (
                  <div
                    className="inline-flex items-center gap-0.5 text-bronze"
                    aria-label={`${note.rating} out of 5 stars`}
                  >
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3 w-3 fill-[#A88B63] text-[#A88B63]"
                      />
                    ))}
                  </div>
                ) : note.isGoogleLink ? (
                  <GoogleMark />
                ) : null}
              </div>
            )}

            {/* Handwritten Sticky-Note Copy */}
            <p
              className="m-0 overflow-hidden flex-1 min-h-0 text-[14.5px] leading-[1.42]"
              style={{
                color: paper.ink,
                fontFamily: HAND_FONT,
              }}
            >
              {displayedText}
            </p>

            {/* Footer Attribution */}
            <div className="flex items-center gap-2.5 shrink-0 pt-1">
              <span
                aria-hidden="true"
                style={{
                  width: paper.avatar,
                  height: paper.avatar,
                }}
                className="rounded-full shrink-0 bg-charcoal/[0.07] border border-charcoal/10 flex items-center justify-center font-sans text-[10px] font-bold text-charcoal"
              >
                {note.isGoogleLink ? <GoogleMark /> : initialsOf(note.name)}
              </span>

              <div className="flex flex-col min-w-0">
                {note.link ? (
                  <a
                    href={note.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      if (moved.current) e.preventDefault();
                    }}
                    className="inline-flex items-center gap-1 font-sans text-[12.5px] font-semibold leading-tight text-charcoal hover:text-bronze-dark underline underline-offset-2 truncate cursor-pointer"
                  >
                    <span className="truncate">{note.name}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </a>
                ) : (
                  <span
                    className="font-sans text-[12.5px] font-semibold leading-tight truncate"
                    style={{ color: paper.ink }}
                  >
                    {note.name}
                  </span>
                )}

                {note.role && (
                  <span
                    className="font-sans text-[11px] leading-tight truncate mt-0.5"
                    style={{ color: paper.roleInk }}
                  >
                    {note.role}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Fastener Pin / Tack */}
          {pinBits.length > 0 && (
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "50%",
                top: px(pinAnchor(fasteners.kind, fasteners.size)),
                width: "0px",
                height: "0px",
                pointerEvents: "none",
              }}
            >
              {pinBits.map((part, k) => (
                <span key={k} style={part} />
              ))}
            </span>
          )}

          {fasteners.kind === "tape" && (
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: -11,
                width: box.w * 0.42,
                marginLeft: -(box.w * 0.42) / 2,
                height: 24,
                background: fasteners.tape,
                clipPath: TAPE_EDGE,
                transform: `rotate(${index % 2 ? 4 : -4}deg)`,
              }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function PinfoldReviews({
  notes,
  board: boardProp,
  heading: headingProp,
  spread: spreadProp,
  paper: paperProp,
  fasteners: fastenersProp,
  play: playProp,
  className = "",
}: PinfoldReviewsProps) {
  const board = { ...DEFAULT_BOARD, ...boardProp };
  const heading = { ...DEFAULT_HEADING, ...headingProp };
  const spread = { ...DEFAULT_SPREAD, ...spreadProp };
  const paper = { ...DEFAULT_PAPER, ...paperProp };
  const fasteners = { ...DEFAULT_FASTENERS, ...fastenersProp };
  const play = { ...DEFAULT_PLAY, ...playProp };

  const shellRef = React.useRef<HTMLDivElement | null>(null);
  const calm = useCalmPreference();

  const [onScreen, setOnScreen] = React.useState(false);
  const [containerWidth, setContainerWidth] = React.useState(1180);
  const [shake, setShake] = React.useState(0);
  const [neat, setNeat] = React.useState(false);
  const [homing, setHoming] = React.useState(0);
  const [stack, setStack] = React.useState<Record<number, number>>({});
  const peak = React.useRef(notes.length + 1);
  const [landed, setLanded] = React.useState(() => !play.entrance);

  React.useEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    let inView = false;
    let tabShown =
      typeof document === "undefined"
        ? true
        : document.visibilityState !== "hidden";

    const settle = () => setOnScreen(inView && tabShown);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "undefined") {
      inView = true;
      settle();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) inView = entry.isIntersecting;
          settle();
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }

    const onTab = () => {
      tabShown = document.visibilityState !== "hidden";
      settle();
    };
    document.addEventListener("visibilitychange", onTab);

    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener("visibilitychange", onTab);
    };
  }, []);

  React.useEffect(() => {
    const el = shellRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateWidth = () => {
      const next = el.clientWidth;
      if (next > 0) setContainerWidth(next);
    };
    updateWidth();

    const ro = new ResizeObserver(() => updateWidth());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    if (landed) return;
    if (calm || onScreen) setLanded(true);
  }, [onScreen, calm, landed]);

  const responsiveCols =
    containerWidth < 640 ? 1 : containerWidth < 1024 ? 2 : spread.columns;
  const isSingleColumn = responsiveCols === 1;
  const effectiveNoteSize = isSingleColumn
    ? Math.min(310, Math.max(248, containerWidth - 64))
    : containerWidth < 1024
    ? 246
    : spread.noteSize;

  const effectiveInset = isSingleColumn ? 16 : board.inset;
  const topRoom = heading.show ? (isSingleColumn ? 104 : spread.headroom) : 0;
  const rows = Math.max(1, Math.ceil(notes.length / responsiveCols));
  const rowPitch = isSingleColumn ? 294 : effectiveNoteSize * 1.18 + 24;
  const boardHeight = Math.round(
    effectiveInset * 2 + topRoom + rows * rowPitch + (play.tools ? 52 : 16)
  );

  const spots = React.useMemo(
    () =>
      scatterSpots(
        notes.length,
        responsiveCols,
        neat ? 0 : isSingleColumn ? 16 : spread.scatter,
        neat ? 0 : isSingleColumn ? 2.5 : spread.lean,
        spread.seed + shake * 97
      ),
    [
      notes.length,
      responsiveCols,
      neat,
      isSingleColumn,
      spread.scatter,
      spread.lean,
      spread.seed,
      shake,
    ]
  );

  const raise = React.useCallback((i: number) => {
    peak.current += 1;
    const level = peak.current;
    setStack((prev) => (prev[i] === level ? prev : { ...prev, [i]: level }));
  }, []);

  const doShuffle = () => {
    setNeat(false);
    setShake((n) => n + 1);
    setHoming((n) => n + 1);
  };

  const doTidy = () => {
    setNeat(true);
    setHoming((n) => n + 1);
  };

  const pins = [fasteners.first, fasteners.second, fasteners.third];
  const padTop = Math.max(paper.padding, topRoomFor(fasteners, paper.padding));

  return (
    <div
      ref={shellRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: boardHeight,
        overflow: "hidden",
        borderRadius: board.radius,
        boxSizing: "border-box",
        border:
          board.frameWidth > 0
            ? `${board.frameWidth}px solid ${board.frameColor}`
            : "none",
        backgroundColor: board.fill,
        backgroundImage: board.texture
          ? `radial-gradient(${board.grain} 1px, transparent 1.3px)`
          : "none",
        backgroundSize: `${board.grainSize}px ${board.grainSize}px`,
      }}
    >
      {/* Pinned Heading Card */}
      {heading.show && (
        <motion.div
          initial={play.entrance && !calm ? { opacity: 0, y: -14 } : false}
          animate={landed ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          style={{
            position: "absolute",
            left: effectiveInset,
            top: effectiveInset,
            maxWidth: isSingleColumn ? "calc(100% - 32px)" : "72%",
            rotate: heading.lean,
            zIndex: 999999,
          }}
        >
          {curlOn(paper) && (
            <span style={liftedCorner("left", paper.depth * 0.7, false)} />
          )}
          {curlOn(paper) && (
            <span style={liftedCorner("right", paper.depth * 0.7, false)} />
          )}

          <div
            style={{
              position: "relative",
              padding: `${hasPin(fasteners.kind) ? 24 : 18}px 24px 16px`,
              ...cardFill(heading.paper, paper),
              borderRadius: paper.corner,
              boxShadow: cardShadow(paper, false),
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <GoogleMark />
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                Google Business & Public Standing
              </span>
            </div>
            <h3
              className="font-serif text-2xl sm:text-[26px] font-medium leading-[1.08] tracking-tight m-0"
              style={{ color: heading.titleColor }}
            >
              {heading.title}
            </h3>
            {heading.subtitle && (
              <p
                className="font-sans text-xs leading-snug mt-1.5 mb-0"
                style={{ color: heading.subtitleColor }}
              >
                {heading.subtitle}
              </p>
            )}
          </div>

          {hasPin(fasteners.kind) && (
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "50%",
                top: "12px",
                width: "0px",
                height: "0px",
                pointerEvents: "none",
              }}
            >
              {pinParts(fasteners.kind, pins[0], r2(fasteners.size * 0.9)).map(
                (part, k) => (
                  <span key={k} style={part} />
                )
              )}
            </span>
          )}

          {fasteners.kind === "tape" && (
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: -12,
                width: 70,
                marginLeft: -35,
                height: 22,
                background: fasteners.tape,
                clipPath: TAPE_EDGE,
                transform: "rotate(-3deg)",
              }}
            />
          )}
        </motion.div>
      )}

      {/* Pinned Interactive Notes Layer */}
      <div
        style={{
          position: "absolute",
          left: effectiveInset,
          right: effectiveInset,
          top: effectiveInset + topRoom,
          bottom: effectiveInset + (play.tools ? 36 : 0),
        }}
      >
        {notes.map((note, i) => (
          <LiveNote
            key={note.id}
            index={i}
            note={note}
            spot={spots[i]}
            box={noteFrame(note.shape, effectiveNoteSize, isSingleColumn)}
            layer={stack[i] || i + 1}
            raise={raise}
            shellRef={shellRef}
            paper={paper}
            padTop={padTop}
            fasteners={fasteners}
            pinColor={pins[i % 3]}
            play={play}
            calm={calm}
            landed={landed}
            homing={homing}
          />
        ))}
      </div>

      {/* Shuffle / Tidy Action Pill */}
      {play.tools && (
        <div
          style={{
            position: "absolute",
            right: Math.max(16, effectiveInset - 4),
            bottom: Math.max(14, effectiveInset - 10),
            display: "flex",
            gap: 4,
            padding: 4,
            borderRadius: 999,
            background: play.toolPaper,
            boxShadow:
              "0 8px 20px rgba(32, 33, 31, 0.14), inset 0 0 0 1px rgba(32, 33, 31, 0.08)",
            zIndex: 1000000,
          }}
        >
          <button
            type="button"
            onClick={doShuffle}
            className="h-8 px-3.5 rounded-full bg-transparent hover:bg-charcoal/[0.06] transition-colors flex items-center gap-1.5 font-sans text-xs font-semibold cursor-pointer border-0"
            style={{ color: play.toolInk }}
          >
            <ShuffleGlyph />
            <span>{play.shuffleText}</span>
          </button>
          <button
            type="button"
            onClick={doTidy}
            aria-pressed={neat}
            className={`h-8 px-3.5 rounded-full transition-colors flex items-center gap-1.5 font-sans text-xs font-semibold cursor-pointer border-0 ${
              neat
                ? "bg-charcoal/[0.09]"
                : "bg-transparent hover:bg-charcoal/[0.06]"
            }`}
            style={{ color: play.toolInk }}
          >
            <TidyGlyph />
            <span>{play.tidyText}</span>
          </button>
        </div>
      )}
    </div>
  );
}
