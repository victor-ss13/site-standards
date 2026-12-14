// Copy to scripts/share-image.config.mjs. See docs/seo.md in site-standards.
const config = {
  photo: "public/images/work/oakline-deck-01-1600.webp", // a processed copy, not an original
  mark: "scripts/share-mark.svg", // the brand mark (SVG or PNG), or null for none
  markHeight: 340, // fits in the centered 630x630 square that some apps crop to
  veilColor: "#101010", // a theme color from DESIGN.md
  veilOpacity: 0.6, // 0 to 1
  output: "public/images/share.jpg",
};

export default config;
