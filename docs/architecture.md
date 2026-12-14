# Architecture

```
src/
  app/          routes only: one root layout per language, 404, sitemap, robots
  components/   one folder or file per component, with its .module.scss
  config/       business data and switches (site.ts)
  data/         content that is not translated: reviews, photo lists
  i18n/         dictionaries, locale list, metadata
  lib/          pure helpers, no JSX
  styles/       tokens, mixins, global rules
```

## Data lives outside components

- **Rule:** phone, links, opening hours and switches go in `config/`; lists of real content in `data/`; text in `i18n/`. Components receive them or import the config.
- **Why:** a changed phone number is one edit, and nothing is left behind in a footer.
- **Check:** `git grep -n -E "tel:\+?[0-9]|wa\.me/[0-9]" -- src/components src/app` returns nothing.

In Angular terms, `config/site.ts` is an `environment.ts` that is committed: these values are public.

## Server Components by default

- **Rule:** add `"use client"` only to a component that needs state, effects, event handlers or browser APIs. Put the directive on the smallest piece that needs it.
- **Why:** a Server Component ships HTML and no JavaScript of its own.
- **Check:** `git grep -l "use client" -- src` lists only interactive components.

| Here                              | Closest Angular idea                                             |
| --------------------------------- | ---------------------------------------------------------------- |
| Server Component                  | No direct equivalent: a template rendered at build time only     |
| Client Component                  | An ordinary component                                            |
| Props                             | `@Input()`                                                       |
| `children`                        | `<ng-content>`                                                   |
| `useState`                        | A component field that triggers change detection                 |
| `useEffect` and its return        | `ngAfterViewInit` and `ngOnDestroy`                              |
| `useRef` on an element            | `@ViewChild`                                                     |
| `<>...</>`                        | `<ng-container>`                                                 |
| `list.map()` with `key`           | `*ngFor` with `trackBy`                                          |

A Client Component receives only serializable props from a Server Component: pass strings and plain objects, not functions.

## One home, one component

- **Rule:** the page files of every language render the same component and only pass the locale.
- **Why:** languages cannot drift apart in structure.
- **Check:** each `page.tsx` under `app/` is a few lines.
