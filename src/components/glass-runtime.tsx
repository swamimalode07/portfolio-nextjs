"use client";

import { useEffect } from "react";

/**
 * Drives every `.glass` surface on the page:
 *  - state from the theme (light glass + dark ink, or dark glass + light ink),
 *  - tint raised until primary ink meets 4.5:1 over the worst-case backdrop,
 *  - rim lens in Chromium (SVG displacement map in backdrop-filter),
 *    with a tint fallback elsewhere.
 * Surfaces opt in with the `glass` class; markup is untouched.
 *
 * The backdrop here is live page content, which can't be sampled, so ink
 * comes from the theme, the tint starts dense, and the contrast floor
 * assumes the worst case (black under dark ink, white under light ink).
 */

type RGB = [number, number, number];
type State = "light" | "shaded" | "dark";

const TINT_STRENGTH = 0.2;
const CONTRAST_FLOOR = 4.5;
const TINT_CAP = 0.92;
const RIM_MAX = 17;
const BEND = 0.35;
const FALLBACK_TINT = 0.08;

// Per state: tint colour, dense tint, backdrop brightness, primary ink.
const MATERIAL: Record<State, { tint: RGB; dense: number; bright: number; ink: RGB; inkA: number }> = {
  light: { tint: [255, 255, 255], dense: 0.04, bright: 1.01, ink: [0, 0, 0], inkA: 0.86 },
  shaded: { tint: [16, 18, 22], dense: 0.06, bright: 0.97, ink: [255, 255, 255], inkA: 0.94 },
  dark: { tint: [20, 20, 24], dense: 0.08, bright: 0.96, ink: [255, 255, 255], inkA: 0.94 },
};

const over = (fg: RGB, a: number, bg: RGB): RGB => [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)) as RGB;

function luminance([r, g, b]: RGB) {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: RGB, b: RGB) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Lowest tint opacity at which primary ink over the worst backdrop meets the floor. */
function tintFor(state: State, extra: number) {
  const m = MATERIAL[state];
  const darkInk = luminance(m.ink) < 0.5;
  const worst: RGB = darkInk ? [0, 0, 0] : ([255, 255, 255].map((c) => Math.min(255, c * m.bright)) as RGB);
  const start = Math.min(TINT_CAP, m.dense * TINT_STRENGTH + extra);
  for (let a = start; a < TINT_CAP; a += 0.002) {
    const glass = over(m.tint, a, worst);
    if (contrast(over(m.ink, m.inkA, glass), glass) >= CONTRAST_FLOOR) return a;
  }
  return TINT_CAP;
}

/** Chromium is the only engine that runs SVG filters inside backdrop-filter. */
function isChromium() {
  const uaData = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData;
  if (uaData) return uaData.brands.some((b) => b.brand === "Chromium");
  return /Chrome\/\d+/.test(navigator.userAgent) && !/Firefox|FxiOS/.test(navigator.userAgent);
}

/**
 * Displacement map for the rim lens. A point d px in from the edge samples
 * the backdrop further inward by BEND·rim·(1 − d/rim)^2.6; nothing past the
 * rim. Red = horizontal push, green = vertical, 128 = none.
 */
function buildMap(w: number, h: number, radius: number, rim: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(w, h);
  const maxPush = BEND * rim;
  const bx = w / 2;
  const by = h / 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - bx;
      const py = y + 0.5 - by;
      const qx = Math.abs(px) - bx + radius;
      const qy = Math.abs(py) - by + radius;
      const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const inside = -(outside + Math.min(Math.max(qx, qy), 0) - radius);
      let dx = 0;
      let dy = 0;
      if (inside > 0 && inside < rim) {
        const push = maxPush * (1 - inside / rim) ** 2.6;
        // Outward normal of the rounded rect; the lens pulls the opposite way.
        let nx: number;
        let ny: number;
        if (qx > 0 && qy > 0) {
          const len = Math.hypot(qx, qy) || 1;
          nx = (qx / len) * Math.sign(px);
          ny = (qy / len) * Math.sign(py);
        } else if (qx > qy) {
          nx = Math.sign(px);
          ny = 0;
        } else {
          nx = 0;
          ny = Math.sign(py);
        }
        dx = -nx * push;
        dy = -ny * push;
      }
      const i = (y * w + x) * 4;
      img.data[i] = 128 + (dx / maxPush) * 127;
      img.data[i + 1] = 128 + (dy / maxPush) * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { url: canvas.toDataURL("image/png"), scale: 2 * maxPush };
}

