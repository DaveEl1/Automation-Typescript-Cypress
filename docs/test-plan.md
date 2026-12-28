# Test Plan — React Automation Example (http://localhost:5173/)

Scope: the four client-side sections only — Home, Products, Forms, UI Elements. See `docs/site-notes.md` for locators and observed behavior.

## Conventions

- One spec file per section under `cypress/e2e/`.
- Tests drive **coordinators** (workflows); they never call raw Cypress actions directly — journey code stays independent of action code.
- Locators: prefer `data-testid` where present (UI Elements), ids otherwise; role + name for buttons/nav.
- Test case IDs: `TC-<SECTION>-NN`. Statuses: pending / in progress / done.

## Phases

### Phase 0 — Scaffolding & smoke test

npm scaffolding, TypeScript strict setup, Cypress config, folder skeleton, docs ported from the reference project, browser-launch + homepage-load smoke spec (`cypress/e2e/smoke.cy.ts`).

### Phase 1 — Base classes & actions (`src/framework/base/`)

`validation-result.ts`, `base-locators.ts`, `i-page.ts`, `page-factory.ts`, `base-page.ts`, `base-actor.ts`, `base-validator.ts`, `base-coordinator.ts`, plus one file per raw action in `src/framework/base/actions/`. Verified by typecheck + lint only (no specs yet).

### Phase 2 — UI Elements: Basic Elements

| ID        | Block                  | Steps                                                         | Expected                                                                                    | Status          |
| --------- | ---------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------- |
| TC-UIE-01 | Text Field (Input Box) | Open `/ui-elements`; type a known string into `ui-text-field` | Output box (`ui-output-text-field`) contains the entered text, rendered as `Output: <text>` | done 2026-10-08 |
| TC-UIE-02 | Checkbox               | Toggle checkbox off, then on                                  | Output tracks checked state both ways                                                       | done 2026-10-08 |
| TC-UIE-03 | Radio Buttons          | Select each option in turn                                    | Output shows the selected option label/value                                                | done 2026-10-08 |

### Phase 3 — UI Elements: Selection Controls & Composite Widgets

Dropdown select, slider, toggle switch, date picker (Selection Controls); color picker, file upload, textarea, range input, time picker (Composite Widgets). One test case per block, same pattern as Phase 2: set the control → assert its output box. File upload needs a fixture file (`.txt`).

| ID        | Block           | Steps                                                                   | Expected                                                                         | Status               |
| --------- | --------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------- |
| TC-UIE-04 | Dropdown select | Choose each country in turn, then reset to the placeholder              | `Output: <country>` each time; `Output: No option selected` after reset          | done 2026-10-09      |
| TC-UIE-05 | Slider          | Set a mid-range value; then set min and max                             | `Value: <n>` reflects each value                                                 | done 2026-10-09      |
| TC-UIE-06 | Toggle switch   | Turn on then off; toggle rapidly three times                            | `Output: On` / `Output: Off` tracks the switch state                             | done 2026-10-09      |
| TC-UIE-07 | Date picker     | Pick a date, then clear the input                                       | `Selected date: <yyyy-mm-dd>`; `No date selected` after clearing                 | done 2026-10-09      |
| TC-UIE-08 | Text area       | Type a known string, then clear the field                               | `<n> characters` matches the typed length; `0 characters` after clearing         | done 2026-10-09      |
| TC-UIE-09 | File upload     | Attach `cypress/fixtures/upload-note.txt`, then click "Clear files"     | List shows `<name> (<size> KB)` + clear button appears; list gone after clearing | done 2026-10-09      |
| —         | Color picker    | Control does not exist on the page (no `input[type=color]`)             | —                                                                                | n/a                  |
| —         | Range input     | Same control as the Slider (`input[type=range]`) — covered by TC-UIE-05 | —                                                                                | covered by TC-UIE-05 |
| —         | Time picker     | Control does not exist on the page (no `input[type=time]`)              | —                                                                                | n/a                  |

### Phase 4 — Forms

Validation-focused; all forms are `novalidate`, so expected messages come from app code and must be captured empirically first.

| ID        | Form             | Focus                                                                                                         | Status          |
| --------- | ---------------- | ------------------------------------------------------------------------------------------------------------- | --------------- |
| TC-FRM-01 | Sign in          | Valid credentials (any email + password ≥ 8) succeed; short/empty password shows validation message           | done 2026-10-09 |
| TC-FRM-02 | Create account   | Submit empty → required-field messages; short password and mismatched confirm rejected; valid submit succeeds | done 2026-10-09 |
| TC-FRM-03 | Contact us       | Required fields enforced; subject select defaults to General                                                  | done 2026-10-09 |
| TC-FRM-04 | Choose a plan    | Defaults (pro/monthly) reflected in output/confirmation after subscribe                                       | done 2026-10-09 |
| TC-FRM-05 | Card payment     | Invalid card number rejected; 4242 4242 4242 4242 accepted per hint                                           | done 2026-10-09 |
| TC-FRM-06 | Quick survey     | Rating + recommendation required; optional comments skipped                                                   | done 2026-10-09 |
| TC-FRM-07 | Account settings | Save persists checkbox/select state in output/confirmation                                                    | done 2026-10-09 |
| TC-FRM-08 | Search & filter  | Filters apply without error (no results table on this page — assert app feedback)                             | done 2026-10-09 |

### Phase 5 — Products CRUD

