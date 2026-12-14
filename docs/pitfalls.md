# Pitfalls

Problems that do not announce themselves. The measurements were made with the versions in [stack.md](stack.md) and a Chromium browser.

## `next/link` on the home page ships JavaScript

- **Rule:** link to the top with `<a href="#top">`. On the 404, use `<a href="/">` with an `eslint-disable` comment that says why.
- **Why:** `<Link>` is a client component. In a test page, one `<Link>` added two script files and about 8 KB.
- **Check:** `git grep -n "next/link" -- src`; compare the `<script>` tags of `out/index.html`.

## `rem` type scrolls sideways at 200%

- **Rule:** cap large text with `vw` ([tokens.md](tokens.md)).
- **Why:** a `2.5rem` heading with a long word made a 320 px page 596 px wide at a 32 px browser font.
- **Check:** the 320 px test in [accessibility.md](accessibility.md).

## `next/image` writes no `srcset` when unoptimized

- **Rule:** write `srcset` and `sizes` by hand ([images.md](images.md)).
- **Why:** with `images.unoptimized` the output is one `<img src>` with the full file.
- **Check:** look for `srcset` on the `<img>` in `out/index.html`.

## Wrong names fail silently

- **Rule:** check class names and custom properties when a style does not apply.
- **Why:** a class that is not in a CSS Module is `undefined`: the element gets no class and TypeScript says nothing. `var()` with a wrong name is ignored the same way.
- **Check:** inspect the element; run the comparison in [tokens.md](tokens.md).

## `window.open` with `noopener` returns `null`

- **Rule:** to know whether a tab opened, call it without `noopener` and set `tab.opener = null`.
- **Why:** with `noopener` the result is `null` both when the tab opens and when it is blocked.
- **Check:** `window.open("about:blank", "_blank", "noopener")` in the console returns `null`.

## Entrance animations hide honesty notices

- **Rule:** never put a preview, demo or illustrative notice inside an animated block.
- **Why:** it stays invisible until the visitor scrolls to it, or for good if the observer never fires.
- **Check:** `git grep -n "data-reveal" -- src`.

## An animation wrapper breaks `position: sticky`

- **Rule:** make the wrapper itself sticky, or do not wrap the sticky element.
- **Why:** a sticky element only moves inside its parent. A wrapper of the same height leaves it no room: it scrolls away.
- **Check:** scroll past it.

## Cards and lists overflow first

- **Rule:** use `minmax(0, 1fr)` or `minmax(min(<size>, 100%), 1fr)`, `min-width: 0` on flex and grid children, and `overflow-wrap: anywhere` for emails and URLs.
- **Why:** a `1fr` column grows to fit its longest word: an email address in a card made a 320 px page 378 px wide at 200%.
- **Check:** the 320 px test, looking at cards and lists first.

## Local caches break `format:check`

- **Rule:** ignore tool folders such as `.impeccable/` ([tooling.md](tooling.md)).
- **Why:** Prettier checks every file that is not ignored.
- **Check:** `npm run format:check` after using the tool.

## An empty `[lang]` route fails the export

- **Rule:** no `app/[lang]/` with a single language ([i18n.md](i18n.md)).
- **Why:** `output: "export"` refuses an empty `generateStaticParams()`.
- **Check:** `npm run build`.

## A form without JavaScript puts its fields in the URL

- **Rule:** a form that is handled only in script has `method="dialog"` (outside a `<dialog>` it submits nowhere) and a `<noscript>` message.
- **Why:** a form with no `method` submits with GET: name and message end up in the address bar, history and server logs.
- **Check:** disable JavaScript, submit, read the URL.
