import assert from "node:assert/strict";
import { springConstantsFromDurationBounce, simulateSpringRK4 } from "../lib/motion/spring.ts";

// Test 1: Critically damped (bounce = 0) across durations -> zeta === 1.0, zero overshoot
for (const duration of [0.3, 0.5, 1.0, 1.4]) {
  const { stiffness, damping, dampingRatio } = springConstantsFromDurationBounce(duration, 0);
  assert.ok(Math.abs(dampingRatio - 1.0) < 1e-9, `Expected zeta=1.0 for bounce=0, got ${dampingRatio}`);
  const sim = simulateSpringRK4({ stiffness, damping, totalSeconds: duration * 2.5 });
  assert.ok(sim.maxOvershoot < 1e-4, `Expected ~0 overshoot for zeta=1.0, got ${sim.maxOvershoot}`);
  assert.ok(Math.abs(sim.finalPosition) < 0.01, `Expected settle near 0, got ${sim.finalPosition}`);
}

// Test 2: Underdamped (bounce = 0.25) -> zeta === 0.75, smooth controlled overshoot (~2.8%)
{
  const { stiffness, damping, dampingRatio } = springConstantsFromDurationBounce(0.5, 0.25);
  assert.ok(Math.abs(dampingRatio - 0.75) < 1e-9, `Expected zeta=0.75, got ${dampingRatio}`);
  const sim = simulateSpringRK4({ stiffness, damping, totalSeconds: 1.5 });
  assert.ok(sim.maxOvershoot > 0.02 && sim.maxOvershoot < 0.04, `Unexpected overshoot ${sim.maxOvershoot}`);
}

// Test 3: Overdamped (bounce = -0.25) -> zeta === 1.3333..., positive damping, zero overshoot
{
  const { stiffness, damping, dampingRatio } = springConstantsFromDurationBounce(0.5, -0.25);
  assert.ok(damping > 0, `Expected positive damping, got ${damping}`);
  assert.ok(Math.abs(dampingRatio - 1 / 0.75) < 1e-9, `Expected zeta=1.3333, got ${dampingRatio}`);
  const sim = simulateSpringRK4({ stiffness, damping, totalSeconds: 1.5 });
  assert.ok(sim.maxOvershoot < 1e-6, `Overdamped spring must not overshoot, got ${sim.maxOvershoot}`);
}

console.log("OK: All spring ODE & damping-ratio invariants verified numerically.");
