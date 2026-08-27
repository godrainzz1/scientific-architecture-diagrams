#!/usr/bin/env node

import fs from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require(process.env.SHARP_MODULE ?? "sharp");

function readArg(name, fallback = undefined) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : fallback;
}

const input = readArg("--input") ?? process.argv[2];
const output = readArg("--output") ?? process.argv[3];

if (!input || !output) {
  console.error("Usage: node scripts/render_svg_png.mjs --input figure.svg --output figure.png");
  process.exit(2);
}

try {
  const inputStat = await fs.stat(input);
  const info = await sharp(input, { density: 96 }).png().toFile(output);
  const outputStat = await fs.stat(output);

  if (outputStat.size <= 0 || outputStat.mtimeMs < inputStat.mtimeMs) {
    throw new Error("PNG output is empty or older than the SVG input; export rejected.");
  }

  console.log(JSON.stringify({
    input,
    output,
    width: info.width,
    height: info.height,
    bytes: outputStat.size,
    inputMtime: inputStat.mtime.toISOString(),
    outputMtime: outputStat.mtime.toISOString(),
  }, null, 2));
} catch (error) {
  console.error(`SVG-to-PNG render failed: ${error.message}`);
  console.error("Install sharp in the active Node environment if it is unavailable.");
  process.exit(1);
}
