// Builds the link preview image (Open Graph, 1200x630): a photo under a veil, with the
// brand mark in the middle. No text, so it serves every language. No metadata.
// Input:  the photo and the mark named in scripts/share-image.config.mjs
// Output: the JPEG named there
// Usage:  node scripts/make-share-image.mjs
import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CONFIG_URL = new URL("./share-image.config.mjs", import.meta.url);

const WIDTH = 1200;
const HEIGHT = 630;
const MAX_BYTES = 300 * 1024;
const FORBIDDEN = ["Exif", "c2pa", "jumb", "http://ns.adobe.com/xap", "ICC_PROFILE"];

async function loadConfig() {
  try {
    await access(CONFIG_URL);
  } catch {
    throw new Error(
      "Missing scripts/share-image.config.mjs (start from share-image.config.example.mjs)",
    );
  }
  return (await import(CONFIG_URL.href)).default;
}

// Rasterizes the mark at the target height; the density keeps an SVG sharp
async function renderMark(file, height) {
  const meta = await sharp(file).metadata();
  const density =
    meta.format === "svg" ? Math.min(Math.max((72 * height) / meta.height, 1), 100000) : 72;
  return sharp(file, { density }).resize({ height }).png().toBuffer();
}

async function main() {
  const config = await loadConfig();

  const layers = [
    {
      input: {
        create: {
          width: WIDTH,
          height: HEIGHT,
          channels: 4,
          background: { ...hexToRgb(config.veilColor), alpha: config.veilOpacity },
        },
      },
    },
  ];
  if (config.mark) {
    layers.push({ input: await renderMark(config.mark, config.markHeight), gravity: "centre" });
  }

  const composed = await sharp(config.photo)
    .resize({ width: WIDTH, height: HEIGHT, fit: "cover", position: "centre" })
    .composite(layers)
    .flatten({ background: config.veilColor })
    .png() // lossless intermediate
    .toBuffer();

  // Without keepMetadata()/withMetadata(), sharp copies no metadata
  const jpeg = await sharp(composed).jpeg({ quality: 82, mozjpeg: true }).toBuffer();

  if (jpeg.length >= MAX_BYTES) {
    throw new Error(`${config.output} would have ${jpeg.length} bytes (limit ${MAX_BYTES})`);
  }
  const found = FORBIDDEN.filter((marker) => jpeg.includes(marker));
  if (found.length > 0) {
    throw new Error(`${config.output} still has metadata: ${found.join(", ")}`);
  }

  await mkdir(path.dirname(config.output), { recursive: true });
  await writeFile(config.output, jpeg);
  console.log(`${config.output}: ${WIDTH}x${HEIGHT} ${Math.round(jpeg.length / 1024)}KB`);
}

function hexToRgb(hex) {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!match) throw new Error(`veilColor must be #rrggbb, got ${hex}`);
  const [r, g, b] = match.slice(1).map((pair) => parseInt(pair, 16));
  return { r, g, b };
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
