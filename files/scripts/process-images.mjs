// Writes the copies of the photos the site uses, WITHOUT metadata (EXIF, ICC, XMP, C2PA).
// Input:  <inputDir>/<name>.<ext>, only the photos listed in scripts/photos.config.mjs
// Output: <outputDir>/<name>-<width>.webp
// Usage:  npm run images
import { access, mkdir, readFile, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CONFIG_URL = new URL("./photos.config.mjs", import.meta.url);

// Byte markers that must not survive in an output file
const FORBIDDEN = ["Exif", "c2pa", "jumb", "http://ns.adobe.com/xap", "ICC_PROFILE"];

async function loadConfig() {
  try {
    await access(CONFIG_URL);
  } catch {
    throw new Error("Missing scripts/photos.config.mjs (start from photos.config.example.mjs)");
  }
  const { default: config } = await import(CONFIG_URL.href);
  if (!config?.photos?.length) throw new Error("photos.config.mjs lists no photos");
  return config;
}

async function assertClean(target) {
  const buffer = await readFile(target);
  const found = FORBIDDEN.filter((marker) => buffer.includes(marker));
  const meta = await sharp(buffer).metadata();
  for (const key of ["exif", "icc", "xmp", "iptc"]) {
    if (meta[key]) found.push(key);
  }
  if (found.length > 0) {
    await unlink(target); // never leave a file with metadata behind
    throw new Error(`${target} still has metadata: ${found.join(", ")}`);
  }
}

// Rotates and crops the largest rectangle of the same aspect ratio with no empty corners
async function straighten(source, angle) {
  const { width, height } = await sharp(source).metadata();
  const radians = (Math.abs(angle) * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const scale = Math.min(
    width / (width * cos + height * sin),
    height / (width * sin + height * cos),
  );
  const cropWidth = Math.floor(width * scale);
  const cropHeight = Math.floor(height * scale);

  const { data, info } = await sharp(source)
    .rotate(angle)
    .png() // lossless intermediate: compress only once
    .toBuffer({ resolveWithObject: true });

  return sharp(data)
    .extract({
      left: Math.round((info.width - cropWidth) / 2),
      top: Math.round((info.height - cropHeight) / 2),
      width: cropWidth,
      height: cropHeight,
    })
    .png()
    .toBuffer();
}

// Largest rectangle of the given aspect ratio with `center` in the middle
async function centerOn(source, center, aspect) {
  const { width, height } = await sharp(source).metadata();
  const halfWidth = Math.min(center.x, width - center.x);
  const halfHeight = Math.min(center.y, height - center.y);
  if (halfWidth <= 0 || halfHeight <= 0) throw new Error("center is outside the photo");
  const cropWidth = Math.floor(Math.min(2 * halfWidth, 2 * halfHeight * aspect));
  const cropHeight = Math.floor(cropWidth / aspect);

  return sharp(source)
    .extract({
      left: Math.round(center.x - cropWidth / 2),
      top: Math.round(center.y - cropHeight / 2),
      width: cropWidth,
      height: cropHeight,
    })
    .png()
    .toBuffer();
}

// Crop only, no resize, so it never upscales
async function portraitCrop(source, photo, outputDir) {
  const meta = await sharp(source).metadata();
  const { width, quality } = photo.portrait;
  if (width > meta.width) {
    throw new Error(
      `${photo.name}: portrait width ${width} is larger than the photo ${meta.width}`,
    );
  }
  const target = path.join(outputDir, `${photo.name}-portrait-${width}.webp`);
  const info = await sharp(source)
    .extract({ left: Math.round((meta.width - width) / 2), top: 0, width, height: meta.height })
    .webp({ quality, effort: 6 })
    .toFile(target);

  await assertClean(target);
  return `portrait ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`;
}

async function processPhoto(photo, config) {
  const original = path.join(config.inputDir, `${photo.name}.${photo.ext ?? "jpg"}`);

  // Apply the EXIF orientation first, so angle, center and crops refer to the upright photo
  let source = await sharp(original).rotate().png().toBuffer();
  const { width, height } = await sharp(source).metadata();
  if (photo.angle) source = await straighten(source, photo.angle);
  if (photo.center) source = await centerOn(source, photo.center, width / height);

  // File names carry the REAL generated width, so srcset is exact after a crop
  const { width: sourceWidth } = await sharp(source).metadata();
  const widths = [...new Set(config.widths.map((w) => Math.min(w, sourceWidth)))];
  const results = [];

  for (const targetWidth of widths) {
    const target = path.join(config.outputDir, `${photo.name}-${targetWidth}.webp`);
    // Without keepMetadata()/withMetadata(), sharp copies no metadata
    const info = await sharp(source)
      .resize({ width: targetWidth })
      .webp({ quality: config.quality })
      .toFile(target);

    await assertClean(target);
    results.push(`${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  }

  if (photo.portrait) results.push(await portraitCrop(source, photo, config.outputDir));

  console.log(`${photo.name}: ${results.join(" | ")}`);
}

async function main() {
  const config = await loadConfig();
  await mkdir(config.outputDir, { recursive: true });

  for (const photo of config.photos) {
    await processPhoto(photo, config);
  }

  console.log(`Done: ${config.photos.length} photos.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
