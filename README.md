# site-standards

The standards every local business site of mine follows. **It is not a template and not a site.** Each new site has its own look, sections and structure; what it inherits from here is rules, configuration files and short pieces of reference code.

## Four parts

| Folder       | What it is                                                                 |
| ------------ | -------------------------------------------------------------------------- |
| `docs/`      | The standards. Each says the **rule**, **why** and **how to check**        |
| `files/`     | Files every site copies unchanged: CI, hook, configs, image scripts        |
| `templates/` | Documents to fill in per site: `CLAUDE.md`, `DESIGN.md`, `CREDITS.md`, `README.md` |
| `snippets/`  | Short reference code, only where a written rule is not enough              |

Palette, fonts, sections, layout and visual direction are **per site** and are not standards.

## Apply to a new site

Follow [docs/new-site.md](docs/new-site.md). Review with [docs/review-checklist.md](docs/review-checklist.md) and publish with [docs/pre-publish-checklist.md](docs/pre-publish-checklist.md).

## Docs

- [Stack](docs/stack.md) and [architecture](docs/architecture.md)
- [Languages](docs/i18n.md), [tokens](docs/tokens.md), [accessibility](docs/accessibility.md), [SEO](docs/seo.md)
- [Images](docs/images.md), [motion](docs/motion.md), [honesty](docs/honesty.md)
- [Hosting](docs/hosting.md), [git](docs/git.md), [tooling](docs/tooling.md), [pitfalls](docs/pitfalls.md)
- Modules: [WhatsApp form](docs/modules/whatsapp-form.md), [navigation menu](docs/modules/nav-menu.md), [steps](docs/modules/steps.md)

## Verify this repository

Requires Node.js 26.

```sh
git config core.hooksPath .githooks
npm ci
npm run check
```

`check` type-checks, lints and format-checks the snippets and scripts, and compiles every `.scss` in `snippets/`. It does not build a site: after changing a snippet or a file, try it in a throwaway Next.js project.

## Propose a change to a standard

1. Work on a branch. One standard per change.
2. Say what went wrong, or could, on a real site.
3. Change the doc (rule, why, check), and with it the review checklist and any file or snippet that shows the rule.
4. Test the claim in a throwaway project: a doc states only what was verified.
5. Keep every example on the fictional business, Oakline Home Services. No client data, ever.

Sites already published are not changed automatically: they adopt the change when they are next worked on.

## License

[MIT](LICENSE).
