// Illustrates docs/images.md. In a site: src/lib/images.ts
// Paths of the copies written by scripts/process-images.mjs.

export const imageSrc = (file: string, width: number) => `/images/work/${file}-${width}.webp`;

export const imageSrcSet = (file: string, widths: readonly number[]) =>
  widths.map((width) => `${imageSrc(file, width)} ${width}w`).join(", ");

export type Photo = {
  file: string;
  widths: readonly number[]; // the widths the script printed
  width: number; // of the largest copy
  height: number;
  // Centered crop for narrow portrait screens. Its aspect ratio must stay equal to or
  // wider than the one in the media query, or object-fit: cover enlarges it
  portrait?: { file: string; width: number; media: string };
};

export const heroPhoto: Photo = {
  file: "oakline-deck-01",
  widths: [480, 828, 1200, 1600, 1920],
  width: 1920,
  height: 1440,
  portrait: {
    file: "oakline-deck-01-portrait",
    width: 934,
    media: "(max-width: 767px) and (max-aspect-ratio: 7/10)",
  },
};
