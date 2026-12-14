<!-- Copy to the root of the site as CLAUDE.md. Fill in every <...> and delete the comments.
     The standards are not repeated here: they are in the site-standards repository. -->

# CLAUDE.md

Standards: `<Path or URL of site-standards>`. Read the doc for the area before changing it. This file only says what is specific to this site.

## Project

<Business name> <Kind of site> (<Trade>; <Region>).

- Main goal: <Main action, e.g. tap to call a number>.
- Languages: <Each language and its path>.
- The site stays in preview until <Who approves>.

## Stack

As in `docs/stack.md` and `docs/architecture.md`.

<!-- Only what differs from the standard or cannot be guessed: an extra library and why,
     where a kind of data lives, terms that are never translated. -->
- <Site specific note>

## Source of truth

`DESIGN.md` for the visual system. <What it wins over, e.g. mockups>

## Division of work

- <Developer name> types the code in `src/`.
- Claude Code does infrastructure and review only, and does not edit `src/` unless explicitly asked.
- Review reports are read-only. Review against `docs/review-checklist.md`.

## Git rules

`docs/git.md`. In every new clone, run once: `git config core.hooksPath .githooks`.
No push, PR, merge or deploy without an explicit request.

## Honesty

`docs/honesty.md`. For this site:

<!-- What must not be claimed here, and what has been confirmed and by which source. -->
- <Claims that are not allowed>
- <Real reviews available, or none>

## Images

`docs/images.md`. For this site:

- <Hero photo and whether it may repeat elsewhere>
- <Where the originals are backed up>

## Next.js agent rules

<!-- next dev creates AGENTS.md -->
@AGENTS.md