const SVG_NS = "http://www.w3.org/2000/svg";
const lensCache = new Map<string, Promise<string | null>>();
let lensCount = 0;

/** Filter id for a surface size; built once per size/radius/rim and cached. */
function lensFor(w: number, h: number, radius: number, rim: number) {
  const key = `${w}x${h}-r${radius}-rim${rim}`;
  const cached = lensCache.get(key);
  if (cached) return cached;

  const promise = (async () => {
    const map = buildMap(w, h, radius, rim);
    if (!map) return null;
    const img = new Image();
    img.src = map.url;
    await img.decode();

    let svg = document.querySelector<SVGSVGElement>("svg#glass-lenses");
    if (!svg) {
      const created = document.createElementNS(SVG_NS, "svg");
      created.id = "glass-lenses";
      created.setAttribute("aria-hidden", "true");
      created.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");
      document.body.appendChild(created);
      svg = created;
    }
    const id = `glass-lens-${++lensCount}`;
    const filter = document.createElementNS(SVG_NS, "filter");
    filter.id = id;
    for (const [k, v] of Object.entries({
      x: "0",
      y: "0",
      width: String(w),
      height: String(h),
      filterUnits: "userSpaceOnUse",
      primitiveUnits: "userSpaceOnUse",
      "color-interpolation-filters": "sRGB",
    }))
      filter.setAttribute(k, v);
    const feImage = document.createElementNS(SVG_NS, "feImage");
    for (const [k, v] of Object.entries({
      href: map.url,
      x: "0",
      y: "0",
      width: String(w),
      height: String(h),
      preserveAspectRatio: "none",
      result: "map",
    }))
      feImage.setAttribute(k, v);
    const displace = document.createElementNS(SVG_NS, "feDisplacementMap");
    for (const [k, v] of Object.entries({
      in: "SourceGraphic",
      in2: "map",
      scale: String(map.scale),
      xChannelSelector: "R",
      yChannelSelector: "G",
    }))
      displace.setAttribute(k, v);
    filter.append(feImage, displace);
    svg.appendChild(filter);
    return id;
  })();

  lensCache.set(key, promise);
  return promise;
}

function update(el: HTMLElement, lens: boolean) {
  const state: State = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  el.dataset.glassState = state;
  el.style.setProperty("--g-tint", tintFor(state, lens ? 0 : FALLBACK_TINT).toFixed(3));
  if (!lens) {
    el.dataset.lens = "fallback";
    return;
  }

  const r = el.getBoundingClientRect();
  const w = Math.round(r.width);
  const h = Math.round(r.height);
  const short = Math.min(w, h);
  if (short < 32) {
    el.style.removeProperty("--glass-lens");
    return;
  }
  const rim = Math.max(4, Math.min(RIM_MAX, short / 3.5));
  const cssRadius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  const radius = Math.max(rim, Math.min(cssRadius, short / 2));
  lensFor(w, h, Math.round(radius * 10) / 10, Math.round(rim * 10) / 10).then((id) => {
    if (id) el.style.setProperty("--glass-lens", `url(#${id})`);
  });
}

export function GlassRuntime() {
  useEffect(() => {
    const lens = isChromium();
    const surfaces = [...document.querySelectorAll<HTMLElement>(".glass")];
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => surfaces.forEach((el) => update(el, lens)));
    };

    const ro = new ResizeObserver(schedule);
    surfaces.forEach((el) => ro.observe(el));
    const themeObserver = new MutationObserver(schedule);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return null;
}
