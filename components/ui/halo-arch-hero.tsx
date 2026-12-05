"use client";

import * as React from "react";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";

/**
 * Halo Arch Hero — NEXOV Precision Edition
 *
 * Calibrated for a 40-card ring (20 cards per half-turn) so:
 * 1. Closed arch (`0 -> 2.2s`): 20 portrait 9:16 cards pack seamlessly edge-to-edge
 *    from left foot through the crown to right foot with zero gaps.
 * 2. Opened arc (`2.2s -> ∞`): ring radius scales wide enough to span cleanly
 *    beyond both left and right edges of the framed viewport on every screen aspect ratio.
 * 3. UI frame (`nav`, `scene clip-path`, and `bottom bar`) shares one exact
 *    pixel gutter (`--hah-g`) so the brand mark, 3D stage corners, headline,
 *    CTA, and stats align on a single vertical grid line.
 */

export type HaloArchStat = {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
};

export type HaloArchWord = {
  text: string;
  underline?: boolean;
  href?: string;
};

export type HaloArchCardSpec = {
  image?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  theme: "navy" | "royal" | "ice" | "white";
};

export type HaloArchHeroProps = {
  id?: string;
  height?: string;
  name?: string;
  nameSuffix?: string;
  brandBadge?: React.ReactNode;
  cards?: string[];
  cardSpecs?: HaloArchCardSpec[];
  sky?: string;
  links?: { label: string; href: string }[];
  cta?: { label: string; href: string };
  headline?: HaloArchWord[][];
  stats?: HaloArchStat[];
  loadingLabel?: string;
  className?: string;
};

const BASE_UNSPLASH_POOL: string[] = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80",
];

// 40 cards by default so the 3D arch & opened horizon arc have exact 20-per-half-turn geometry
const DEFAULT_CARDS: string[] = Array.from(
  { length: 40 },
  (_, i) => BASE_UNSPLASH_POOL[i % BASE_UNSPLASH_POOL.length]
);

const DEFAULT_HEADLINE: HaloArchWord[][] = [
  [
    { text: "Ideas into " },
    { text: "digital experiences", underline: true, href: "#services" },
    { text: " — thoughtful " },
    { text: "UI/UX design", underline: true, href: "#work" },
    { text: "," },
  ],
  [
    { text: "scalable " },
    { text: "web & mobile products", underline: true, href: "#services" },
    { text: ", or " },
    { text: "start a project", underline: true, href: "#contact" },
    { text: "." },
  ],
];

const DEFAULT_STATS: HaloArchStat[] = [
  { value: 5, label: "Service Pillars" },
  { value: 13, suffix: "+", label: "Modern Stack" },
  { value: 2023, label: "Registered" },
];

const DEFAULT_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

// #region timeline
const T = {
  markIn: [0.15, 0.65],
  count: [0, 1.15],
  build: [0, 1.75],
  fly: 0.5,
  sky: [2.08, 2.38],
  countOut: [2.2, 2.5],
  open: [2.2, 3.2],
  shrink: [2.3, 2.9],
  suffix: [3.0, 3.3],
  frame: [3.2, 3.6],
  links: [3.25, 3.5],
  line1: [3.2, 3.55],
  line2: [3.38, 3.73],
  stats: [3.6, 4.6],
  underline: [3.7, 4.2],
  end: 4.8,
};

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const span = (t: number, ab: number[]) => clamp01((t - ab[0]) / (ab[1] - ab[0]));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const easeOut3 = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOut3 = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const TAU = Math.PI * 2;

function cardAngle(k: number, n: number) {
  return Math.PI / 2 + (TAU * k) / n;
}

const UPPER = 0.55;
function flightStart(k: number, n: number) {
  const a = cardAngle(k, n);
  const d = Math.abs(Math.atan2(Math.cos(a), Math.sin(a))) / Math.PI;
  const last = T.build[1] - T.fly;
  if (d <= UPPER) {
    return T.build[0] + Math.pow(d / UPPER, 0.85) * (last - T.build[0]);
  }
  return last + ((d - UPPER) / (1 - UPPER)) * (T.open[0] - T.fly - last);
}

function flight(t: number, k: number, n: number) {
  return clamp01((t - flightStart(k, n)) / T.fly);
}

function countAt(t: number) {
  return 100 * easeOut3(span(t, T.count));
}

function odometer(c: number, place: number) {
  const unit = Math.pow(10, place);
  const whole = Math.floor(c / unit);
  const carry = Math.max(0, (c % unit) - (unit - 1));
  const v = (whole % 10) + carry;
  return c >= 100 && place === 2 ? 1 : v;
}

