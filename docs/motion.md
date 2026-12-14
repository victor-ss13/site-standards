# Motion

Snippets: `snippets/components/RevealOnScroll.tsx`, `snippets/styles/_reveal.scss`, `snippets/components/StepsLine.tsx`.

Which things move is per site. How they move follows these rules.

## CSS first

- **Rule:** transitions and animations are CSS. A motion library needs a written reason in `DESIGN.md`: what CSS cannot do, and what the library weighs.
- **Why:** a library adds JavaScript to the first load of a site that is mostly text and photos.
- **Check:** no motion library in `package.json` without that note.

## Entrances use IntersectionObserver and CSS

- **Rule:** JavaScript only sets a state attribute, and only on elements below the screen. Content is visible without JavaScript. Keyboard focus on a hidden block reveals it at once. Animate `transform` and `opacity` only.
- **Why:** content that starts hidden in CSS stays hidden when the script fails.
- **Check:** with JavaScript off, everything is visible; with it on, nothing on the first screen flickers.

## Scroll-linked scenes have a static version

- **Rule:** use CSS scroll-driven animations inside `@supports (animation-timeline: view())` and the reduced-motion media query. The default styles are the finished, static state.
- **Why:** not every browser supports them, and some visitors ask for less motion.
- **Check:** with reduced motion emulated, the scene is complete and still.

## Reduced motion

- **Rule:** see [accessibility.md](accessibility.md). Both the CSS and any script check the preference.
- **Why:** movement can make people ill.
- **Check:** emulate `reduce`: `RevealOnScroll` sets no attribute.

## No layout shift

- **Rule:** motion never changes the size or position of surrounding content.
- **Why:** content that jumps makes people tap the wrong thing.
- **Check:** record a scroll in the DevTools Performance panel: no layout shift is marked.

## Notices are never animated

- **Rule:** preview, demo and "illustrative photo" notices are static and visible from the first paint.
- **Why:** an entrance animation can hide the very text that keeps the page honest.
- **Check:** no notice is inside a `data-reveal` element.