| ID        | Scenario                    | Focus                                                                                                          | Status          |
| --------- | --------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------- |
| TC-PRD-01 | Add product (valid)         | Fill all five fields, submit → new row appears in `table.product-table` with entered values                    | done 2026-11-03 |
| TC-PRD-02 | Add product (invalid/empty) | Submit empty form → app-side validation messages; no row added                                                 | done 2026-11-03 |
| TC-PRD-03 | Edit product                | Row-scoped `Edit` → fields pre-filled, change one value, save → row updated                                    | done 2026-11-03 |
| TC-PRD-04 | Delete product              | Row-scoped `Delete` (confirm dialog if present) → row removed; count decreases by 1                            | done 2026-11-03 |
| TC-PRD-05 | Simulate API errors         | Toggle "Simulate API errors", perform add/edit/delete → error state with retry appears, then recovers on retry | done 2026-11-03 |

### Phase 6 — Home & navigation

| ID         | Scenario | Focus                                                                                               | Status          |
| ---------- | -------- | --------------------------------------------------------------------------------------------------- | --------------- |
| TC-HOME-01 | Nav bar  | Each nav button (and the brand) shows the correct heading and is marked current; no route to assert | done 2026-12-28 |
| TC-HOME-02 | CTA      | "Open product manager" shows the Products section                                                   | done 2026-12-28 |

### Phase 7 — UI Elements: remaining blocks

The 13 blocks with no coverage after Phase 3, plus the untested Show/Hide button on the already-covered password input. Probed against the live DOM 2026-11-03 — exact strings and quirks are in `docs/site-notes.md`. Same pattern as Phases 2–3 (set control → assert output/state), batched by the page's `h2` groups. Independent of Phases 5–6.

**7a — Basic & interactive leftovers**

| ID        | Block                 | Steps                                                   | Expected                                                                                            | Status          |
| --------- | --------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------- |
| TC-UIE-10 | Click counter         | Click once, then again                                  | `Clicked 1 time` (singular), then `Clicked 2 times`                                                 | done 2026-11-03 |
| TC-UIE-11 | Multi checkboxes      | Check Email, then Push notifications; then uncheck both | `Selected: Email` → `Selected: Email, Push notifications` → `Nothing selected`                      | done 2026-11-03 |
| TC-UIE-12 | Multi select dropdown | Select Engineering + Sales; then deselect all           | `Selected: Engineering, Sales` → `Nothing selected`                                                 | done 2026-11-03 |
| TC-UIE-13 | Search input          | Type `AP`; type a term with no match; clear             | Results are exactly Apple, Apricot, Grape (case-insensitive substring); list not rendered otherwise | done 2026-11-03 |
| TC-UIE-14 | Password visibility   | Type a secret, click Show, then Hide                    | Input `type=text` + button "Hide", then back to `type=password` + "Show"                            | done 2026-11-03 |

**7b — Complex components**

| ID        | Block      | Steps                                                | Expected                                                                                                   | Status          |
| --------- | ---------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | --------------- |
| TC-UIE-15 | Accordion  | Check default; expand header 1; click header 1 again | Panel 0 open by default; only panel 1 open (single-open); then all collapsed (`aria-expanded`, panel gone) | done 2026-11-03 |
| TC-UIE-16 | Tabs       | Click Activity, Settings, Overview in turn           | `ui-tabs-output` shows that tab's copy; `aria-selected=true` only on the clicked tab                       | done 2026-11-03 |
| TC-UIE-17 | Data table | Check default; click Name; click Price twice         | Name A→Z by default, then Z→A; Price low→high, then high→low; `aria-sort` follows the active column        | done 2026-11-03 |
| TC-UIE-18 | Pagination | Check page 1; Next; jump to page 7; Previous         | `Page 1 of 7` + Prev disabled; `Page 2 of 7`; `Page 7 of 7` + Next disabled; `Page 6 of 7`                 | done 2026-11-03 |

**7c — Advanced elements**

| ID        | Block        | Steps                                                        | Expected                                                                                               | Status          |
| --------- | ------------ | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | --------------- |
| TC-UIE-19 | Progress bar | Click Start and wait for completion                          | Button disabled while running; `100%` and `aria-valuenow=100` within ~4 s; button relabelled "Restart" | done 2026-11-03 |
| TC-UIE-20 | Toast        | Click Show Toast                                             | `role=alert` "Success! Action completed." visible; output `Output: Success! Action completed.`         | done 2026-11-03 |
| TC-UIE-21 | Modal dialog | Open + close via Close button; via overlay click; via Escape | Dialog rendered after open; gone after each of the three close paths                                   | done 2026-11-03 |
| TC-UIE-22 | Tooltip      | Hover the trigger, then move away; focus the trigger         | "This is a tooltip" appears on hover/focus, is removed on mouseout                                     | done 2026-11-03 |
| TC-UIE-23 | Star rating  | Click star 3, then star 1                                    | `Output: 3 stars` with stars 1–3 active; then `Output: 1 star` with only star 1 active                 | done 2026-11-03 |

## Definition of done (per test case)

1. Locators, actor(s), validator(s), coordinator wired per architecture rules (one file each; no mixing journey code with action code).
2. Test passes via `npx cypress run --spec cypress/e2e/<spec>.cy.ts`.
3. Observed app behavior that differed from assumption is recorded back in `docs/site-notes.md`.