const SPIN_FROM = 1.1;
const SPIN_RAMP = [T.open[0], T.open[1] + 0.3];
function spinSpeed(t: number, slot: number) {
  if (t <= SPIN_FROM) return 0;
  const start = easeOut3(clamp01((t - SPIN_FROM) / 0.8));
  return start * lerp(0.035, slot / 2.6, easeInOut3(span(t, SPIN_RAMP)));
}
function spinAt(t: number, slot: number) {
  const end = Math.min(t, SPIN_RAMP[1]);
  let a = 0;
  if (end > SPIN_FROM) {
    const steps = 48;
    const h = (end - SPIN_FROM) / steps;
    let acc = spinSpeed(SPIN_FROM, slot) + spinSpeed(end, slot);
    for (let i = 1; i < steps; i++) {
      acc += spinSpeed(SPIN_FROM + i * h, slot) * (i % 2 ? 4 : 2);
    }
    a = (acc * h) / 3;
  }
  if (t > SPIN_RAMP[1]) a += (slot / 2.6) * (t - SPIN_RAMP[1]);
  return a;
}

type Pose = { cy: number; r: number; tilt: number; lean: number; card: number };

function poseAt(t: number, arch: Pose, open: Pose): Pose {
  const k = easeInOut3(span(t, T.open));
  return {
    cy: lerp(arch.cy, open.cy, k),
    r: lerp(arch.r, open.r, k),
    tilt: lerp(arch.tilt, open.tilt, k),
    lean: lerp(arch.lean, open.lean, k),
    card: lerp(arch.card, open.card, k),
  };
}
// #endregion

