// Tiny probe so the verifier can MEASURE real beat timings. Call from GSAP callbacks:
//   tl.to(el, { ..., duration: B.settle.dur, onStart: () => probe("s1-hero-strike","settle","start"),
//                                              onComplete: () => probe("s1-hero-strike","settle","end") })
// Where B = TIMELINES["s1-hero-strike"].beats (generated; never hard-code numbers).
export function probe(scene: string, beat: string, edge: "start" | "end") {
  if (typeof window === "undefined") return;
  const w = window as any;
  (w.__MOTION__ ??= { events: [] }).events.push({ scene, beat, edge, t: performance.now() });
}
