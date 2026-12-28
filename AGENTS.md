# AGENTS.md

## Project

Cypress + TypeScript test automation framework targeting the local SPA "React Automation Example" at http://localhost:5173/. The goal is to demonstrate a modular, reusable, maintainable design — code clarity and structure matter as much as passing tests.

Scope: only the four client-side sections of the site — Home, Products, Forms, UI Elements — as documented in `docs/site-notes.md`. Nothing else on the site is automated. Test cases and phasing live in `docs/test-plan.md`; implementation steps live in `PLAN.md`.

Dependencies are npm packages declared in `package.json`. `REQUIREMENTS.md` is the prose spec, not a package list.

## Architecture rules (from REQUIREMENTS.md)

- One file per page or action; do not merge pages into shared files.
- Per-page split: locators, actors, validators, and coordinators each get their own file under `src/framework/pages/<section>/`; actions live in separate action files under `src/framework/base/actions/`.
- Shared functionality goes in base classes (base page/actor/validator/locator/coordinator) in `src/framework/base/`; child pages inherit rather than duplicate.
- Code for each step of a user journey must be independent of the code that performs actions — never mix them.

## Vocabulary (repo-specific terms, not Cypress concepts)

- **action** — raw Cypress operation: click, wait, scroll, enter text (`src/framework/base/actions/*.ts`).
- **actor** — user-level operation built from actions (e.g., populate a field and click submit).
- **validator** — post-action verification returning a `ValidationResult` (e.g., error message appears when submitting with a required field empty).
- **coordinator** — workflow combining actors/validators (e.g., open form → fill data → submit → validate no errors); never touches locators or raw actions directly.

## Conventions

- TypeScript strict mode; kebab-case filenames, PascalCase classes, camelCase methods/variables, UPPER_SNAKE_CASE constants.
- Locators: prefer `data-testid`, then id, then role+name (per test plan). Selector strings live only in locator files/classes — everything else receives them via the page's locator instance.
- Specs (`cypress/e2e/*.cy.ts`) drive coordinators only — no raw actions in tests. One spec per section. Test names describe behavior: `Should…When…` / `When…Then…`. Each test sets up its own state; no shared mutable state between tests.
- Rely on Cypress auto-waiting assertions; never bare `cy.wait(ms)`. Use `cy.intercept` only if a flow needs API stubbing.
- `baseUrl` comes from `cypress.config.ts`; environment overrides via `CYPRESS_*` env vars; no hardcoded URLs in framework code.

## Commands

- All tests: `npm run test` (runs all specs in Chrome via `cypress run --browser chrome`)
- Single spec: `npx cypress run --browser chrome --spec cypress/e2e/smoke.cy.ts`
- Interactive runner: `npm run test:open` (opens e2e testing in Chrome)
- Typecheck: `npm run typecheck`; Lint: `npm run lint`; Format: `npm run format`

## CI

`.github/workflows/ci.yml` runs the static checks, then one Chrome job per spec file against the app repo (`DaveEl1/React-Automation-Example`) pinned at `APP_COMMIT`. When the app changes, update that commit together with the tests and `docs/site-notes.md`.

## Setup gotchas

- Node 22 or 24 LTS required (Cypress 16). E2e runs use Chrome, pinned via `--browser chrome` in the `test` / `test:open` npm scripts (Cypress config files can't set a browser); if it is missing, install it or run `npx cypress run` with a different `--browser`. Cypress's bundled Electron browser installs automatically on first run; verify with `npx cypress verify`. If tests fail with "browser not found", re-run that (or `npx cypress cache prune` and reinstall).
- Browsers live in `%LOCALAPPDATA%\Cypress\Cache` — outside the repo, so nothing to gitignore for them.
- Cypress must be 16.3.0 or newer: older versions crash with Chrome 158+ (`* is not a valid URL`). If `npm run test` fails that way, run `npm install` to pick up the version in `package.json`.
- The React Automation Example dev server must be running at http://localhost:5173/ before any spec runs.

## Status

Target is the local SPA "React Automation Example" at http://localhost:5173/; `docs/site-notes.md` documents all four sections (locators, fields, observed behavior) and `docs/test-plan.md` holds the phased test cases.

Phase 0 complete (2026-10-07); Phase 1 complete (2026-10-08): base classes, actions, smoke spec green. Phase 2 basic elements complete (2026-10-08): full UI Elements stack + `ui-elements.cy.ts` green (TC-UIE-01/02/03). Phase 3 complete (2026-10-09): selection controls + composite widgets (text area/file upload) with `ui-elements.cy.ts` green (17 tests, TC-UIE-04..09); color picker/time picker don't exist on the page. Phase 4 complete (2026-10-09): forms stack (`src/framework/pages/forms/`, 31 verify methods) + `form.cy.ts` covering TC-FRM-01..08 (8 tests); all 32 observed messages recorded in `docs/site-notes.md`; full suite 26/26 green. Stopping for review before Phase 5 per `PLAN.md`. Phase 7 complete (2026-11-03): all remaining UI Elements blocks covered (TC-UIE-10..23), `ui-elements.cy.ts` 40 tests; app brand is now "React Automation Example" (smoke spec updated); full suite 49/49 green. Phase 5 complete (2026-11-03): products stack + `product.cy.ts` (TC-PRD-01..05, 14 tests); full suite 63/63 green. Phase 6 complete (2026-12-28): home stack + `home.cy.ts` (TC-HOME-01/02, 6 tests), smoke spec moved onto the home coordinator; Cypress upgraded to 16.7.0; full suite 69/69 green in Chrome 159. All planned phases are done.
