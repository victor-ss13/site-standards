# Module: navigation menu

Snippet: `snippets/components/NavMenu.tsx`.

## When to use

A page with several sections whose links do not fit in the header on a phone. If they fit, use plain links and no JavaScript. A short page may need no menu at all.

## Rules

| Rule                                                                      | Why                                                   |
| ------------------------------------------------------------------------- | ----------------------------------------------------- |
| A `<button>` with `aria-expanded` and `aria-controls`; the list in `<nav>` | Screen readers know what it opens and its state       |
| Escape closes and returns focus to the button                             | The keyboard user is not left nowhere                 |
| A tap outside closes                                                      | What people expect                                    |
| Focus leaving the menu closes                                             | An open panel would cover the content being tabbed    |
| Following a link closes                                                   | The target is behind the panel                        |
| Closed means `visibility: hidden`                                         | Hidden links are not reachable by Tab                 |
| Listeners are added only while open, and removed                          | Nothing runs for a closed menu                        |
| Without JavaScript the links show (`@media (scripting: none)`)            | Navigation is content                                 |
| Plain anchors                                                             | No routing is needed within one page                  |

The snippet uses the id `primary-nav`: one menu per page.

## Check

On a phone width: open, then close with Escape, with a tap outside, by tabbing past the last link, and by following a link. Then disable JavaScript and reload.
