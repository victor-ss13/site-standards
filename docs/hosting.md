# Hosting

Plan rules change: read the host's current terms before publishing.

## Static sites on Cloudflare Workers Static Assets

- **Rule:** a static site, with no backend, is hosted on Cloudflare Workers Static Assets, which serves `out/`. A site with a server or a database does not use this page.
- **Why:** Cloudflare recommends Workers, not Pages, for new projects. Some free plans, such as Vercel Hobby, forbid commercial use.
- **Check:** the site's `wrangler.jsonc` has an `assets.directory` of `./out`, and `output: "export"` is set ([stack.md](stack.md)).

## Client-owned account

- **Rule:** the Cloudflare account belongs to the client. The developer joins as an invited member, never through a shared password.
- **Why:** the client keeps control of the site and the domain if the working relationship ends, and no password is passed around.
- **Check:** the account's Members list shows the developer's own login, and the owner is the client.

## Config in the repository

- **Rule:** `wrangler.jsonc` at the root, copied from [`templates/wrangler.jsonc`](../templates/wrangler.jsonc). `name` equals the Worker's name in the dashboard.
- **Why:** with a different name the build fails, and the settings that make `/<lang>` and the 404 work then live in the repository, not in a dashboard.
- **Check:** `name` matches the Worker in the dashboard, and no `<placeholder>` is left in the file.

## Build settings

- **Rule:** in the Worker's Git build settings: build command `npm run build`, deploy command `npx wrangler@4.173.1 deploy`, production branch `main`. Wrangler is not a dependency of the site. The preview command is `npx wrangler@4.173.1 preview`, and it runs on the other branches.
- **Why:** the version is pinned in the command, so a Wrangler release cannot change a build, and the site's lockfile stays free of the host's tool. The preview command requires a `previews` block in `wrangler.jsonc`, even an empty one (`"previews": {}`). The production deploy works without it, so the omission only shows on the first pull request.
- **Check:** `git grep -n wrangler -- package.json` returns nothing; the dashboard shows the three commands above; `wrangler.jsonc` has `"previews"`.

## Node 26 on the host

- **Rule:** `.node-version` with `26`, from `files/`.
- **Why:** the host's default is Node 24, and the site is built and checked on 26 ([stack.md](stack.md)).
- **Check:** the build log of the host starts with Node 26.

## Domain

- **Rule:** publish first at the `workers.dev` address, for approval. Move to the client's domain afterwards, and update `site.url` in `src/config/site.ts` at the same time. The approval address may stay in the developer's account, but the final domain goes only in the client's account.
- **Why:** the domain is the client's asset and must not depend on the developer's account. Canonical links, `og:url`, the sitemap and the share image use `site.url` ([seo.md](seo.md)); they must name the address the visitors use.
- **Check:** `og:url` and `og:image` in the published HTML are on the address being served.

## Check

On the published address, with `<lang>` a non-root language:

```sh
curl -sI https://<address>/
curl -sI https://<address>/<lang>
curl -sI https://<address>/this-page-does-not-exist
curl -sI https://<address>/images/share.jpg
```

Expected: `200` with `text/html` for the first two, `404` for the third (its body is the site's `404.html`), and `200` with `image/jpeg` for the last. Also, `/<lang>/` and `/<lang>.html` answer `307` to `/<lang>`.

These results were obtained with `wrangler@4.173.1 dev` and a Next.js 16.5.1 export in three languages. A published site in three languages then confirmed the same statuses for `/`, `/<lang>`, a missing address and the share image, and its preview build and production build both passed with `.node-version` at `26`.
