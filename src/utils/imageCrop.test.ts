import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampCropOffset,
  computeCoverDimensions,
  computeFrameSize,
  computeOutputDimensions,
  computeSourceCropRect,
  resolveCropAspectRatio,
} from './imageCrop';

test('resolveCropAspectRatio returns expected ratios', () => {
  assert.equal(resolveCropAspectRatio('16:10', 1000, 1000), 1.6);
  assert.equal(resolveCropAspectRatio('4:3', 1000, 1000), 4 / 3);
  assert.equal(resolveCropAspectRatio('1:1', 1200, 800), 1);
  assert.equal(resolveCropAspectRatio('original', 1200, 800), 1.5);
});

test('computeFrameSize stays within preview bounds', () => {
  const wide = computeFrameSize(16 / 10, 400, 320);
  assert.equal(wide.width, 400);
  assert.equal(wide.height, 250);

  const tall = computeFrameSize(1 / 2, 400, 320);
  assert.equal(tall.height, 320);
  assert.equal(tall.width, 160);
});

test('computeCoverDimensions always covers the crop frame at zoom >= 1', () => {
  const dims = computeCoverDimensions(1000, 1000, 400, 250, 1);
  assert.ok(dims.width >= 400);
  assert.ok(dims.height >= 250);
  assert.equal(dims.width, 400);
  assert.equal(dims.height, 400);

  const zoomed = computeCoverDimensions(1000, 1000, 400, 250, 2);
  assert.equal(zoomed.width, 800);
  assert.equal(zoomed.height, 800);
});

test('clampCropOffset prevents dragging past image edges', () => {
  const clamped = clampCropOffset(
    { x: 999, y: -999 },
    { width: 600, height: 400 },
    { width: 400, height: 250 }
  );
  assert.deepEqual(clamped, { x: 100, y: -75 });
});

test('computeSourceCropRect computes centered and panned source bounds accurately', () => {
  const centered = computeSourceCropRect({
    naturalWidth: 1000,
    naturalHeight: 1000,
    frameWidth: 400,
    frameHeight: 250,
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
  });
  assert.equal(Math.round(centered.sx), 0);
  assert.equal(Math.round(centered.sw), 1000);
  assert.equal(Math.round(centered.sy), 188);
  assert.equal(Math.round(centered.sh), 625);

  const panned = computeSourceCropRect({
    naturalWidth: 1000,
    naturalHeight: 1000,
    frameWidth: 400,
    frameHeight: 250,
    zoom: 2,
    offsetX: 9999,
    offsetY: 9999,
  });
  assert.equal(Math.round(panned.sx), 0);
  assert.equal(Math.round(panned.sy), 0);
  assert.equal(Math.round(panned.sw), 500);
  assert.equal(Math.round(panned.sh), 313);
});

test('computeOutputDimensions caps longest edge without upscaling', () => {
  assert.deepEqual(computeOutputDimensions(3200, 2000, 1600), {
    width: 1600,
    height: 1000,
  });
  assert.deepEqual(computeOutputDimensions(800, 500, 1600), {
    width: 800,
    height: 500,
  });
});