// ---------------------------------------------------------------------------
const CSS = `
.hah-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #FFFFFF;
  color: #080840;
  container-type: size;
  isolation: isolate;
  --hah-g: 28px;
  border-bottom: 1px solid #D0E6F8;
  font-family: var(--font-ui);
}
.hah-root * {
  box-sizing: border-box;
}
.hah-scene {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  touch-action: pan-y;
  cursor: default;
}
.hah-scene[data-live] {
  cursor: grab;
}
.hah-scene[data-drag] {
  cursor: grabbing;
}
.hah-sky {
  position: absolute;
  inset: -2%;
  background:
    radial-gradient(ellipse 80% 55% at 50% 18%, rgba(58, 112, 200, 0.22) 0%, rgba(0, 217, 255, 0.12) 42%, rgba(237, 250, 255, 0) 75%),
    radial-gradient(ellipse 65% 45% at 80% 78%, rgba(113, 53, 255, 0.08) 0%, rgba(237, 54, 245, 0.04) 45%, transparent 75%),
    linear-gradient(180deg, #D0E6F8 0%, #EDFAFF 48%, #F5FBFE 100%);
  background-size: cover;
  background-position: 50% 40%;
  opacity: 0;
}
.hah-sky::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(58, 112, 200, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(58, 112, 200, 0.06) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(circle at 50% 35%, black 15%, transparent 78%);
  pointer-events: none;
}
.hah-cover {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #EDFAFF 0%, #FFFFFF 100%);
}
.hah-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.hah-ui {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}
.hah-ui a,
.hah-ui button {
  pointer-events: auto;
}
.hah-mark {
  position: absolute;
  left: var(--hah-g);
  top: 0;
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.1;
  white-space: nowrap;
  color: #080840;
  display: inline-flex;
  align-items: center;
  transition: opacity 0.28s ease;
}
.hah-mark span {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
  padding: 0.08em 0 0.26em;
  margin: -0.08em 0 -0.22em;
}
.hah-mark span i {
  display: inline-block;
  font-style: normal;
  will-change: transform;
}
.hah-brand-badge {
  position: absolute;
  left: var(--hah-g);
  top: 50%;
  transform: translateY(-50%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
  display: flex;
  align-items: center;
}
.hah-brand-badge[data-shown] {
  opacity: 1;
  pointer-events: auto;
}
.hah-count {
  position: absolute;
  right: var(--hah-g);
  top: var(--hah-g);
  text-align: right;
  font-family: var(--font-ui);
  line-height: 1;
  color: #080840;
}
.hah-count small {
  display: block;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #3A70C8;
  margin-top: 10px;
}
.hah-digits {
  display: inline-flex;
  align-items: flex-start;
  font-family: var(--font-display);
  font-size: clamp(44px, 8.2cqw, 118px);
  letter-spacing: -0.03em;
  color: #080840;
}
.hah-col {
  display: inline-block;
  height: 1em;
  overflow: hidden;
  position: relative;
}
.hah-col b {
  display: block;
  font-weight: 400;
  will-change: transform;
}
.hah-col b i {
  display: block;
  height: 1em;
  font-style: normal;
}
.hah-pct {
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 600;
  color: #3A70C8;
  margin-left: 5px;
  align-self: flex-start;
  padding-top: 0.18em;
}
.hah-nav {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: clamp(12px, 1.8cqw, 22px);
  padding: 0 var(--hah-g);
  height: var(--hah-nav);
  font-size: 14px;
  font-weight: 500;
}
.hah-nav a.hah-nav-link {
  color: #080840;
  text-decoration: none;
  opacity: 0.8;
  background: none;
  border: 0;
  font: inherit;
  padding: 6px 2px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.hah-nav [data-done] {
  transition: opacity 0.2s, color 0.2s, background-color 0.2s;
}
.hah-nav a.hah-nav-link:hover {
  opacity: 1;
  color: #3A70C8;
}
.hah-nav a.hah-cta-pill {
  background: #080840;
  color: #FFFFFF;
  text-decoration: none;
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 4px 14px rgba(8, 8, 64, 0.14);
}
.hah-nav a.hah-cta-pill:hover {
  background: #3A70C8;
  color: #FFFFFF;
}
.hah-links {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.2cqw, 28px);
}
.hah-menu-panel {
  display: contents;
}
.hah-menu-toggle {
  display: none;
}
.hah-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--hah-bar);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 0 var(--hah-g);
}
.hah-head {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(18px, 2cqw, 28px);
  line-height: 1.32;
  letter-spacing: -0.01em;
  min-width: 0;
  color: #080840;
}
.hah-line {
  display: block;
  overflow: hidden;
  padding-top: 0.08em;
  padding-bottom: 0.28em;
  margin-top: -0.08em;
  margin-bottom: -0.20em;
  white-space: nowrap;
}
.hah-line > span {
  display: block;
  will-change: transform;
}
.hah-u {
  color: #3A70C8;
  text-decoration: none;
  background-image: linear-gradient(110deg, #00D9FF 0%, #0A52FF 32%, #7135FF 65%, #ED36F5 100%);
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 0 2px;
  padding-bottom: 2px;
}
.hah-u sup {
  font-size: 0.55em;
  margin-left: 0.12em;
  opacity: 0;
  color: #080840;
  font-family: var(--font-ui);
}
.hah-stats {
  display: flex;
  gap: clamp(20px, 3.2cqw, 48px);
  flex: none;
}
.hah-stat {
  text-align: right;
}
.hah-stat b {
  display: block;
  font-weight: 400;
  font-family: var(--font-classic);
  font-size: clamp(22px, 2.4cqw, 36px);
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  color: #080840;
}
.hah-stat small {
  display: block;
  margin-top: 4px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #3A70C8;
}
@container (max-width: 860px) {
  .hah-line {
    white-space: normal;
  }
  .hah-bar {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 14px;
  }
  .hah-stats {
    width: 100%;
    justify-content: space-between;
  }
  .hah-stat {
    text-align: left;
  }
  .hah-links {
    display: none;
  }
}
@container (max-width: 440px) {
  .hah-head {
    font-size: 17px;
  }
}
@media (max-width: 1279px) {
  .hah-nav {
    justify-content: space-between;
    padding-left: max(var(--hah-g), env(safe-area-inset-left));
    padding-right: max(var(--hah-g), env(safe-area-inset-right));
  }
  .hah-menu-toggle {
    margin-left: auto;
    width: 44px;
    height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(8, 8, 64, 0.16);
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.92);
    color: #080840;
    cursor: pointer;
    pointer-events: auto;
  }
  .hah-menu-panel {
    display: none;
    position: fixed;
    z-index: 10;
    top: var(--hah-nav);
    left: 0;
    right: 0;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 8px 16px max(16px, env(safe-area-inset-bottom));
    background: #FFFFFF;
    border-bottom: 1px solid #D0E6F8;
    box-shadow: 0 12px 24px rgba(8, 8, 64, 0.12);
  }
  .hah-nav[data-menu-open="true"] .hah-menu-panel {
    display: flex;
  }
  .hah-nav .hah-links {
    display: flex;
    position: static;
    width: 100%;
    transform: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }
  .hah-nav a.hah-nav-link {
    min-height: 44px;
    padding: 10px 8px;
    font-size: 16px;
    opacity: 1;
    border-bottom: 1px solid rgba(208, 230, 248, 0.7);
  }
  .hah-nav a.hah-cta-pill {
    min-height: 44px;
    justify-content: center;
    margin-top: 4px;
  }
}
.hah-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
`;

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Clean, balanced 9:16 portrait NEXOV card (432x768) with full-bleed imagery,
 * subtle NEXOV brand gradient glass footer, and clamped text widths so every
 * card aligns cleanly at any angle around the 3D arch.
 */
