# SEO and link previews

Snippets: `snippets/config/site.example.ts`, `snippets/i18n/metadata.ts`, `snippets/app/sitemap.ts`, `snippets/app/robots.ts`, `snippets/components/LocalBusinessJsonLd.tsx`.

## Metadata and Open Graph per language

- **Rule:** each language has its own title, description, `og:url` and `og:locale`, with `metadataBase` set to the production URL.
- **Why:** the preview in a chat app is often the first thing a customer sees.
- **Check:** in `out/*.html`, `og:url` and `og:image` are absolute and on the right domain.

## Link preview image

- **Rule:** a 1200x630 JPEG under 300 KB, without metadata, at `public/images/share.jpg`, built by `scripts/make-share-image.mjs` from `scripts/share-image.config.mjs`. No text in it, so it serves every language; keep the mark inside the central square.
- **Why:** without it apps show nothing or a random crop.
- **Check:** `node scripts/make-share-image.mjs` succeeds; after publishing, send the link to yourself in a chat app.

## Preview switch

- **Rule:** `preview` in `config/site.ts` stays `true` until the owner approves. While it is:

|                     | `preview: true`              | `preview: false`                    |
| ------------------- | ---------------------------- | ----------------------------------- |
| Pages               | `noindex, nofollow`          | no robots tag                       |
| `robots.txt`        | allows crawling              | allows crawling, points to sitemap  |
| `sitemap.xml`       | written, with no URL in it   | one entry per language              |
| Notice on the page  | visible                      | absent                              |

- **Why:** an unapproved site must not appear in search. Crawling stays allowed because a crawler must read a page to see its `noindex`.
- **Check:** build with each value and compare `out/robots.txt`, `out/sitemap.xml` and the `<head>` of `out/index.html`. The notice text is `footer.previewNotice` in the dictionary; render it in the footer.

The static export always writes `sitemap.xml`; in preview it is an empty list that nothing points to.

## Sitemap and robots are built as files

- **Rule:** `app/sitemap.ts` and `app/robots.ts` export `dynamic = "force-static"`.
- **Why:** they are route handlers, and a static export only writes static ones.
- **Check:** both appear as `○` in the build output, and in `out/`.

## Structured data

- **Rule:** one `LocalBusiness` JSON-LD block built from the config: name, URL, phone, area served and opening hours. Add an address only if the business publishes one. **Never** `aggregateRating` or `review`.
- **Why:** it must match the page. Ratings a business publishes about itself are not eligible for review stars under Google's guidelines, and copied ratings go stale or look invented.
- **Check:** `git grep -n -E "aggregateRating|\"review\"" -- src` returns nothing; validate the published URL with the Schema.org validator.

## `hreflang` with more than one language

- **Rule:** every language page links to all of them and has an `x-default`. With one language, no `hreflang`.
- **Why:** search engines then show each visitor the right language.
- **Check:** `grep -o 'hrefLang="[^"]*"' out/index.html`.

## The 404

- **Rule:** do not set robots metadata on the 404: Next.js adds `noindex` itself.
- **Why:** a second tag adds nothing.
- **Check:** `out/404.html` has `<meta name="robots" content="noindex"/>` with `preview` off.

## Lighthouse in preview

- **Rule:** an SEO score below 100 is expected while `preview` is on; the only failing audit should be `is-crawlable`.
- **Why:** the `noindex` is intentional. Any other failure is real.
- **Check:** read the failing audits, not only the score.
