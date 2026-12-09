import assert from 'node:assert/strict';
import test from 'node:test';
import { formatHsl, formatRgb } from '../src/color.ts';

test('rounds hsl output for display', () => {
  assert.equal(
    formatHsl({ h: 224.7, s: 99.6, l: 59.8 }),
    'hsl(225, 100%, 60%)',
  );
});

test('keeps rgb channels as integers', () => {
  assert.equal(formatRgb({ r: 0, g: 127, b: 255 }), 'rgb(0, 127, 255)');
});
