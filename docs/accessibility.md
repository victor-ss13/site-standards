# Accessibility

Snippets: `snippets/styles/globals.scss`, `snippets/components/RootDocument.tsx`, `ContactButton.tsx`.

**Targets:** axe reports no violation, and Lighthouse accessibility is 100, on every language and on the 404. Automated tools find only part of the problems: the manual checks below are not optional.

## Skip link

- **Rule:** the first focusable element jumps to `<main id="main">`. Every page has that `main`.
- **Why:** keyboard users should not tab through the header on each page.
- **Check:** load the page, press Tab once, press Enter.

## Visible focus

- **Rule:** a global `:focus-visible` outline; never remove an outline without a replacement. It is visible over photos too.
- **Why:** without it a keyboard user cannot tell where they are.
- **Check:** tab through the whole page.

## 48 px targets

- **Rule:** buttons, menu links and controls are at least 48 by 48 px (`@include tap-target`). Links inside a sentence are exempt.
- **Why:** small targets are missed on a phone, often by someone standing on a job.
- **Check:** inspect the box of each control at 390 px wide.

## Hover and press

- **Rule:** `:hover` styles go inside `@include hover-ok`. Buttons and controls have a pressed state with `@include pressable(<color>)`. No information or action depends on hover alone. Do not use `pressable` on an element that has `data-reveal`: both rules set `transition`, and one cancels the other.
- **Why:** after a tap, a phone keeps `:hover` on, so the color sticks; and without a pressed state, a person who taps cannot tell the tap landed.
- **Check:** `git grep -n ":hover" -- "src/**/*.scss"` shows only rules inside `hover-ok`. In DevTools phone mode, the button color returns to normal after a tap. With `reduce` emulated, a pressed button changes color and not size.

## The accessible name contains the visible label

- **Rule:** if a control shows "Call", its accessible name includes "Call". Add context after or before it, never replace it.
- **Why:** voice control users say what they see (WCAG 2.5.3).
- **Check:** compare visible text with the name in the DevTools accessibility tree.

## Modals are native dialogs

- **Rule:** use `<dialog>` with `showModal()`, give it a name, offer a visible close button, and stop the page behind from scrolling.
- **Why:** the browser handles focus, Escape and the inert background; hand-made modals usually miss one.
- **Check:** open it by keyboard; Tab stays inside; Escape closes and focus returns to the opener.

## Results are announced

- **Rule:** a message that appears after an action goes in a `role="status"` element that exists before the message does.
- **Why:** a screen reader does not notice new text otherwise, and misses a region created together with its content.
- **Check:** the element is in the HTML, empty, on load; with a screen reader on, do the action.

## Content shows without JavaScript

- **Rule:** all content and navigation is readable with JavaScript off. JavaScript only adds behavior. A form that needs it says so in `<noscript>` and does not put typed text in the URL.
- **Why:** a failed script must not hide the page or the phone number.
- **Check:** disable JavaScript in DevTools and reload.

## Reduced motion

- **Rule:** movement is added inside `prefers-reduced-motion: no-preference` (`@include motion-ok`); scripts check the same preference.
- **Why:** movement can cause nausea or dizziness.
- **Check:** emulate `prefers-reduced-motion: reduce` in DevTools: nothing slides, draws or scrolls smoothly.

## 320 px with the font at 200%

- **Rule:** no horizontal scroll and nothing cut off.
- **Why:** this is a small phone, or a normal screen zoomed by someone with low vision.
- **Check:** set the browser font size to 32 px (in Chrome, `chrome://settings/fonts`), set the DevTools width to 320, and run `document.documentElement.scrollWidth <= document.documentElement.clientWidth` in the console. The "Very large" preset is not 200%.
