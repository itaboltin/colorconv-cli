# colorconv-cli

A small TypeScript command line tool for turning hex colors into RGB and HSL. It is meant as a readable example of parsing input, separating conversion logic from the CLI, and testing pure functions with Node's built-in test runner.

## Quick start

Run it directly with Node 22:

```sh
node --experimental-strip-types src/cli.ts 3366ff --to hsl
```

Output:

```text
hsl(225, 100%, 60%)
```

If you install it locally, the package exposes a `colorconv` command:

```sh
npm install -g .
colorconv 3366ff --to hsl
```

## What it does

The converter accepts three- and six-digit hex values, with or without a leading `#`. It prints one of three formats:

- `--to hsl` for the hue, saturation, and lightness form
- `--to rgb` for the red, green, and blue form
- `--to both` when you want both values on one line

The default target is `hsl`, so the shortest useful command is:

```sh
node --experimental-strip-types src/cli.ts f80
```

```text
hsl(32, 100%, 50%)
```

## Options

| Option | Values | Default | Notes |
| --- | --- | --- | --- |
| `--to` | `hsl`, `rgb`, `both` | `hsl` | Picks the output format |
| `--help`, `-h` | none | none | Prints usage and exits |

Exit code `0` means the conversion succeeded. Exit code `1` means the input or option was invalid.

## Examples

```sh
node --experimental-strip-types src/cli.ts 0f172a --to rgb
# rgb(15, 23, 42)

node --experimental-strip-types src/cli.ts 3366ff --to both
# rgb(51, 102, 255) / hsl(225, 100%, 60%)

node --experimental-strip-types src/cli.ts nope
# expected a 3 or 6 digit hex color, got 'nope'
```

## How it works

`src/color.ts` contains the pure conversion functions. `parseHex` checks the shape of the string and expands short hex values. `rgbToHsl` follows the usual max/min formula, and `formatHsl` rounds only when it prints. Keeping those steps separate makes the tests easier to read.

`src/cli.ts` handles arguments with `node:util.parseArgs`, validates the `--to` value, and maps errors to a short message plus the usage block.

## Project layout

```text
src/color.ts         parsing and conversion functions
src/cli.ts           command line entry point
tests/color.test.ts  node:test coverage for the converter
```

## Development and tests

Clone the repository and run the tests with Node 22:

```sh
git clone https://github.com/itaboltin/colorconv-cli.git
cd colorconv-cli
npm test
```

The test script uses `node --experimental-strip-types --test`. There are no runtime or development dependencies beyond Node itself.

## Limitations and license

This is a small learning project. It does not handle named CSS colors, alpha channels, or color spaces other than sRGB. Released under the MIT license; see `LICENSE`.
