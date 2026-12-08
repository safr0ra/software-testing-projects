# Automated Testing — Career Tracker QA Case Study

**Application version:** v1.0.0 (`5c82691`)  
**Portfolio re-run date:** 8 December 2026 (Europe/Tallinn)

---

## 1. Playwright testing architecture

Configuration: `playwright.config.js`

| Setting | Value |
|---------|-------|
| `testDir` | `./tests/e2e` |
| Default local project | Chromium only |
| Multi-browser | Enabled when `CI=true` **or** `PW_BROWSERS=all` |
| `baseURL` | `http://127.0.0.1:4173` |
| `webServer` | `npx --yes serve -l 4173 .` |
| Timeout | 60s per test |
| Retries | 1 on CI, 0 locally |
| Workers | 2 on CI |
| Trace | `on-first-retry` |

Projects (when multi-browser enabled):

1. `chromium`
2. `firefox`
3. `webkit`

**Important:** WebKit/Firefox/Chromium here are Playwright browser **engines**. This is not physical iPhone Safari or a device lab.

---

## 2. Chromium, Firefox and WebKit coverage

| Browser project | Spec count (v1.0.0) | Portfolio re-run |
|-----------------|--------------------:|------------------|
| Chromium | 45 | 45 passed |
| Firefox | 45 | 45 passed |
| WebKit | 45 | 45 passed |
| **Total** | **135** | **135 passed** |

Each project runs the same nine spec files listed below.

---

## 3. Existing automated test scenarios

### 3.1 End-to-end (`tests/e2e/`)

| Spec file | Scenarios (titles) |
|-----------|--------------------|
| `smoke.spec.js` | Opens each module route (`/#/dashboard` … `/#/settings`); global search navigates to applications with query |
| `applications.spec.js` | Create/persist/search/edit/delete; validation blocks invalid create |
| `kanban.spec.js` | Empty state + counts; accessible move + sync; search/filters; pointer drag |
| `companies-contacts.spec.js` | Company CRUD/search/duplicate/unlink; application→company + contact linking; legacy snapshot migration |
| `calendar.spec.js` | Create/navigate/complete/persist; follow-up sync to calendar/dashboard; invalid range blocked |
| `analytics.spec.js` | Empty state honesty; KPIs/charts/filters/dashboard sync; create refreshes analytics; print control / contact PII rules |
| `settings-import-export.spec.js` | Theme persist; demo load/clear; JSON merge round-trip; CSV export + import wizard; DELETE confirmation |
| `a11y-security.spec.js` | Skip link/landmarks; modal focus/Escape; form labels; theme keyboard; unsafe `javascript:` href blocked; mobile nav open/close |
| `responsive.spec.js` | No page-level overflow at 320/375/390/430/768/1024/1440 across eight routes; 320px modal width; 390px nav + Kanban internal scroll |

### 3.2 Unit (`tests/unit/`)

| Suite | Focus |
|-------|-------|
| `domain.test.js` | Application entities, validators, filter/sort, dashboard summaries |
| `companies-contacts.test.js` | Company/contact CRUD, duplicates, unlink, schema migration |
| `calendar-events.test.js` | Event validation, selectors, ICS, follow-up sync, schema v3 |
| `analytics.test.js` | Metrics/rates/funnel/filters/milestones/schema v4 |
| `import-export.test.js` | CSV escaping/BOM, JSON validate/merge/replace, demo isolation, preferences |
| `security.test.js` | `safeExternalHref`, sanitize URLs, CSV formulas, textContent helper, validators |
| `performance.test.js` | CPU thresholds for 100/500/1000-row filter/metrics; debounce |

Additional script: `npm run perf:seed` (`scripts/perf-seed-check.mjs`) — fictional in-memory timings (not browser paint).

---

## 4. GitHub Actions integration

### CI — `.github/workflows/ci.yml`

Triggers: push to `main`, pull requests.

| Job | Steps |
|-----|-------|
| Lint and unit | `npm ci` → `npm run lint` → `npm test` → `npm audit --omit=dev` (continue-on-error) → verify `src/vendor/chart.auto.js` |
| Playwright (matrix) | Per browser `chromium` / `firefox` / `webkit`: install browser → `npx playwright test --project=<browser>` with `CI: true`; upload report on failure |

### Pages — `.github/workflows/pages.yml`

Triggers: push to `main`, `workflow_dispatch`.

| Job | Role |
|-----|------|
| Gate — lint and unit | Same quality bar as CI lint/unit + vendor file check |
| Gate — Playwright (matrix) | Per-browser E2E (`fail-fast: false`) |
| Assemble static site | Copy `index.html`, `404.html`, `.nojekyll`, `public/`, `src/` to `_site` (includes vendor Chart.js) |
| Deploy to GitHub Pages | `actions/deploy-pages` |

**Evidence of release gate failure → fix:**

- Failed Pages on stabilization commit `a4a84d0`: run [48036931027](https://github.com/safr0ra/career-tracker/actions/runs/48036931027) (WebKit mobile-nav overlay)
- Successful Pages after #13 (`5c82691`): run [48038387953](https://github.com/safr0ra/career-tracker/actions/runs/48038387953)

---

## 5. Verified execution results

### 5.1 Historical (from application docs / CI — do not conflate with §5.2)

| When | Evidence | Result |
|------|----------|--------|
| Phase 9 (5 Dec 2026) | `docs/qa/TEST_EXECUTION_REPORT.md` | Chromium E2E 36 passed; unit suites passed; Firefox/WebKit **Not Run** in that report |
| Phase 10 packaging | same report §8 | Chromium 36 passed again |
| Stabilization (8 Dec 2026) | same report §9; PR #12 | Documented **134 passed** across three browsers including `responsive.spec.js` (pre-#13 suite size) |
| Main CI on `a4a84d0` | Actions run `48036930752` | CI success (lint/unit + 3 browsers) |
| Pages on `a4a84d0` | Actions run `48036931027` | **Failed** gate (BUG-909) |
| Main after #13 | Actions runs `48038387586` (CI), `48038387953` (Pages) | **Success** |

### 5.2 Portfolio re-run (this package) — 8 Dec 2026, Europe/Tallinn

Environment: Linux VM, Node 22, commit `5c82691`, tag `v1.0.0`.

| Command | Result |
|---------|--------|
| `npm run lint` | Passed (0 errors) |
| `npm test` | Passed — **55** `ok -` assertions across 7 unit files |
| `CI=true npx playwright test` | **135 passed** in ~2.3 minutes (45 per browser) |

Raw command logs were captured during package creation (`/tmp/qa-lint.log`, `/tmp/qa-unit-full.log`, `/tmp/qa-e2e-full.log` on the build agent). They are not inventing screenshots; counts above are taken from those runs.

### 5.3 Mapping note

Playwright test **titles** are scenario-level. Catalog IDs in `TEST_CASES.md` are mapped where coverage is clear. Unmapped catalog cases remain **Not Run** even when related modules have other automated coverage.
