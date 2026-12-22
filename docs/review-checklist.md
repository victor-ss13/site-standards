# Review checklist

One verifiable item per standard. The review marks each **pass**, **fail** (with `file:line` or a measurement) or **not applicable**, and edits nothing.

## Stack and architecture ([stack.md](stack.md), [architecture.md](architecture.md))

- [ ] S1 App Router, strict TypeScript, SCSS Modules, no CSS framework.
- [ ] S2 `output: "export"`; every route is static in the build table.
- [ ] S3 Node 26 locally and in CI.
- [ ] S4 Versions match the table; lockfile committed.
- [ ] S5 `AGENTS.md` committed.
- [ ] A1 No phone, link or hours written inside `components/` or `app/`.
- [ ] A2 `"use client"` only on interactive components.
- [ ] A3 Every language page renders the same component.

## Languages ([i18n.md](i18n.md))

- [ ] L1 No literal text in components.
- [ ] L2 Every dictionary is typed as `Dictionary`.
- [ ] L3 Each language has its URL and `<html lang>`.
- [ ] L4 `rootLocale` matches the main audience.
- [ ] L5 No redirect by browser language.
- [ ] L6 Names, slogan and real reviews are unchanged in every language.
- [ ] L7 Each language read by someone who speaks it.
- [ ] L8 With one language, there is no `app/[lang]/`.

## Tokens ([tokens.md](tokens.md))

- [ ] T1 No color value outside `_tokens.scss`.
- [ ] T2 Font sizes in `rem`, large ones capped by `vw`.
- [ ] T3 Spacing from the scale.
- [ ] T4 Contrast table in `DESIGN.md` matches the current colors.
- [ ] T5 Every `var()` name is defined.

## Accessibility ([accessibility.md](accessibility.md))

- [ ] X0 axe: no violation; Lighthouse accessibility 100.
- [ ] X1 Skip link works.
- [ ] X2 Focus visible everywhere.
- [ ] X3 Targets at least 48 px.
- [ ] X4 Accessible names contain the visible labels.
- [ ] X5 Modals are `<dialog>`.
- [ ] X6 Results announced through `role="status"`.
- [ ] X7 Everything readable without JavaScript.
- [ ] X8 Nothing moves with reduced motion.
- [ ] X9 No horizontal scroll at 320 px and 200% font.
- [ ] X10 Hover styles are inside hover-ok; nothing depends on hover alone.
- [ ] X11 Buttons and controls show a pressed state, without movement under reduced motion.

## SEO ([seo.md](seo.md))

- [ ] E1 Title, description and Open Graph per language, absolute URLs.
- [ ] E2 Share image 1200x630, under 300 KB, no metadata.
- [ ] E3 `preview` produces the behavior in the table, notice included.
- [ ] E4 `sitemap.xml` and `robots.txt` are in `out/`.
- [ ] E5 JSON-LD matches the config; no `aggregateRating` or `review`.
- [ ] E6 `hreflang` with `x-default` when there are several languages.
- [ ] E7 404 has `noindex`, added by Next.js only.
- [ ] E8 In preview, the only failing SEO audit is `is-crawlable`.

## Images ([images.md](images.md))

- [ ] I1 No original in git history.
- [ ] I2 `public/images/work/` holds only listed, used photos.
- [ ] I3 No metadata in any published image.
- [ ] I4 Several widths per photo.
- [ ] I5 `srcset`, `sizes`, `width`, `height`; priority on the hero, lazy below.
- [ ] I6 Portrait crop where a landscape hero fills a portrait screen.
- [ ] I7 The hero image is never hidden or faded in.
- [ ] I8 Every image is in `CREDITS.md`.

## Motion ([motion.md](motion.md))

- [ ] M1 No motion library without a written reason.
- [ ] M2 Entrances hide only off-screen content, and only with JavaScript.
- [ ] M3 Scroll scenes have a static version.
- [ ] M4 Scripts respect reduced motion.
- [ ] M5 Layout shift is 0.
- [ ] M6 No notice is animated.

## Honesty ([honesty.md](honesty.md))

- [ ] H1 Every claim has a source.
- [ ] H2 Reviews are verbatim and linked.
- [ ] H3 Examples are labeled on the item.
- [ ] H4 Illustrative and AI images are labeled.
- [ ] H5 No client notes in the repository.

## Git and tooling ([git.md](git.md), [tooling.md](tooling.md))

- [ ] G1 One theme per commit.
- [ ] G2 No rewritten history.
- [ ] G3 No attribution trailers.
- [ ] G4 `core.hooksPath` is `.githooks`.
- [ ] G5 Nothing published without a request.
- [ ] G6 `CLAUDE.md` states the division of work.
- [ ] G7 The files from `files/` are unchanged.
- [ ] G8 Lint, format check, build and `tsc` pass, locally and in CI.

## Hosting ([hosting.md](hosting.md))

- [ ] O1 `wrangler.jsonc` at the root, from the template; `name` is the Worker's name and there is no `<placeholder>`.
- [ ] O2 `.node-version` is `26`; the host builds with Node 26.
- [ ] O3 The hosting account is the client's, and the developer is an invited member.
- [ ] O4 A wrong URL answers `404` with the site's `404.html`, and `/<lang>` answers `200`.

## Modules, if used

- [ ] W1 [WhatsApp form](modules/whatsapp-form.md): blocked tab handled, status announced, number from config.
- [ ] N1 [Navigation menu](modules/nav-menu.md): Escape, outside tap and focus loss close it; works without JavaScript.
- [ ] P1 [Steps](modules/steps.md): reads the same without the line.
