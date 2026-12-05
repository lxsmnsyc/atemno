# atemno

pnpm monorepo. Node 22 or later.

## Layout

- `packages/atemno`: the library. Entry points `.` (`src/index.ts`) and `./react` (`src/bindings/react.ts`).
- `examples/react`: a React example app.
- `website`: the docs site (Vite, Solid 2). Pages are markdown in `website/src/content/docs`, the sidebar order is in `website/src/content/sidebar.ts`.

`packages/atemno/src`:

- `graph.ts`: atoms, computeds, resources, producers, proxy atoms, actions and `ReactiveDomain`. This is the hot path.
- `concurrency.ts`: `waitForAll`, `waitForAny`, `toResult` and the other async helpers.
- `types.ts`: the public types. `utils.ts`: `atomFactory` and `computedFactory`.

## Build and test

The website and the examples import the built `dist` of `atemno`. Build it before running them, and after every change to the library:

```bash
cd packages/atemno && pnpm build && npx vitest run
cd website && pnpm build && pnpm test
```

- Run vitest from the package folder. Filter with a path: `npx vitest run test/resource.test.ts`.
- `test/readme.test.ts` runs the README's code. Keep it passing when the README changes.
- The website tests are Playwright tests against the prerendered build and the installed Chrome.

## Lint and format

- Run oxlint and oxfmt only on the files you changed, and fix only what you added.
- Follow the repo's TypeScript style: for-of loops instead of callback Array methods, function declarations whose names start with a verb.

## Design rules

- Computeds are lazy. They recompute when read or observed, not when a dependency is written. A stale value from `domain.get` after a `set` is not a bug by itself. Before reporting one, show that the computation ran and saw the old input.
- Atoms and computeds are descriptions. Only a `ReactiveDomain` holds values. Keep global state out of the library.
- Design new API from atemno's own model (domains, sources you read and observe). Do not port designs from sibling libraries.

## Website

- Pages are prerendered to static files by `website/scripts/prerender.ts`. There is no server and no Solid start mode.
- Highlight code with the `@twinkleplop/*` packages.
- Check hydration in a real browser against the built files, not the dev server.

## Releases

- CI runs only on pushes to `main` (`.github/workflows/release.yml`). Run the checks locally before opening a pull request.
- Add a changeset (`pnpm cs:add`) for any change users see: `patch` for fixes, `minor` for new features. Skip it for tests, docs, CI and the website.
