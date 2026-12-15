<!-- Copy to the root of the site as README.md. Fill in every <...> and delete the comments. -->

# <Business name>

<One sentence: the kind of site, the trade, the region and the languages>.

Next.js (App Router), TypeScript and SCSS Modules, exported as static files. No backend.

## Run

Requires Node.js 26.

```sh
npm ci
npm run dev
```

The dev server runs at http://localhost:3000. `npm run build` writes the static site to `out/`.

## Where things live

| What                                      | Where                  |
| ----------------------------------------- | ---------------------- |
| Text                                      | `src/i18n/`            |
| Languages and their paths                 | `src/i18n/locales.ts`  |
| Phone, links, opening hours, preview mode | `src/config/site.ts`   |
| Content lists                             | `src/data/`            |
| Design rules                              | `DESIGN.md`            |
| Credits and sources                       | `CREDITS.md`           |

`preview` in `src/config/site.ts` keeps every page out of search engines and shows the preview notice.

## Process photos

Put the originals in `images/work/` (not in git), list them in `scripts/photos.config.mjs`, then:

```sh
npm run images
```

Commit the copies in `public/images/work/`. If the hero photo changes, run `node scripts/make-share-image.mjs`.

## Validate

```sh
npm run lint
npm run format:check
npm run build
npx tsc --noEmit
```

## Publish

<Host, which branch publishes, and who may publish>. Hosting is set up as in the standards' `docs/hosting.md`: Cloudflare Workers Static Assets, `wrangler.jsonc` at the root, Node 26.

## Set up another computer

```sh
git clone <Repository URL>
cd <Folder name>
git config core.hooksPath .githooks
npm ci
```
