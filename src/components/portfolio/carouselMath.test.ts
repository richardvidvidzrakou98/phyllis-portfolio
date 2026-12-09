import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCircularSlideDistance,
  computeSlideSpatialTransform,
} from './carouselMath';

test('computeCircularSlideDistance wraps cleanly across loop boundaries', () => {
  assert.equal(computeCircularSlideDistance(0, 0, 4), 0);
  assert.equal(computeCircularSlideDistance(0.75, 0, 4), -1);
  assert.equal(computeCircularSlideDistance(0, 0.75, 4), 1);
  assert.equal(computeCircularSlideDistance(0.25, -0.25, 4), -2);
});

test('computeSlideSpatialTransform returns full presence for centered active slide', () => {
  const center = computeSlideSpatialTransform(0, false, false);
  assert.equal(center.scale, 1);
  assert.equal(center.opacity, 1);
  assert.equal(center.rotateY, 0);
});

test('computeSlideSpatialTransform applies inward Y-rotation and reduced rotation on mobile', () => {
  const desktopRight = computeSlideSpatialTransform(1, false, false);
  const desktopLeft = computeSlideSpatialTransform(-1, false, false);
  const mobileRight = computeSlideSpatialTransform(1, true, false);

  assert.ok(desktopRight.scale < 1 && desktopRight.scale >= 0.9);
  assert.equal(desktopRight.rotateY, -desktopLeft.rotateY);
  assert.ok(Math.abs(mobileRight.rotateY) < Math.abs(desktopRight.rotateY));
});

test('computeSlideSpatialTransform disables 3D rotation when reduced motion is enabled', () => {
  const reduced = computeSlideSpatialTransform(1, false, true);
  assert.equal(reduced.rotateY, 0);
});
