# Applying the standards to a new site

The order matters: tooling first, so every later step is checked.

What is **per site** and not covered here: palette, fonts, which sections exist and in what order, layout and visual direction.

## Order

1. **Repository.** `git init -b main` in the new folder.
2. **Shared files.** Copy everything inside `files/`, hidden folders included, to the root of the site. Change nothing.
3. **Hook.** `git config core.hooksPath .githooks`, then `git add .githooks/commit-msg` and `git update-index --chmod=+x .githooks/commit-msg`, so the hook also runs on Linux and macOS.
4. **Package.** Write `package.json` with the scripts and pinned versions in [stack.md](stack.md), then `npm install` and commit the lockfile.
5. **Documents.** Copy `templates/CLAUDE.md`, `DESIGN.md`, `CREDITS.md`, `README.md` and `wrangler.jsonc` to the root and fill in every `<placeholder>`.
6. **Skeleton.** Following [architecture.md](architecture.md), bring the snippets the site needs into `src/`, at the path named on the first line of each one. They are of two kinds:
    - **Infrastructure, copied unchanged:** `sitemap.ts`, `robots.ts`, `LocalBusinessJsonLd.tsx`, `locales.ts`, `metadata.ts`, `RootDocument.tsx`, the layouts in `app/` (`app/[lang]/` only with a second language) and `global-not-found.tsx`. The only expected edits: the languages in `locales.ts` and the font classes in `RootDocument.tsx`.
    - **Visual components, a reference to rewrite for the site's design:** `LanguageSwitcher`, `NavMenu`, `ContactButton`, `WhatsAppForm`, `StepsLine`, `HeroPicture` and `RevealOnScroll`. Keep the behavior their docs require. `global-not-found.tsx` imports `ContactButton`, so keep that name and its props.

    The others are a starting point to fill in: rename `site.example.ts` to `site.ts` and `en.example.ts` to `en.ts`, and adapt `lib/images.ts` and `styles/`. Write the pages: the snippets define no page and no section.
7. **Preview mode.** Keep `preview: true` in `src/config/site.ts` until the owner approves ([seo.md](seo.md)).
8. **Design.** Fill in `DESIGN.md`, then set the values in `src/styles/_tokens.scss` ([tokens.md](tokens.md)).
9. **Languages.** One language is the start; add the second as described in [i18n.md](i18n.md).
10. **Photos.** Create `scripts/photos.config.mjs` and run `npm run images` ([images.md](images.md)).
11. **Modules**, only if the site needs them: [WhatsApp form](modules/whatsapp-form.md), [navigation menu](modules/nav-menu.md), [steps](modules/steps.md).
12. **Review** against [review-checklist.md](review-checklist.md).
13. **Before publishing**, set up the host as in [hosting.md](hosting.md) and go through [pre-publish-checklist.md](pre-publish-checklist.md).

## Check

`npm run lint`, `npm run format:check`, `npm run build` and `npx tsc --noEmit` all pass, and `git grep -n -E "<[A-Z][^<>]*>" -- "*.md"` and `git grep -n "<" -- wrangler.jsonc` return no unfilled placeholder.