function cardCanvas(
  img: HTMLImageElement | null,
  index: number,
  spec?: HaloArchCardSpec
) {
  const W = 432;
  const H = 768;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  if (!x) return c;

  const r = 36;
  roundedRectPath(x, 0, 0, W, H, r);
  x.clip();

  const theme =
    spec?.theme ||
    (["navy", "royal", "white", "ice"][index % 4] as
      | "navy"
      | "royal"
      | "white"
      | "ice");

  // 1. Clean NEXOV base surface
  const bgGrad = x.createLinearGradient(0, 0, 0, H);
  if (theme === "navy") {
    bgGrad.addColorStop(0, "#0E1B6E");
    bgGrad.addColorStop(1, "#080840");
  } else if (theme === "royal") {
    bgGrad.addColorStop(0, "#3A70C8");
    bgGrad.addColorStop(1, "#080840");
  } else if (theme === "ice") {
    bgGrad.addColorStop(0, "#EDFAFF");
    bgGrad.addColorStop(1, "#16357A");
  } else {
    bgGrad.addColorStop(0, "#F5FBFE");
    bgGrad.addColorStop(1, "#0B165C");
  }
  x.fillStyle = bgGrad;
  x.fillRect(0, 0, W, H);

  // 2. Full-bleed cover image with clean NEXOV Midnight Navy bottom scrim
  if (img && img.naturalWidth) {
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const dw = img.naturalWidth * s;
    const dh = img.naturalHeight * s;
    x.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);

    const scrim = x.createLinearGradient(0, 0, 0, H);
    scrim.addColorStop(0, "rgba(8, 8, 64, 0.14)");
    scrim.addColorStop(0.52, "rgba(8, 8, 64, 0.18)");
    scrim.addColorStop(1, "rgba(8, 8, 64, 0.90)");
    x.fillStyle = scrim;
    x.fillRect(0, 0, W, H);
  } else {
    // Crisp architectural wireframe fallback while images load
    x.strokeStyle = "rgba(255, 255, 255, 0.14)";
    x.lineWidth = 2;
    for (let row = 0; row < 4; row++) {
      roundedRectPath(x, 36, 130 + row * 108, W - 72, 82, 18);
      x.fillStyle = "rgba(255, 255, 255, 0.08)";
      x.fill();
      x.stroke();
    }
  }

  // 3. Top Pill Badge (Consistent 28px inset)
  roundedRectPath(x, 28, 28, 136, 38, 19);
  x.fillStyle = "rgba(255, 255, 255, 0.92)";
  x.fill();
  x.font = "700 14px sans-serif";
  x.fillStyle = "#080840";
  x.textAlign = "center";
  x.fillText(`NEXOV · ${String(index + 1).padStart(2, "0")}`, 96, 52);

  // 4. Bottom Clamped Editorial Caption (28px inset, maxWidth = W - 56)
  const maxTextW = W - 56;
  x.textAlign = "left";
  const eyebrow = (spec?.eyebrow || "DIGITAL PRODUCT").toUpperCase();
  const title = spec?.title || "NEXOV Experience";
  const subtitle = spec?.subtitle || "Design · Engineering · Scale";

  x.font = "700 15px sans-serif";
  x.fillStyle = "#00D9FF";
  x.fillText(eyebrow, 28, H - 114, maxTextW);

  x.font = "600 28px Georgia, serif";
  x.fillStyle = "#FFFFFF";
  x.fillText(title, 28, H - 76, maxTextW);

  x.font = "500 17px sans-serif";
  x.fillStyle = "#D0E6F8";
  x.fillText(subtitle, 28, H - 44, maxTextW);

  // 5. Official NEXOV Gradient Hairline
  const grad = x.createLinearGradient(28, 0, W - 28, 0);
  grad.addColorStop(0, "#00D9FF");
  grad.addColorStop(0.32, "#0A52FF");
  grad.addColorStop(0.65, "#7135FF");
  grad.addColorStop(1, "#ED36F5");
  roundedRectPath(x, 28, H - 24, W - 56, 4, 2);
  x.fillStyle = grad;
  x.fill();

  // Crisp subtle white/ice-blue rim so adjacent cards separate cleanly
  roundedRectPath(x, 1.5, 1.5, W - 3, H - 3, r);
  x.strokeStyle = "rgba(255, 255, 255, 0.55)";
  x.lineWidth = 3;
  x.stroke();

  return c;
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.decoding = "async";
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
}

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const DEG = Math.PI / 180;

