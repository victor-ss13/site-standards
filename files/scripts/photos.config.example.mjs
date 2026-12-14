// Copy to scripts/photos.config.mjs and list the photos the site uses.
// Only the photos listed here are processed. See docs/images.md in site-standards.
const config = {
  inputDir: "images/work", // originals, never committed
  outputDir: "public/images/work", // copies without metadata, committed
  widths: [480, 828, 1200, 1600, 2048], // capped at each photo's own width
  quality: 78,
  photos: [
    // The hero: straightened, centered on a point and with a portrait crop for phones
    {
      name: "oakline-deck-01", // input: <inputDir>/<name>.jpg
      angle: 1.5, // degrees clockwise; the rotation borders are cropped away
      center: { x: 960, y: 720 }, // pixel of the straightened photo to put in the middle
      portrait: { width: 934, quality: 65 }, // centered crop, full height, no resizing
    },
    // A gallery photo: only resized
    { name: "oakline-porch-01" },
    // A file that is not .jpg
    { name: "oakline-fence-01", ext: "png" },
  ],
};

export default config;
