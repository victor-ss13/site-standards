# Module: steps with a progress line

Snippet: `snippets/components/StepsLine.tsx`.

## When to use

A process with a real order ("how we work"). Not for a list of services or values: a line suggests a sequence. Only use steps the business confirms.

## Rules

| Rule                                                               | Why                                                |
| ------------------------------------------------------------------ | -------------------------------------------------- |
| The steps are an ordered list; the line is `aria-hidden`           | The order is in the content, not in the decoration |
| Draw with CSS scroll-driven animation; no library, no `"use client"` | No JavaScript for decoration                       |
| Without support or with reduced motion, the line is simply drawn   | A complete, static version                         |
| The animation is a `transform`                                     | No layout shift                                    |

The range in the snippet starts when the top of the block reaches 75% of the screen height and ends when its bottom reaches 50%.

## Check

Scroll through the block: the line grows. Emulate reduced motion: it is complete and still. To see the unsupported case, rename `animation-timeline` in the `@supports` condition in DevTools.
