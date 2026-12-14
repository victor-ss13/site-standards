# Git

## One commit per theme

- **Rule:** run `git diff --stat`, then `git add <file>` by name. Never `git add .`.
- **Why:** unrelated or private files slip in otherwise, and history stops explaining anything.
- **Check:** `git log --stat` reads as one subject per commit.

## History is not rewritten

- **Rule:** no `git commit --amend` and no `git reset --hard`. Fix with a new commit.
- **Why:** both can destroy work with no warning.
- **Check:** `git reflog` shows no amend or reset.

## No attribution trailers

- **Rule:** no `Co-Authored-By`, `Claude-Session` or "Generated with Claude Code" in commits or pull requests. Enforced by `.claude/settings.json` and `.githooks/commit-msg`.
- **Why:** the history belongs to the project and the client.
- **Check:** `git log --all --format=%B | grep -i -E "co-authored-by|claude-session|generated with"` prints nothing.

## Turn the hook on in every clone

- **Rule:** `git config core.hooksPath .githooks`, once per clone.
- **Why:** git does not enable hooks from a repository by itself.
- **Check:** `git config core.hooksPath` prints `.githooks`.

## Publishing is asked for

- **Rule:** no push, pull request, merge or deploy without an explicit request.
- **Why:** on a host connected to the repository, a push publishes the site.
- **Check:** the request is in the conversation or ticket.

## Division of work

- **Rule:** the developer types the code in `src/`. Claude Code does infrastructure (git, build, lint, formatting, CI, audits) and review, and edits `src/` only when explicitly asked. Review reports are read-only.
- **Why:** the developer keeps understanding and owning the code.
- **Check:** `CLAUDE.md` of the site says so.
