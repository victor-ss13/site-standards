# CLAUDE.md

Rules for working **in this repository**. It holds standards for other sites; it is not a site and not a template.

## No client data, ever

No file and no commit message may contain:

- names, phone numbers, links, registrations, slogans, reviews or authors of any real business or person;
- photos or brand marks from real projects;
- paths to folders on anyone's computer;
- notes about owners, approvals or open client questions.

The one exception is the copyright line in `LICENSE`.

Examples use the fictional business: **Oakline Home Services**, **(202) 555-0147**, **oakline.example**. In `templates/`, fields are `<Placeholders>`.

## Writing standards

- `docs/` is in English, short and direct. Each standard has **Rule**, **Why** and **Check**.
- State only what was verified. Test behavior claims in a throwaway project outside the repository.
- A rule that changes, changes in `docs/review-checklist.md` too.
- What is per site (palette, fonts, sections, layout, direction) is not a standard.

## Code

- `files/` is copied unchanged into sites: nothing business specific.
- `snippets/` are short and illustrate a doc, named on their first line. They define no look and no section. Do not edit them without an explicit request.
- Stop and explain before adding anything larger than the problem: a CMS, a monorepo, a project generator, an i18n library or a full site template.

## Verify

`npm run check`, which also compiles the SCSS of the snippets. Next.js behavior needs a throwaway build.

## Git

As in [docs/git.md](docs/git.md): one commit per theme, `git add <file>`, `git diff --stat` first, no `--amend`, no `reset --hard`, no attribution trailers, no push, PR or deploy without an explicit request.
