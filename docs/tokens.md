# Tokens

Snippets: `snippets/styles/_tokens.scss`, `snippets/styles/_mixins.scss`.

The **names** are the standard. The **values** are per site.

## Colors are named by role

- **Rule:** use these names; components never write a color value.

| Token                  | Role                                         |
| ---------------------- | -------------------------------------------- |
| `--color-bg`           | Page background                              |
| `--color-surface`      | Bands, cards, panels                         |
| `--color-text`         | Primary text                                 |
| `--color-muted`        | Secondary text, on solid backgrounds only    |
| `--color-accent`       | Actions and small accents                    |
| `--color-accent-hover` | Hover state of the accent                    |
| `--color-line`         | Decorative dividers                          |
| `--color-line-strong`  | Borders of controls (3:1 or more)            |
| `--color-focus`        | Focus outline                                |

- **Why:** `--color-brick` stops being true after a palette change; a role stays true, and shared code works on every site.
- **Check:** `git grep -n -E "#[0-9a-fA-F]{3,8}\b|rgba?\(" -- "src/**/*.scss" ":!src/styles/_tokens.scss"` returns nothing.

Focus, motion and spacing have their own tokens: `--focus-width`, `--focus-offset`, `--duration-press`, `--duration-fast`, `--duration-base`, `--duration-slow`, `--stagger`, `--ease-out`, `--ease-emphasis`, `--space-*`, `--gutter`, `--section-pad`, `--header-h`, `--container-max`.

## Two curves, two uses

- **Rule:** `--ease-emphasis` for everything that moves: entrances, the pressed state, menus. `--ease-out` only for a change of color or opacity with no movement. Never `ease-in` in an interface.
- **Why:** `ease-in` starts slowly exactly when the person is looking, so the interface feels late. `--ease-emphasis` starts fast and settles, which reads as a response.
- **Check:** `git grep -n "ease-in" -- "src/**/*.scss"` returns nothing; every `transition` that includes `transform` uses `var(--ease-emphasis)`.

## Type is in rem, with a viewport cap on large sizes

- **Rule:** font sizes are in `rem`. Headings and other large text are capped by `vw`, for example `min(2.5rem, 13vw)` or `clamp(min(3rem, 16vw), 6vw, 4.5rem)`. Body text has no cap.
- **Why:** `px` ignores the browser's font setting; uncapped `rem` headings push the page sideways at 200%.
- **Check:** at 320 px wide with a 32 px browser font, `document.documentElement.scrollWidth` is not larger than `clientWidth`. Size the `vw` value for the longest word in any language.

## Spacing comes from the scale

- **Rule:** margin, padding and gap use `var(--space-*)`. A new step is added to the scale and to `DESIGN.md` first.
- **Why:** one-off values make the page look uneven and cannot be adjusted together.
- **Check:** `git grep -n -E "(margin|padding|gap)[a-z-]*:[^;]*[0-9]px" -- "src/**/*.scss" ":!src/styles/_tokens.scss"` returns only deliberate exceptions, such as `-1px` in `.sr-only`.

## Contrast is written down

- **Rule:** `DESIGN.md` has a contrast table with the measured ratio of every pair in use, and lists the forbidden pairs. Text needs 4.5:1 (3:1 when large); borders and icons that carry meaning need 3:1.
- **Why:** a pair that was never measured gets reused where it fails.
- **Check:** recompute the table with a contrast checker after any color change; axe reports no `color-contrast` violation. axe cannot judge text over photos: measure those against the lightest area behind the text.

## A wrong name fails silently

- **Rule:** every `var(--name)` used is defined.
- **Why:** a misspelled custom property falls back to the inherited or initial value, with no error.
- **Check:** compare the two lists:

```sh
git grep -h -o -E "var\(--[a-z0-9-]+" -- "src/**/*.scss" | sed "s/var(//" | sort -u
git grep -h -o -E "^\s*--[a-z0-9-]+" -- "src/**/*.scss" | tr -d " " | sort -u
```
