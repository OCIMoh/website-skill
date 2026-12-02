/**
 * Numerically verified WWDC 2018 Session 803 Spring Conversion & RK4 ODE Solver.
 * Note: GSAP uses token easings by default (no native interruptible physics spring ease);
 * use this only when an approved blueprint explicitly requires interruptible gesture springs
 * (or add `motion` library if full UI spring orchestration is approved).
 */

export interface SpringConstants {
  mass: number;
  stiffness: number;
  damping: number;
  dampingRatio: number;
}

export function springConstantsFromDurationBounce(
  duration: number,
  bounce = 0,
  mass = 1,
): SpringConstants {
  if (duration <= 0) throw new RangeError("Spring duration must be > 0");
  if (bounce <= -1 || bounce >= 1) throw new RangeError("Bounce must be within (-1, 1)");
  const stiffness = mass * ((2 * Math.PI) / duration) ** 2;
  const dampingRatio = bounce >= 0 ? 1 - bounce : 1 / (1 + bounce);
  const damping = 2 * dampingRatio * Math.sqrt(mass * stiffness);
  return { mass, stiffness, damping, dampingRatio };
}

export function simulateSpringRK4({
  stiffness,
  damping,
  mass = 1,
  initialPosition = 1,
  initialVelocity = 0,
  dt = 0.001,
  totalSeconds = 1.5,
}: {
  stiffness: number;
  damping: number;
  mass?: number;
  initialPosition?: number;
  initialVelocity?: number;
  dt?: number;
  totalSeconds?: number;
}): { minPosition: number; maxOvershoot: number; finalPosition: number } {
  let x = initialPosition;
  let v = initialVelocity;
  let minPosition = x;
  const steps = Math.floor(totalSeconds / dt);
  const accel = (pos: number, vel: number) => (-stiffness * pos - damping * vel) / mass;

  for (let i = 0; i < steps; i++) {
    const a1 = accel(x, v);
    const x2 = x + 0.5 * dt * v;
    const v2 = v + 0.5 * dt * a1;
    const a2 = accel(x2, v2);
    const x3 = x + 0.5 * dt * v2;
    const v3 = v + 0.5 * dt * a2;
    const a3 = accel(x3, v3);
    const x4 = x + dt * v3;
    const v4 = v + dt * a3;
    const a4 = accel(x4, v4);
    x += (dt / 6) * (v + 2 * v2 + 2 * v3 + v4);
    v += (dt / 6) * (a1 + 2 * a2 + 2 * a3 + a4);
    if (x < minPosition) minPosition = x;
  }

  return {
    minPosition,
    maxOvershoot: Math.max(0, -minPosition),
    finalPosition: x,
  };
}
