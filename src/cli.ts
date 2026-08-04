#!/usr/bin/env -S node --experimental-strip-types
import { parseArgs } from 'node:util';
import { convertHex, formatHsl, formatRgb } from './color.ts';

const USAGE = `Usage: colorconv <hex> [--to rgb|hsl|both]

Examples:
  colorconv 3366ff --to hsl
  colorconv f80 --to rgb
  colorconv 0f172a --to both`;

function fail(message: string): never {
  console.error(message);
  console.error(USAGE);
  process.exit(1);
}

function main(argv: string[]): void {
  let parsed: ReturnType<typeof parseArgs>;

  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        to: { type: 'string', default: 'hsl' },
        help: { type: 'boolean', short: 'h' },
      },
    });
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }

  if (parsed.values.help) {
    console.log(USAGE);
    return;
  }

  const [hex] = parsed.positionals;

  if (!hex) {
    fail('missing hex color');
  }

  const target = parsed.values.to;

  if (target !== 'rgb' && target !== 'hsl' && target !== 'both') {
    fail(`unknown output '${target}'`);
  }

  try {
    const result = convertHex(hex);

    if (target === 'rgb') {
      console.log(formatRgb(result.rgb));
    } else if (target === 'hsl') {
      console.log(formatHsl(result.hsl));
    } else {
      console.log(`${formatRgb(result.rgb)} / ${formatHsl(result.hsl)}`);
    }
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }
}

main(process.argv.slice(2));
