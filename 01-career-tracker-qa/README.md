# Career Tracker — Software Testing & QA Case Study

**Author:** Arina Safronova  
**Subject application:** Career Tracker v1.0.0  
**Case-study package date:** 8 December 2026 (Europe/Tallinn)  
**Verified application commit:** `5c82691` (annotated tag `v1.0.0`)

This folder is a **standalone QA portfolio package**. It documents how Career Tracker was planned, tested, stabilized, and released. It does **not** modify the application source code.

---

## 1. Project overview

Career Tracker is a **local-first** static web application for students and job seekers. Users manage job and internship applications, companies, contacts, calendar events, and analytics entirely in the browser using LocalStorage. There is no backend and no user accounts.

The product was built in phased pull requests (#1–#10), hardened in Phase 9 QA (#9), packaged for GitHub Pages (#10–#11), stabilized after a technical audit (#12), and released as **v1.0.0** after a Pages-gate WebKit fix (#13).

| Item | Value |
|------|-------|
| Repository | https://github.com/safr0ra/career-tracker |
| Live application | https://safr0ra.github.io/career-tracker/ |
| Release | https://github.com/safr0ra/career-tracker/releases/tag/v1.0.0 |
| License | MIT |
| Architecture | Vanilla ES modules, LocalStorage schema migrations v1–v4 |

---

## 2. Application functionality

| Module | Capability |
|--------|------------|
| Dashboard | Status counts, upcoming interviews/deadlines, quick actions |
| Applications | CRUD, search/filter/sort, pagination, status history |
| Kanban | Seven status columns, pointer drag, keyboard Move, filters |
| Companies | CRUD, duplicate detection, unlink rules |
| Contacts | CRUD, company/application linking, fictional demo isolation |
| Calendar | Events (interview/deadline/follow-up/other), month navigation, follow-up sync |
| Analytics | Chart.js KPIs/charts, shared metrics with Dashboard, filters, print report |
| Settings | Theme, demo mode, JSON backup/restore, CSV import/export, destructive reset |

Privacy stance: no real PII in fixtures; exports are user-controlled; Chart.js is **vendored** locally (`src/vendor/chart.auto.js`) so production does not depend on a chart CDN.

---

## 3. Testing objectives

1. Verify functional CRUD and cross-module consistency for all MVP modules.
2. Protect privacy and security behaviors (safe render, URL sanitization, CSV formula neutralization, no real PII in demo data).
3. Confirm responsive layout without page-level horizontal overflow from 320px to 1440px.
4. Exercise Chromium, Firefox, and WebKit via Playwright (engine-level coverage; **not** physical device certification).
5. Gate CI and GitHub Pages deploys on lint, unit, and multi-browser E2E.
6. Document defects honestly; never invent passes, screenshots, or WCAG compliance claims.

---

## 4. Technologies and tools

| Layer | Tools |
|-------|-------|
| Application | HTML, CSS, vanilla JavaScript (ES modules), LocalStorage |
| Charts | Chart.js 4.4.7 (vendored ESM via esbuild) |
| Unit tests | Node.js assertion-style suites under `tests/unit/` |
| E2E | Playwright 1.49 (`tests/e2e/`), static `serve` on port 4173 |
| Lint | ESLint 10 flat config |
| CI/CD | GitHub Actions: `.github/workflows/ci.yml`, `.github/workflows/pages.yml` |
| Hosting | GitHub Pages |

---

## 5. Package contents

| File | Purpose |
|------|---------|
| [README.md](./README.md) | This overview |
| [TEST_PLAN.md](./TEST_PLAN.md) | Scope, strategy, environments, entry/exit criteria |
| [TEST_CASES.md](./TEST_CASES.md) | 96 catalog cases with execution status |
| [BUG_REPORTS.md](./BUG_REPORTS.md) | Historical defects with resolution evidence |
| [AUTOMATED_TESTING.md](./AUTOMATED_TESTING.md) | Playwright architecture, CI, verified runs |
| [RESPONSIVE_TESTING.md](./RESPONSIVE_TESTING.md) | Viewport matrix and overflow findings |
| [REQUIREMENTS_TRACEABILITY_MATRIX.md](./REQUIREMENTS_TRACEABILITY_MATRIX.md) | Requirements ↔ test cases |
| [TEST_EXECUTION_REPORT.md](./TEST_EXECUTION_REPORT.md) | Historical + portfolio re-run results |
| [MANUAL_TESTING_CHECKLIST.md](./MANUAL_TESTING_CHECKLIST.md) | Practical manual follow-up checklist |

---

## 6. Portfolio re-run snapshot (8 Dec 2026)

Executed against commit `5c82691` in a Linux CI-like environment:

| Command | Result |
|---------|--------|
| `npm run lint` | Passed |
| `npm test` | Passed (55 unit assertions) |
| `CI=true npx playwright test` | **135 passed** (45 × Chromium + Firefox + WebKit) |

Catalog mapping after this re-run: **58** cases marked Passed (auto / partial / CPU-only), **38** Not Run, **0** Failed. See `TEST_CASES.md` and `TEST_EXECUTION_REPORT.md`.

---

## 7. Explicit non-claims

- Physical iPhone Safari / real Android Chrome device testing was **not** performed.
- Full WCAG 2.2 AA audit with assistive technology was **not** completed.
- Catalog cases marked **Not Run** were not silently treated as passes.
- This package was generated **outside** the Career Tracker git history and is intended for a separate QA portfolio repository.
