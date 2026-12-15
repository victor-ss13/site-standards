# Tooling

## The files in `files/`

Copy them unchanged. A change that every site should have is made here first.

| File                               | What it does                                                                                        |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- |
| `.github/workflows/ci.yml`         | On push and pull request: install, lint, format check, build, type check                            |
| `.githooks/commit-msg`             | Removes attribution trailers from commit messages ([git.md](git.md))                                |
| `.node-version`                    | Node 22 for hosts that read it ([hosting.md](hosting.md))                                           |
| `.gitignore`                       | Keeps out dependencies, build output, env files, original photos and local tool caches              |
| `.gitattributes`                   | LF line endings; binary files untouched                                                             |
| `.prettierrc`                      | 100 columns, Prettier defaults otherwise                                                            |
| `.prettierignore`                  | Skips Markdown, design files, the lockfile and local tool caches                                    |
| `eslint.config.mjs`                | Next.js Core Web Vitals and TypeScript rules                                                        |
| `tsconfig.json`                    | Strict TypeScript, `@/*` pointing to `src/`                                                         |
| `next.config.ts`                   | Static export, unoptimized images, `global-not-found`                                               |
| `.claude/settings.json`            | Turns off Claude Code attribution                                                                   |
| `scripts/process-images.mjs`       | Site copies of the photos, without metadata ([images.md](images.md))                                |
| `scripts/make-share-image.mjs`     | Link preview image ([seo.md](seo.md))                                                               |
| `scripts/*.config.example.mjs`     | Copy to the name without `.example` and edit                                                        |

## CI

- **Rule:** `npm run lint`, `npm run format:check`, `npm run build`, then `npx tsc --noEmit`.
- **Why:** the build generates the route types and `next-env.d.ts`, so the type check comes after it.
- **Check:** the same four commands pass locally.

## Prettier and local caches

- **Rule:** folders written by local tools are in both `.gitignore` and `.prettierignore`.
- **Why:** an unignored cache file, such as one under `.impeccable/`, makes `format:check` fail on one machine only.
- **Check:** `npm run format:check` passes on a used working copy, not only on a clean clone.

## Testing on a phone

`next dev` accepts other devices only if their host is listed: add your computer's local IP to `allowedDevOrigins` in `next.config.ts` while testing, and do not commit it.
