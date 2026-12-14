# Images

Snippets: `snippets/lib/images.ts`, `snippets/components/HeroPicture.tsx`. Scripts: `files/scripts/`.

## Originals stay out of git

- **Rule:** originals go in `images/`, which is ignored. Only the site copies in `public/images/` are committed. Keep a backup of the originals elsewhere.
- **Why:** originals are heavy and carry location and device data that git history keeps forever.
- **Check:** `git log --all --name-only --format= -- images/` prints nothing.

## Only listed photos are processed

- **Rule:** the script processes exactly the photos in `scripts/photos.config.mjs`. It deletes nothing: when a photo leaves the list, `git rm` its copies.
- **Why:** nothing is published by accident.
- **Check:** every file in `public/images/work/` belongs to a listed photo that the site uses.

## No metadata

- **Rule:** site copies carry no EXIF, ICC, XMP or C2PA. The script applies the EXIF orientation, re-encodes, and fails if anything is left.
- **Why:** EXIF can hold GPS coordinates of a customer's home.
- **Check:** `npm run images` ends with `Done`. Look at the originals' metadata before discarding it: a C2PA manifest may say a picture was made or edited with AI ([honesty.md](honesty.md)).

The byte scan covers what the script writes. Images added by hand, such as an icon or a logo, need their own check.

## WebP in several widths

- **Rule:** each photo is written in several widths, never larger than the source. File names carry the real width.
- **Why:** a phone should not download a desktop photo.
- **Check:** `npm run images` prints the widths; copy them to the photo list in code.

## `srcset` and `sizes` by hand

- **Rule:** large images use a plain `<img>` with `srcset`, `sizes`, `width` and `height`. The hero also has `fetchPriority="high"`; images below the first screen have `loading="lazy"`.
- **Why:** with `images.unoptimized`, `next/image` writes no `srcset`. `sizes` describes the width the image is drawn at: for a full-height `object-fit: cover` hero on a tall screen that is larger than the screen width.
- **Check:** in DevTools, read `currentSrc` of the image at a phone and a desktop width.

## Portrait crop through `<picture>`

- **Rule:** when a landscape hero fills a portrait screen, serve a centered crop with `<source media>`. The crop's aspect ratio stays equal to or wider than the one in the media query.
- **Why:** the sides are cut off anyway; a narrower crop would be enlarged and blurred.
- **Check:** at 390x800 `currentSrc` is the portrait file.

## The main image never starts invisible

- **Rule:** no fade, reveal or `opacity: 0` on the hero image.
- **Why:** it is usually the Largest Contentful Paint; hiding it delays the measure and the visitor.
- **Check:** `git grep -n "data-reveal" -- src` shows none on the hero.

## Every image has an origin on record

- **Rule:** `CREDITS.md` lists each image's source, author, license and edits, and says when it is illustrative or AI-generated.
- **Why:** a photo without a known license may have to come down.
- **Check:** every file under `public/images/` and every image in `src/` is covered by a line in `CREDITS.md`.
