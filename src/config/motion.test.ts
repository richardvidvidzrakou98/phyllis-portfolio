import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSpatialTilt,
  contactGroup,
  contactItem,
  ease,
  getAccessibleTransition,
  menuContainer,
  menuItem,
  reveal,
  spatial,
  spring,
  wave,
  waveItem,
} from './motion';

test('motion presets expose configured easing, spring, reveal, menu, and contact wave variants', () => {
  assert.deepEqual(ease.reveal, [0.22, 1, 0.36, 1]);
  assert.equal(spring.spatial.type, 'spring');
  assert.equal(spring.responsive.stiffness, 300);
  assert.ok('initial' in reveal && 'animate' in reveal);
  assert.ok('hidden' in menuContainer && 'visible' in menuContainer && 'exit' in menuContainer);
  assert.ok('hidden' in menuItem && 'visible' in menuItem && 'exit' in menuItem);
  assert.ok('hidden' in contactGroup && 'visible' in contactGroup && 'exit' in contactGroup);
  assert.ok('hidden' in contactItem && 'visible' in contactItem && 'exit' in contactItem);
  assert.ok('animate' in wave && 'exit' in wave);
  assert.ok('initial' in waveItem && 'animate' in waveItem && 'exit' in waveItem);
});

test('computeSpatialTilt clamps inputs to configured spatial bounds', () => {
  const clamped = computeSpatialTilt(2, -2, false);
  assert.equal(clamped.rotateX, spatial.maxRotateX);
  assert.equal(clamped.rotateY, spatial.maxRotateY);

  const center = computeSpatialTilt(0, 0, false);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
});

test('computeSpatialTilt zeroes rotation when reduced motion is active', () => {
  const reduced = computeSpatialTilt(0.8, -0.6, true);
  assert.deepEqual(reduced, { rotateX: 0, rotateY: 0 });
});

test('getAccessibleTransition collapses duration when reduced motion is enabled', () => {
  assert.deepEqual(getAccessibleTransition(spring.spatial, true), { duration: 0 });
  assert.equal(getAccessibleTransition(spring.spatial, false), spring.spatial);
});
