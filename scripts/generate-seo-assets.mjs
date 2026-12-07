/**
 * Rebuilds favicon files by scaling the original app/favicon.ico artwork.
 * The picture is not redrawn. Open Graph cards stay in scripts/render-og.mjs.
 */
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const ico = await readFile(join(root, "app/favicon.ico"));
const count = ico.readUInt16LE(4);
let source = null;
let sourceSize = 0;
for (let i = 0; i < count; i += 1) {
  const entry = 6 + i * 16;
  const size = ico.readUInt8(entry) || 256;
  const length = ico.readUInt32LE(entry + 8);
  const offset = ico.readUInt32LE(entry + 12);
  if (size >= sourceSize) {
    sourceSize = size;
    source = ico.subarray(offset, offset + length);
  }
}

async function iconPng(size) {
  return sharp(source)
    .resize(size, size, { fit: "fill", kernel: "lanczos3" })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

await mkdir(join(root, "public/icons"), { recursive: true });

const iconSizes = [
  ["public/icons/favicon-16.png", 16],
  ["public/icons/favicon-32.png", 32],
  ["public/icons/apple-touch-icon.png", 180],
  ["public/icons/android-chrome-192.png", 192],
  ["public/icons/android-chrome-512.png", 512],
  ["public/icons/android-chrome-maskable-512.png", 512],
  ["public/icons/mstile-150.png", 150],
  ["public/icon.png", 512],
];

for (const [file, size] of iconSizes) {
  const png = await iconPng(size);
  await writeFile(join(root, file), png);
  console.log(file, png.length);
}

const png32 = await readFile(join(root, "public/icons/favicon-32.png"));
await copyFile(join(root, "app/favicon.ico"), join(root, "public/favicon.ico"));

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <image width="32" height="32" href="data:image/png;base64,${png32.toString("base64")}"/>
</svg>
`;
await writeFile(join(root, "public/favicon.svg"), svg);
console.log("favicon.ico kept from app/favicon.ico");
