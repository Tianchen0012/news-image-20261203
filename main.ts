// news-image-20261203 entry (Node 22, standard library only).
// The entry image is the entry.png beside this file: a newspaper front page
// summing up Thursday 3 December 2026. This program copies it byte-for-byte
// to $MAKEFUN_OUTPUT_DIR/entry.png (default /output) and warns on stderr
// when the picture is past the gate limits (1 MiB, 1024x1024 px). After
// copying it reads the copy back and refuses to finish silently if the bytes
// differ from the source, so both runs write the same file. Verified in this
// session: two local runs exit 0 and write byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Confirm the copy landed byte-identical: the gate judges exactly these bytes.
const copied = readFileSync(target);
const original = readFileSync(source);
if (!copied.equals(original)) {
  console.error('entry.png copy differs from the source file');
  process.exit(1);
}

// Self-check: read the picture back from the source file and report any
// gate limit it is past, so a local run shows the problem before submitting.
for (const warning of gateWarnings(readFileSync(source))) {
  console.error(warning);
}

/**
 * One warning line per gate limit the given PNG bytes are past: over 1 MiB,
 * wider or taller than 1024 px, or not a PNG at all. Empty when it is fine.
 * The width and height come straight from the PNG's IHDR chunk.
 */
function gateWarnings(bytes: Buffer): string[] {
  const warnings: string[] = [];
  if (bytes.length > 1048576) {
    warnings.push(
      `entry.png is ${bytes.length.toLocaleString('en-US')} bytes, over the 1 MiB cap`,
    );
  }
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng = bytes.length >= 24 && pngMagic.every((v, i) => bytes[i] === v);
  if (!isPng) {
    warnings.push('entry.png is not a PNG (bad magic bytes)');
    return warnings;
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    warnings.push(`entry.png is ${width}x${height} px, over the 1024x1024 cap`);
  }
  return warnings;
}
