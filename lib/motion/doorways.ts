/**
 * Vendored Doorways Helpers (archReveal, doorwayPassage, shapeFlight, archPath, archAt, archPolygon)
 * Source: .agent/skills/animaxxing/references/recipes/doorways.md
 * Pinned GSAP version: 3.15.1 (Standard 'no charge' license: https://gsap.com/standard-license)
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import tokens from "./motion-tokens.json";

gsap.registerPlugin(ScrollTrigger);

export type Teardown = () => void;
export type DoorwayEffect = { timeline: gsap.core.Timeline; revert: Teardown };
export type Door = { left: number; top: number; right: number; bottom: number };
type Box = { l: number; t: number; r: number; b: number };

export const DOOR_SHARE = 0.32;
const DEFAULT_DOOR: Door = { left: 0.34, top: 0.24, right: 0.66, bottom: 0.94 };

const tenth = (v: number) => Math.round(v * 10) / 10;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  const choice = document.documentElement.dataset.motion;
  if (choice === "reduced") return true;
  if (choice === "full") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function archPath({ l, t, r, b }: Box): string {
  const rx = Math.max(0, (r - l) / 2);
  const ry = Math.min(rx, Math.max(0, b - t));
  const spring = t + ry;
  return `path('M ${tenth(l)} ${tenth(b)} L ${tenth(l)} ${tenth(spring)} A ${tenth(rx)} ${tenth(ry)} 0 0 1 ${tenth(r)} ${tenth(spring)} L ${tenth(r)} ${tenth(b)} Z')`;
}

function doorIn(element: HTMLElement, door: Door): Box {
  const w = element.clientWidth;
  const h = element.clientHeight;
  return {
    l: door.left * w,
    t: door.top * h,
    r: door.right * w,
    b: door.bottom * h,
  };
}

export function archAt(element: HTMLElement, door: Door, q: number): Box {
  const box = doorIn(element, door);
  const mix = (a: number, b: number, k: number) => a + (b - a) * k;
  if (q <= DOOR_SHARE) {
    const k = q / DOOR_SHARE;
    const middle = (box.l + box.r) / 2;
    return {
      l: mix(middle, box.l, k),
      t: mix(box.b, box.t, k),
      r: mix(middle, box.r, k),
      b: box.b,
    };
  }
  const w = element.clientWidth;
  const h = element.clientHeight;
  const radius = w / 2 + 2;
  const cover = { l: -2, t: -radius - 2, r: w + 2, b: h + 2 };
  const k = (q - DOOR_SHARE) / (1 - DOOR_SHARE);
  const foot = Math.min(1, k / 0.35);
  return {
    l: mix(box.l, cover.l, k),
    t: mix(box.t, cover.t, k),
    r: mix(box.r, cover.r, k),
    b: mix(box.b, cover.b, foot),
  };
}

export function archPolygon(ratio: number, points = 28): string {
  const ry = Math.min(100, 50 * ratio);
  const out: string[] = [];
  for (let i = 0; i <= points; i++) {
    const a = Math.PI - (Math.PI * i) / points;
    out.push(`${tenth(50 + 50 * Math.cos(a))}% ${tenth(ry - ry * Math.sin(a))}%`);
  }
  out.push("100% 100%", "0% 100%");
  return `polygon(${out.join(", ")})`;
}

export interface ArchRevealOptions {
  door?: Door;
  duration?: number;
  out?: boolean;
  from?: number;
}

export function archReveal(
  frame: HTMLElement,
  {
    door = DEFAULT_DOOR,
    duration = tokens.durations.heroIntro,
    out = false,
    from = tokens.settle.hero,
  }: ArchRevealOptions = {},
): DoorwayEffect {
  const timeline = gsap.timeline();
  const inner = frame.querySelector<HTMLElement>("[data-reveal-inner], img, video");
  const saved = frame.style.clipPath;

  const restore = () => {
    frame.style.clipPath = saved;
    if (inner) gsap.set(inner, { clearProps: "transform,scale" });
  };

  if (prefersReducedMotion()) {
    if (out) timeline.set(frame, { clipPath: "inset(50%)" });
    return { timeline, revert: () => (timeline.kill(), restore()) };
  }

  let q = out ? 1 : 0;
  const state = {
    get q() {
      return q;
    },
    set q(value: number) {
      q = value;
      frame.style.clipPath = archPath(archAt(frame, door, value));
    },
  };
  state.q = q;

  if (out) {
    timeline
      .to(state, { q: DOOR_SHARE, duration: duration * 0.4, ease: "power2.in" }, 0)
      .to(state, { q: 0, duration: duration * 0.2, ease: "power2.in" }, duration * 0.4);
  } else {
    timeline
      .to(state, { q: DOOR_SHARE, duration: duration * 0.4, ease: "power3.out" }, 0)
      .to(state, { q: 1, duration: duration * 0.65, ease: "power3.inOut" }, duration * 0.42);
    if (inner) {
      timeline.fromTo(
        inner,
        { scale: from, transformOrigin: "50% 100%" },
        { scale: 1, duration: duration * 1.05, ease: "power2.out" },
        0,
      );
    }
    timeline.call(restore, [], duration * 1.07);
  }

  return {
    timeline,
    revert: () => {
      timeline.kill();
      restore();
    },
  };
}

export type DoorwayPassageOptions = {
  door: Door;
  glow?: HTMLElement;
  trigger?: Element;
  scroller?: Element | Window;
  start?: string;
  end?: string;
  scrub?: number | boolean;
};

export function doorwayPassage(
  stage: HTMLElement,
  next: HTMLElement,
  { door, glow, trigger, scroller, start = "top top", end = "bottom bottom", scrub = true }: DoorwayPassageOptions,
): DoorwayEffect {
  const reduced = prefersReducedMotion();
  const saved = next.style.clipPath;
  let q = DOOR_SHARE;
  const state = {
    get q() {
      return q;
    },
    set q(value: number) {
      q = value;
      next.style.clipPath = archPath(archAt(stage, door, value));
    },
  };

  const place = () => {
    if (!glow) return;
    const box = doorIn(stage, door);
    Object.assign(glow.style, {
      left: `${box.l}px`,
      top: `${box.t}px`,
      width: `${box.r - box.l}px`,
      height: `${box.b - box.t}px`,
    });
  };

  const timeline = gsap.timeline({
    defaults: { ease: tokens.easings.scrubbed },
    scrollTrigger: {
      trigger: trigger ?? stage,
      scroller,
      start,
      end,
      scrub,
      invalidateOnRefresh: true,
      onRefresh: () => {
        place();
        if (!reduced) state.q = q;
      },
    },
  });

  if (reduced) {
    timeline.fromTo(next, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 });
  } else {
    place();
    state.q = DOOR_SHARE;
    if (glow) {
      timeline
        .fromTo(glow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0)
        .to(glow, { autoAlpha: 0, duration: 0.25 }, 0.15);
    }
    timeline
      .fromTo(next, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.15)
      .fromTo(state, { q: DOOR_SHARE }, { q: 1, duration: 0.7, ease: tokens.easings.scrubbed }, 0.15)
      .to({}, { duration: 0.15 }, 0.85);
  }

  return {
    timeline,
    revert() {
      timeline.scrollTrigger?.kill();
      timeline.kill();
      next.style.clipPath = saved;
      gsap.set(next, { clearProps: "opacity,visibility" });
      if (glow) {
        gsap.set(glow, { clearProps: "opacity,visibility" });
        for (const name of ["left", "top", "width", "height"]) {
          glow.style.removeProperty(name);
        }
      }
    },
  };
}

export type ShapeFlightOptions = {
  duration?: number;
  ease?: string;
  layer?: HTMLElement;
};

type Point = [number, number];

function polygonOf(frame: HTMLElement): Point[] | null {
  const clip = getComputedStyle(frame).clipPath;
  if (!clip.startsWith("polygon(")) return null;
  const box = frame.getBoundingClientRect();
  const points: Point[] = [];
  for (const [, x, xu, y, yu] of clip.matchAll(/(-?[\d.]+)(%|px) (-?[\d.]+)(%|px)/g)) {
    points.push([
      xu === "%" ? Number(x) : (Number(x) / box.width) * 100,
      yu === "%" ? Number(y) : (Number(y) / box.height) * 100,
    ]);
  }
  return points.length > 2 ? points : null;
}

export function pressToEdges(points: Point[]): Point[] {
  return points.map(([x, y]) =>
    Math.min(x, 100 - x) < Math.min(y, 100 - y)
      ? [x < 50 ? 0 : 100, y]
      : [x, y < 50 ? 0 : 100],
  );
}

export function shapeFlight(
  source: HTMLElement,
  target: HTMLElement,
  { duration = 0.7, ease = tokens.easings.move, layer = document.body }: ShapeFlightOptions = {},
): DoorwayEffect {
  const timeline = gsap.timeline();
  const image = source.querySelector<HTMLImageElement>("img");
  if (prefersReducedMotion() || !image) return { timeline, revert: () => timeline.kill() };
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const landing = polygonOf(target);
  const leaving = polygonOf(source);
  const shape = landing ?? leaving ?? [[0, 0], [100, 0], [100, 100], [0, 100]];
  const fromPoints = landing ? pressToEdges(shape) : shape;
  const toPoints = landing ? shape : pressToEdges(shape);
  const all = {
    l: Math.min(from.left, to.left),
    t: Math.min(from.top, to.top),
    r: Math.max(from.right, to.right),
    b: Math.max(from.bottom, to.bottom),
  };
  const polygon = (points: Point[], box: DOMRect) =>
    `polygon(${points
      .map(([x, y]) => `${tenth(box.left - all.l + (x / 100) * box.width)}px ${tenth(box.top - all.t + (y / 100) * box.height)}px`)
      .join(", ")})`;

  const copy = document.createElement("div");
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, {
    position: "fixed",
    left: `${all.l}px`,
    top: `${all.t}px`,
    width: `${all.r - all.l}px`,
    height: `${all.b - all.t}px`,
    pointerEvents: "none",
    zIndex: "1000",
  });
  const ratio =
    image.naturalWidth && image.naturalHeight
      ? image.naturalWidth / image.naturalHeight
      : to.width / to.height;
  const cover = (box: DOMRect) => Math.max(box.width, box.height * ratio);
  const width = cover(to);
  const picture = image.cloneNode() as HTMLImageElement;
  picture.removeAttribute("id");
  picture.alt = "";
  Object.assign(picture.style, {
    position: "absolute",
    maxWidth: "none",
    objectFit: "fill",
    margin: "0",
    width: `${width}px`,
    height: `${width / ratio}px`,
    left: `${to.left - all.l + (to.width - width) / 2}px`,
    top: `${to.top - all.t + (to.height - width / ratio) / 2}px`,
  });
  copy.append(picture);
  layer.append(copy);

  const shown = [source.style.visibility, target.style.visibility];
  source.style.visibility = target.style.visibility = "hidden";
  let done = false;
  const land = () => {
    if (done) return;
    done = true;
    copy.remove();
    [source.style.visibility, target.style.visibility] = shown;
  };
  timeline
    .fromTo(copy, { clipPath: polygon(fromPoints, from) }, { clipPath: polygon(toPoints, to), duration, ease }, 0)
    .fromTo(
      picture,
      {
        x: from.left + from.width / 2 - (to.left + to.width / 2),
        y: from.top + from.height / 2 - (to.top + to.height / 2),
        scale: cover(from) / width,
        transformOrigin: "50% 50%",
      },
      { x: 0, y: 0, scale: 1, duration, ease },
      0,
    )
    .call(land, [], duration);

  return { timeline, revert: () => (timeline.kill(), land()) };
}
