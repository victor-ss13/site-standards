# Stack

## Next.js App Router, TypeScript and SCSS Modules

- **Rule:** every site uses the Next.js App Router, TypeScript with `strict`, and SCSS Modules. No CSS framework.
- **Why:** one set of habits across sites; styles are scoped to a component without a runtime.
- **Check:** `package.json` has `next` and `sass`; `tsconfig.json` is the one in `files/`.

## Static export, no backend

- **Rule:** `output: "export"` in `next.config.ts`. No server actions, request-time APIs, redirects, rewrites or headers.
- **Why:** these sites have no data that changes per request. Plain files are cheap to host and have nothing to attack or keep running.
- **Check:** `npm run build` writes `out/`, and every route in the printed table is static (`○`) or prerendered (`●`).

## Node 26

- **Rule:** Node 26 locally, in CI and on the host. `.node-version` says `26`.
- **Why:** the same runtime in every place; the host's default is different ([hosting.md](hosting.md)). Node 22 loses support in April 2027, and Node 26 is LTS until April 2029.
- **Check:** `node -v`; `node-version: 26` in `.github/workflows/ci.yml`; `.node-version` contains `26`.

## Pinned versions

- **Rule:** install the versions below, with `next`, `react`, `react-dom` and `eslint-config-next` exact (no `^`). Commit `package-lock.json` and use `npm ci`.
- **Why:** a framework release can change behavior between two sites, or between two builds of one site. These versions are the ones the snippets and docs were tested with.
- **Check:** `npm ls next react react-dom` matches the table.

| Package              | Version | Kind          |
| -------------------- | ------- | ------------- |
| `next`               | 16.5.1  | dependency    |
| `react`              | 19.3.1  | dependency    |
| `react-dom`          | 19.3.1  | dependency    |
| `typescript`         | 5.9.3   | devDependency |
| `@types/node`        | 20.19.43 | devDependency |
| `@types/react`       | 19.3.3  | devDependency |
| `@types/react-dom`   | 19.3.0  | devDependency |
| `eslint`             | 10.16.0 | devDependency |
| `eslint-config-next` | 16.5.1  | devDependency |
| `prettier`           | 3.10.2  | devDependency |
| `sass`               | 1.109.0 | devDependency |
| `sharp`              | 0.35.6  | devDependency |

`npm install` prints peer dependency warnings (`ERESOLVE overriding peer dependency`) with ESLint 10 and this `eslint-config-next`. The install and the lint still work.

## Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "lint": "eslint",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "images": "node scripts/process-images.mjs"
  }
}
```

There is no `start` script: a static export is served by the host, not by Next.js.

## Before writing Next.js code

- **Rule:** read the guide for the API in `node_modules/next/dist/docs/`. `next dev` writes an `AGENTS.md` that says so; commit it.
- **Why:** the installed version may differ from what you or an assistant remember.
- **Check:** `AGENTS.md` exists after the first `npm run dev`.
