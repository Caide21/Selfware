import test from 'node:test';
import assert from 'node:assert/strict';
import { nearestPortal, portalPose, QUARTER_TURN, targetAngle, wrapIndex } from '../lib/portfolio/orbit.mjs';

test('crossing the last path wraps forward by one step, not three backwards', () => {
  const last = 3 * QUARTER_TURN;
  assert.equal(targetAngle(last, 0), 4 * QUARTER_TURN);
  assert.equal(targetAngle(0, 3), -QUARTER_TURN);
});

test('negative and repeated full rotations still settle on a valid path', () => {
  for (const step of [-101, -8, -1, 0, 3, 8, 101]) {
    assert.equal(nearestPortal(step * QUARTER_TURN + 0.2), wrapIndex(step));
    assert.ok(Math.abs(targetAngle(step * QUARTER_TURN, 1) - step * QUARTER_TURN) <= Math.PI);
  }
});

test('the opposite mirror is hidden, while the selected mirror faces the visitor', () => {
  for (let selected = 0; selected < 4; selected += 1) {
    const front = portalPose(selected, selected * QUARTER_TURN);
    assert.equal(front.opacity, 1);
    assert.equal(front.x, 0);
    assert.equal(front.z, 0);
    assert.equal(portalPose(wrapIndex(selected + 2), selected * QUARTER_TURN).opacity, 0);
  }
});
