/**
 * Vendored GSAP Seamless Horizontal Loop Helper
 * Source: https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/ (checked 2026-12-02, HTTP 200)
 * Pinned GSAP version: 3.15.1 (Standard 'no charge' license: https://gsap.com/standard-license)
 */
import gsap from "gsap";

export interface HorizontalLoopConfig {
  repeat?: number;
  paused?: boolean;
  speed?: number;
  snap?: number | false;
  paddingRight?: number;
  reversed?: boolean;
  center?: boolean | HTMLElement;
  onChange?: (element: HTMLElement, index: number) => void;
}

export interface HorizontalLoopTimeline extends gsap.core.Timeline {
  next: (vars?: gsap.TweenVars) => gsap.core.Tween;
  previous: (vars?: gsap.TweenVars) => gsap.core.Tween;
  toIndex: (index: number, vars?: gsap.TweenVars) => gsap.core.Tween;
  current: () => number;
  times: number[];
}

export function horizontalLoop(
  items: HTMLElement[],
  config: HorizontalLoopConfig = {},
): HorizontalLoopTimeline {
  const tl = gsap.timeline({
    repeat: config.repeat,
    paused: config.paused,
    defaults: { ease: "none" },
    onReverseComplete: () => {
      tl.totalTime(tl.rawTime() + tl.duration() * 100);
    },
  }) as HorizontalLoopTimeline;

  const length = items.length;
  const startX = items[0].offsetLeft;
  const times: number[] = [];
  const widths: number[] = [];
  const spaceBefore: number[] = [];
  const xPercents: number[] = [];
  let curIndex = 0;
  let indexIsDirty = false;
  const center = config.center;
  const pixelsPerSecond = (config.speed || 1) * 100;
  const snap =
    config.snap === false
      ? (v: number) => v
      : gsap.utils.snap(config.snap || 1);
  let timeOffset = 0;
  const container =
    center === true
      ? (items[0].parentNode as HTMLElement)
      : (center as HTMLElement) || (items[0].parentNode as HTMLElement);
  let totalWidth = 0;

  const getTotalWidth = () =>
    items[length - 1].offsetLeft +
    (xPercents[length - 1] / 100) * widths[length - 1] -
    startX +
    spaceBefore[0] +
    items[length - 1].offsetWidth *
      (gsap.getProperty(items[length - 1], "scaleX") as number) +
    (config.paddingRight || 0);

  const populateWidths = () => {
    let b1 = container.getBoundingClientRect();
    let b2: DOMRect;
    items.forEach((el, i) => {
      widths[i] = parseFloat(gsap.getProperty(el, "width", "px") as string);
      xPercents[i] = snap(
        (parseFloat(gsap.getProperty(el, "x", "px") as string) / widths[i]) *
          100 +
          (gsap.getProperty(el, "xPercent") as number),
      );
      b2 = el.getBoundingClientRect();
      spaceBefore[i] = b2.left - (i ? b1.right : b1.left);
      b1 = b2;
    });
    gsap.set(items, { xPercent: (i) => xPercents[i] });
    totalWidth = getTotalWidth();
  };

  const populateOffsets = () => {
    timeOffset = center
      ? (tl.duration() * (container.offsetWidth / 2)) / totalWidth
      : 0;
    if (center) {
      times.forEach((_, i) => {
        times[i] = gsap.utils.wrap(
          0,
          tl.duration(),
          tl.labels[`label${i}`] +
            (tl.duration() * widths[i]) / 2 / totalWidth -
            timeOffset,
        );
      });
    }
  };

  const getClosest = (values: number[], value: number, wrap: number) => {
    let i = values.length;
    let closest = 1e10;
    let index = 0;
    let d: number;
    while (i--) {
      d = Math.abs(values[i] - value);
      if (d > wrap / 2) d = wrap - d;
      if (d < closest) {
        closest = d;
        index = i;
      }
    }
    return index;
  };

  const populateTimeline = () => {
    tl.clear();
    for (let i = 0; i < length; i++) {
      const item = items[i];
      const curX = (xPercents[i] / 100) * widths[i];
      const distanceToStart = item.offsetLeft + curX - startX + spaceBefore[0];
      const distanceToLoop =
        distanceToStart +
        widths[i] * (gsap.getProperty(item, "scaleX") as number);
      tl.to(
        item,
        {
          xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100),
          duration: distanceToLoop / pixelsPerSecond,
        },
        0,
      )
        .fromTo(
          item,
          {
            xPercent: snap(
              ((curX - distanceToLoop + totalWidth) / widths[i]) * 100,
            ),
          },
          {
            xPercent: xPercents[i],
            duration:
              (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
            immediateRender: false,
          },
          distanceToLoop / pixelsPerSecond,
        )
        .add(`label${i}`, distanceToStart / pixelsPerSecond);
      times[i] = distanceToStart / pixelsPerSecond;
    }
    timeOffset = container.offsetWidth / 2;
  };

  const refresh = (deep?: boolean) => {
    const progress = tl.progress();
    tl.progress(0, true);
    populateWidths();
    if (deep) populateTimeline();
    populateOffsets();
    if (deep && tl.draggable) {
      tl.time(times[curIndex], true);
    } else {
      tl.progress(progress, true);
    }
  };

  gsap.set(items, { x: 0 });
  populateWidths();
  populateTimeline();
  populateOffsets();

  const toIndex = (index: number, vars: gsap.TweenVars = {}) => {
    let targetIndex = index;
    if (Math.abs(targetIndex - curIndex) > length / 2) {
      targetIndex += targetIndex > curIndex ? -length : length;
    }
    const newIndex = gsap.utils.wrap(0, length, targetIndex);
    let time = times[newIndex];
    if (time > tl.time() !== targetIndex > curIndex && targetIndex !== curIndex) {
      time += tl.duration() * (targetIndex > curIndex ? 1 : -1);
    }
    if (time < 0 || time > tl.duration()) {
      vars.modifiers = { time: gsap.utils.wrap(0, tl.duration()) };
    }
    curIndex = newIndex;
    vars.overwrite = true;
    gsap.killTweensOf(tl);
    return vars.duration === 0
      ? (tl.time(gsap.utils.wrap(0, tl.duration(), time)) as unknown as gsap.core.Tween)
      : tl.tweenTo(time, vars);
  };

  tl.next = (vars?: gsap.TweenVars) => toIndex(curIndex + 1, vars);
  tl.previous = (vars?: gsap.TweenVars) => toIndex(curIndex - 1, vars);
  tl.current = () => (indexIsDirty ? tl.closestIndex(true) : curIndex);
  tl.toIndex = (index: number, vars?: gsap.TweenVars) => toIndex(index, vars);
  tl.closestIndex = (setCurrent?: boolean) => {
    const index = getClosest(times, tl.time(), tl.duration());
    if (setCurrent) {
      curIndex = index;
      indexIsDirty = false;
    }
    return index;
  };
  tl.times = times;

  tl.progress(1, true).progress(0, true);
  if (config.reversed) {
    tl.vars.onReverseComplete?.();
    tl.reverse();
  }

  const onResize = () => refresh(true);
  window.addEventListener("resize", onResize);
  const originalKill = tl.kill.bind(tl);
  tl.kill = (...args: Parameters<gsap.core.Timeline["kill"]>) => {
    window.removeEventListener("resize", onResize);
    return originalKill(...args);
  };

  return tl;
}