export function HaloArchHero({
  id = "home",
  height = "100svh",
  name = "NEXOV",
  nameSuffix = "",
  brandBadge,
  cards = DEFAULT_CARDS,
  cardSpecs,
  sky,
  links = DEFAULT_LINKS,
  cta = { label: "Start a Project", href: "#contact" },
  headline = DEFAULT_HEADLINE,
  stats = DEFAULT_STATS,
  loadingLabel = "Initializing Studio",
  className,
}: HaloArchHeroProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const sceneRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const skyRef = React.useRef<HTMLDivElement | null>(null);
  const coverRef = React.useRef<HTMLDivElement | null>(null);
  const markRef = React.useRef<HTMLHeadingElement | null>(null);
  const badgeRef = React.useRef<HTMLDivElement | null>(null);
  const countRef = React.useRef<HTMLDivElement | null>(null);
  const navRef = React.useRef<HTMLDivElement | null>(null);
  const barRef = React.useRef<HTMLDivElement | null>(null);
  const startRef = React.useRef(-1);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const mark = name.split("");
  const suffix = nameSuffix.split("");
  // Enforce a minimum of 40 cards on the ring so the closed arch (20 cards per half-turn)
  // and opened horizon arc always have exact edge-to-edge geometric alignment!
  const rawCount = cardSpecs ? cardSpecs.length : cards.length;
  const n = Math.max(40, rawCount);

  React.useEffect(() => {
    const root = rootRef.current;
    const sceneEl = sceneRef.current;
    const canvas = canvasRef.current;
    if (!root || !sceneEl || !canvas) return;
    const reduced = reducedMotion();

    let renderer: THREE.WebGLRenderer | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let scene: THREE.Scene | null = null;
    let ring: THREE.Group | null = null;
    const meshes: THREE.Mesh[] = [];
    const mats: THREE.MeshBasicMaterial[] = [];
    const geo = new THREE.PlaneGeometry(1, 1);

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(30, 2, 1, 40000);
      ring = new THREE.Group();
      scene.add(ring);

      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      for (let k = 0; k < n; k++) {
        const spec = cardSpecs ? cardSpecs[k % cardSpecs.length] : undefined;
        const initialTex = new THREE.CanvasTexture(cardCanvas(null, k, spec));
        initialTex.colorSpace = THREE.SRGBColorSpace;
        initialTex.anisotropy = Math.min(8, maxAniso);

        const mat = new THREE.MeshBasicMaterial({
          map: initialTex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0,
          color: 0xffffff,
        });
        const m = new THREE.Mesh(geo, mat);
        m.rotation.order = "ZXY";
        m.visible = false;
        ring.add(m);
        meshes.push(m);
        mats.push(mat);
      }
    } catch {
      renderer = null;
    }

    // ---- layout ----
    let W = 1;
    let H = 1;
    let navH = 64;
    let barH = 124;
    let gutter = 28;
    let unit = 1;
    let arch: Pose = { cy: 0, r: 0, tilt: 0, lean: 0, card: 1 };
    let open: Pose = { cy: 0, r: 0, tilt: 0, lean: 0, card: 1 };

    const measure = () => {
      const r = root.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      const narrow = W <= 860;
      gutter = narrow ? 16 : Math.round(Math.min(36, Math.max(22, W * 0.022)));
      navH = Math.round(Math.min(72, Math.max(56, H * 0.082)));
      barH = Math.round(
        narrow
          ? Math.min(230, Math.max(168, H * 0.25))
          : Math.min(172, Math.max(112, H * 0.175))
      );
      root.style.setProperty("--hah-g", gutter + "px");
      root.style.setProperty("--hah-nav", navH + "px");
      root.style.setProperty("--hah-bar", barH + "px");

      unit = Math.max(W / 1342, Math.min(W, H) / 700);
      const camZ = H / 2 / Math.tan(15 * DEG);

      // Closed arch: 20 cards per half-turn packed cleanly around the half-tunnel
      const rArch = Math.min(336 * unit, W * 0.38, H * 0.47);
      const chArch = rArch * (149 / 336);
      arch = {
        cy: Math.min(H * 0.96, H * 0.52 + rArch),
        r: rArch,
        tilt: 0,
        lean: 20 * DEG,
        card: chArch,
      };

      // Opened arc: keep exact 1.14x circumferential card spacing AND compensate
      // for camera perspective (-rOpen * sin(tiltOpen)) so the crown sits at a
      // consistent optical height inside [navH .. H - barH] on every viewport.
      const panelTop = navH;
      const panelH = Math.max(1, H - navH - barH);
      const tiltOpen = 26 * DEG;
      const minChForSpan = (W * 0.72 * TAU) / ((9 / 16) * 1.14 * n);
      const chOpen = Math.min(
        panelH * 0.6,
        Math.max(Math.min(262 * unit, panelH * 0.54), minChForSpan)
      );
      const rOpen = (((chOpen * 9) / 16) * 1.14 * n) / TAU;
      const persp = camZ / (camZ + rOpen * Math.sin(tiltOpen));
      const targetCrownScreenY = panelTop + panelH * 0.36;
      const crownWorldY = (H / 2 - targetCrownScreenY) / persp;
      open = {
        cy: H / 2 - crownWorldY + rOpen * Math.cos(tiltOpen),
        r: rOpen,
        tilt: tiltOpen,
        lean: 30 * DEG,
        card: chOpen,
      };

      if (renderer && camera) {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        camera.position.set(0, 0, camZ);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
      }
    };
    measure();

    let alive = true;
    const ready = true;
    startRef.current = performance.now();

    if (sky) {
      loadImage(sky).then((s) => {
        if (alive && s && skyRef.current) {
          skyRef.current.style.backgroundImage = `url(${JSON.stringify(s.src)})`;
        }
      });
    }

    if (renderer) {
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      // Cache loaded images by URL so repeated ring slots reuse decoded bitmaps cleanly
      const cache = new Map<string, Promise<HTMLImageElement | null>>();
      const getCachedImage = (url: string) => {
        let p = cache.get(url);
        if (!p) {
          p = loadImage(url);
          cache.set(url, p);
        }
        return p;
      };

      for (let k = 0; k < n; k++) {
        const spec = cardSpecs ? cardSpecs[k % cardSpecs.length] : undefined;
        const src = spec?.image || cards[k % cards.length];
        if (!src) continue;
        getCachedImage(src).then((img) => {
          if (!alive || !img) return;
          const tex = new THREE.CanvasTexture(cardCanvas(img, k, spec));
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, maxAniso);
          mats[k].map?.dispose();
          mats[k].map = tex;
          mats[k].needsUpdate = true;
        });
      }
    }

    const clock = () => {
      if (!ready) return 0;
      if (reduced) return T.end + 2;
      return (performance.now() - startRef.current) / 1000;
    };

    // ---- drag to spin ----
    let drag = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    const onDown = (e: PointerEvent) => {
      if (reduced || clock() < T.open[1]) return;
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
      sceneEl.setPointerCapture(e.pointerId);
      sceneEl.setAttribute("data-drag", "");
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const d = (-(e.clientX - lastX) / Math.max(320, W)) * 2.2;
      drag += d;
      vel = d / Math.max(8, now - lastT);
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      sceneEl.removeAttribute("data-drag");
      if (sceneEl.hasPointerCapture(e.pointerId)) {
        sceneEl.releasePointerCapture(e.pointerId);
      }
    };
    sceneEl.addEventListener("pointerdown", onDown);
    sceneEl.addEventListener("pointermove", onMove);
    sceneEl.addEventListener("pointerup", onUp);
    sceneEl.addEventListener("pointercancel", onUp);

    const markEl = markRef.current;
    const badgeEl = badgeRef.current;
    const letters = markEl
      ? (Array.from(markEl.querySelectorAll("[data-l]")) as HTMLElement[])
      : [];
    const extras = markEl
      ? (Array.from(markEl.querySelectorAll("[data-x]")) as HTMLElement[])
      : [];
    const countEl = countRef.current;
    const cols = countEl
      ? (Array.from(countEl.querySelectorAll("[data-c]")) as HTMLElement[])
      : [];
    const navEl = navRef.current;
    const navItems = navEl
      ? (Array.from(navEl.querySelectorAll("[data-n]")) as HTMLElement[])
      : [];
    const barEl = barRef.current;
    const lines = barEl
      ? (Array.from(barEl.querySelectorAll("[data-line]")) as HTMLElement[])
      : [];
    const unders = barEl
      ? (Array.from(barEl.querySelectorAll("[data-u]")) as HTMLElement[])
      : [];
    const statEls = barEl
      ? (Array.from(barEl.querySelectorAll("[data-s]")) as HTMLElement[])
      : [];
    const slot = TAU / n;

    let raf = 0;
    let visible = true;
    let lastFrame = performance.now();

    const draw = () => {
      raf = 0;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const t = clock();

      if (markEl) {
        const big = Math.min(96, Math.max(38, W * 0.064));
        const small = W < 480 ? 18 : 20;
        const k = easeInOut3(span(t, T.shrink));
        const fs = lerp(big, small, k);
        markEl.style.fontSize = fs.toFixed(2) + "px";
        const topBig = Math.round(Math.max(16, H * 0.04));
        const topNav = (navH - small) / 2 - small * 0.05;
        markEl.style.top = lerp(topBig, topNav, k).toFixed(2) + "px";

        letters.forEach((el, i) => {
          const p = easeOut3(clamp01((t - T.markIn[0] - i * 0.08) / 0.4));
          el.style.transform =
            "translateY(" + ((1 - p) * 115).toFixed(1) + "%)";
        });
        extras.forEach((el, i) => {
          const p = easeOut3(clamp01((t - T.suffix[0] - i * 0.035) / 0.28));
          el.style.transform =
            "translateY(" + ((1 - p) * 115).toFixed(1) + "%)";
          const box = el.parentElement;
          if (box) {
            box.style.maxWidth = p >= 1 ? "none" : (p * 1.1).toFixed(3) + "em";
          }
        });

        if (brandBadge && badgeEl) {
          const settled = t >= T.links[0];
          markEl.style.opacity = settled ? "0" : "1";
          if (settled) badgeEl.setAttribute("data-shown", "");
          else badgeEl.removeAttribute("data-shown");
        }
      }

      if (countEl) {
        const c = countAt(t);
        const out = span(t, T.countOut);
        countEl.style.opacity = (1 - out).toFixed(3);
        countEl.style.transform = "translateY(" + (out * -10).toFixed(1) + "px)";
        countEl.style.visibility = out >= 1 ? "hidden" : "visible";
        cols.forEach((el, i) => {
          el.style.transform =
            "translateY(" + (-odometer(c, 2 - i) * (100 / 11)).toFixed(3) + "%)";
        });
      }

      const skyK = easeOut3(span(t, T.sky));
      if (skyRef.current) skyRef.current.style.opacity = skyK.toFixed(3);
      if (coverRef.current) {
        coverRef.current.style.opacity = (1 - skyK).toFixed(3);
      }

      // Exact frame alignment: clipPath side inset matches `--hah-g` (gutter)
      const fk = easeOut3(span(t, T.frame));
      const side = lerp(0, gutter, fk);
      sceneEl.style.clipPath =
        "inset(" +
        lerp(0, navH, fk).toFixed(1) +
        "px " +
        side.toFixed(1) +
        "px " +
        lerp(0, barH, fk).toFixed(1) +
        "px " +
        side.toFixed(1) +
        "px round " +
        lerp(0, 20, fk).toFixed(1) +
        "px)";

      if (t >= T.open[1] && !reduced) sceneEl.setAttribute("data-live", "");
      else sceneEl.removeAttribute("data-live");

      navItems.forEach((el, i) => {
        const p = easeOut3(clamp01((t - T.links[0] - i * 0.05) / 0.3));
        if (p >= 1) {
          el.style.opacity = "";
          el.style.transform = "";
          el.style.visibility = "";
          el.setAttribute("data-done", "");
          return;
        }
        el.removeAttribute("data-done");
        el.style.opacity = (p * 0.85).toFixed(3);
        el.style.transform = "translateY(" + ((1 - p) * 8).toFixed(1) + "px)";
        el.style.visibility = p > 0 ? "visible" : "hidden";
      });

      lines.forEach((el, i) => {
        const p = easeOut3(span(t, i === 0 ? T.line1 : T.line2));
        el.style.transform = "translateY(" + ((1 - p) * 115).toFixed(1) + "%)";
      });

      unders.forEach((el, i) => {
        const p = easeInOut3(clamp01((t - T.underline[0] - i * 0.08) / 0.4));
        el.style.backgroundSize = (p * 100).toFixed(1) + "% 2px";
        const sup = el.firstElementChild as HTMLElement | null;
        if (sup) sup.style.opacity = (p * 0.8).toFixed(3);
      });

      statEls.forEach((el, i) => {
        const st = stats[i];
        if (!st) return;
        const p = easeOut3(span(t, T.stats));
        const shown = span(t, [T.stats[0] - 0.12, T.stats[0] + 0.1]);
        const num = el.querySelector("b");
        if (num) {
          num.textContent =
            (st.value * p).toFixed(st.decimals || 0) + (st.suffix || "");
        }
        el.style.opacity = shown.toFixed(3);
        el.style.transform = "translateY(" + ((1 - shown) * 8).toFixed(1) + "px)";
      });

      // ---- 3D ----
      if (renderer && camera && scene && ring) {
        if (!dragging) {
          drag += vel * dt * 1000;
          vel *= Math.pow(0.0025, dt);
        }
        const pose = poseAt(t, arch, open);
        ring.position.set(0, H / 2 - pose.cy, 0);
        ring.rotation.x = -pose.tilt;
        const spin = (reduced ? 0 : spinAt(t, slot)) + drag;
        const ch = pose.card;
        const cw = (ch * 9) / 16;
        const fromY = -H / 2 - ch * 0.6 - (H / 2 - pose.cy);

        for (let k = 0; k < n; k++) {
          const m = meshes[k];
          const p = flight(t, k, n);
          m.visible = p > 0;
          if (!m.visible) continue;
          const a = cardAngle(k, n) - spin;
          const e = easeOut3(p);
          const tx = pose.r * Math.cos(a);
          const ty = pose.r * Math.sin(a);
          m.position.set(lerp(0, tx, e), lerp(fromY, ty, e), 0);
          m.rotation.z = lerp(0, a - Math.PI / 2, e);
          m.rotation.x = lerp(0.2, pose.lean, e);
          const s = lerp(0.55, 1, e);
          m.scale.set(cw * s, ch * s, 1);
          mats[k].opacity = Math.min(1, p * 5);
        }
        renderer.render(scene, camera);
      }

      if (visible && !reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    const kick = () => {
      if (!raf && visible) {
        lastFrame = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    kick();

    const ro = new ResizeObserver(() => {
      measure();
      if (!raf) draw();
    });
    ro.observe(root);

    const io = new IntersectionObserver((es) => {
      visible = es.some((e) => e.isIntersecting);
      if (visible) kick();
    });
    io.observe(root);

    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      sceneEl.removeEventListener("pointerdown", onDown);
      sceneEl.removeEventListener("pointermove", onMove);
      sceneEl.removeEventListener("pointerup", onUp);
      sceneEl.removeEventListener("pointercancel", onUp);
      geo.dispose();
      mats.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      renderer?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const digitStack = (key: string) => (
    <span className="hah-col" key={key}>
      <b data-c="">
        {Array.from({ length: 11 }, (_, i) => (
          <i key={i}>{i % 10}</i>
        ))}
      </b>
    </span>
  );

  return (
    <header
      id={id}
      ref={rootRef}
      className={"hah-root" + (className ? " " + className : "")}
      style={{ height }}
    >
      <style>{CSS}</style>
      <div ref={sceneRef} className="hah-scene" aria-hidden="true">
        <div ref={skyRef} className="hah-sky" />
        <div ref={coverRef} className="hah-cover" />
        <canvas ref={canvasRef} className="hah-canvas" />
      </div>

      <div className="hah-ui">
        <h1 ref={markRef} className="hah-mark" aria-label={name + nameSuffix}>
          {mark.map((ch, i) => (
            <span key={"m" + i} aria-hidden="true">
              <i data-l="" style={{ transform: "translateY(115%)" }}>
                {ch === " " ? "\u00A0" : ch}
              </i>
            </span>
          ))}
          {suffix.map((ch, i) => (
            <span key={"x" + i} aria-hidden="true" style={{ maxWidth: 0 }}>
              <i data-x="" style={{ transform: "translateY(115%)" }}>
                {ch === " " ? "\u00A0" : ch}
              </i>
            </span>
          ))}
        </h1>

        <div
          ref={countRef}
          className="hah-count"
          aria-hidden="true"
          style={{ opacity: 0 }}
        >
          <span className="hah-digits">
            {digitStack("h")}
            {digitStack("t")}
            {digitStack("o")}
            <span className="hah-pct">%</span>
          </span>
          <small>{loadingLabel}</small>
        </div>

        <nav
          ref={navRef}
          className="hah-nav"
          aria-label="Primary"
          data-menu-open={menuOpen}
        >
          {brandBadge && (
            <div ref={badgeRef} className="hah-brand-badge">
              {brandBadge}
            </div>
          )}

          <div className="hah-menu-panel" id={`${id}-menu`}>
            <div className="hah-links">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="hah-nav-link"
                  data-n=""
                  style={{ visibility: "hidden" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </a>
              ))}
            </div>

            {cta && (
              <a
                href={cta.href}
                className="hah-cta-pill"
                data-n=""
                style={{ visibility: "hidden" }}
                onClick={() => setMenuOpen(false)}
              >
                <span>{cta.label}</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <button
            type="button"
            className="hah-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls={`${id}-menu`}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>

        <div ref={barRef} className="hah-bar">
          <p className="hah-head">
            {headline.map((line, li) => (
              <span className="hah-line" key={li}>
                <span data-line="" style={{ transform: "translateY(115%)" }}>
                  {line.map((wd, wi) =>
                    wd.underline ? (
                      wd.href ? (
                        <a href={wd.href} className="hah-u" data-u="" key={wi}>
                          {wd.text}
                          <sup>
                            <ArrowUpRight
                              size={12}
                              strokeWidth={2}
                              style={{ display: "inline-block" }}
                              aria-hidden="true"
                            />
                          </sup>
                        </a>
                      ) : (
                        <span className="hah-u" data-u="" key={wi}>
                          {wd.text}
                          <sup>
                            <ArrowUpRight
                              size={12}
                              strokeWidth={2}
                              style={{ display: "inline-block" }}
                              aria-hidden="true"
                            />
                          </sup>
                        </span>
                      )
                    ) : (
                      <React.Fragment key={wi}>{wd.text}</React.Fragment>
                    )
                  )}
                </span>
              </span>
            ))}
          </p>
          <div className="hah-stats">
            {stats.map((s) => (
              <div
                className="hah-stat"
                data-s=""
                key={s.label}
                style={{ opacity: 0 }}
              >
                <b>{"0" + (s.suffix || "")}</b>
                <small>{s.label}</small>
              </div>
            ))}
          </div>
        </div>

        <span className="hah-sr">
          {stats
            .map(
              (s) =>
                s.value.toFixed(s.decimals || 0) +
                (s.suffix || "") +
                " " +
                s.label
            )
            .join(", ")}
        </span>
      </div>
    </header>
  );
}

export default HaloArchHero;
