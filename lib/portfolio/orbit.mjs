export const QUARTER_TURN = Math.PI / 2;
export const wrapIndex = (index, count = 4) => ((index % count) + count) % count;
export const nearestPortal = (angle, count = 4) => wrapIndex(Math.round(angle / QUARTER_TURN), count);

// Keep rotations continuous across the 03 -> 00 boundary; never spin the long way.
export function targetAngle(current, index, count = 4) {
  const step = Math.round(current / QUARTER_TURN);
  let delta = wrapIndex(index - wrapIndex(step, count), count);
  if (delta > count / 2) delta -= count;
  return (step + delta) * QUARTER_TURN;
}

export function portalPose(index, angle) {
  const theta = index * QUARTER_TURN - angle;
  const facing = Math.cos(theta);
  return {
    x: Math.sin(theta),
    z: (facing - 1) * 210,
    rotation: Math.sin(theta) * -32,
    opacity: Math.max(0, Math.min(1, (facing + 0.55) / 0.55)),
  };
}
