import assert from 'node:assert/strict';
import test from 'node:test';
import {
  convertHex,
  formatHsl,
  formatRgb,
  hslToRgb,
  parseHex,
  rgbToHsl,
} from '../src/color.ts';

test('parses six digit hex with and without hash', () => {
  assert.deepEqual(parseHex('3366ff'), { r: 51, g: 102, b: 255 });
  assert.deepEqual(parseHex('#3366FF'), { r: 51, g: 102, b: 255 });
});

test('expands three digit hex', () => {
  assert.deepEqual(parseHex('#f80'), { r: 255, g: 136, b: 0 });
});

test('converts blue hex to hsl', () => {
  const result = convertHex('3366ff');
  assert.equal(Math.round(result.hsl.h), 225);
  assert.equal(Math.round(result.hsl.s), 100);
  assert.equal(Math.round(result.hsl.l), 60);
  assert.equal(formatHsl(result.hsl), 'hsl(225, 100%, 60%)');
});

test('formats rgb values', () => {
  assert.equal(formatRgb(parseHex('0f172a')), 'rgb(15, 23, 42)');
});

test('handles black and white without hue', () => {
  assert.deepEqual(rgbToHsl({ r: 0, g: 0, b: 0 }), { h: 0, s: 0, l: 0 });
  assert.deepEqual(rgbToHsl({ r: 255, g: 255, b: 255 }), { h: 0, s: 0, l: 100 });
});

test('round trips a few colors through hsl', () => {
  for (const hex of ['3366ff', 'f80', '0f172a', 'ffffff']) {
    const original = parseHex(hex);
    const roundTrip = hslToRgb(rgbToHsl(original));
    assert.deepEqual(roundTrip, original);
  }
});

test('rejects malformed hex', () => {
  assert.throws(() => parseHex('12'), /expected a 3 or 6 digit hex color/);
  assert.throws(() => parseHex('gggggg'), /expected a 3 or 6 digit hex color/);
});
