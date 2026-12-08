# Test Plan — Career Tracker QA Case Study

**Product:** Career Tracker v1.0.0  
**Primary automation:** Playwright + Node unit suites  
**Sources:** `docs/TEST_PLAN.md`, `docs/qa/TEST_STRATEGY.md`, `docs/REQUIREMENTS.md`, CI workflows, release `v1.0.0`  
**Case-study date:** 8 December 2026 (Europe/Tallinn)

---

## 1. Testing scope

### In scope

- Functional testing of Dashboard, Applications, Kanban, Companies, Contacts, Calendar, Analytics, Settings
- Negative testing of validators, import rejection, destructive confirmation
- Boundary / viewport checks (especially 320px–1440px)
- Integration of LocalStorage sync across modules
- Security checks for unsafe URLs, CSV formula injection, textContent rendering
- Performance micro-benchmarks on in-memory datasets (CPU only)
- Partial accessibility smoke (keyboard, landmarks, modal Escape, non-pointer Kanban move)
- Multi-browser automated E2E: Chromium, Firefox, WebKit
- Regression around hash routing, demo isolation, schema migrations
- CI/Pages gate behavior as a release quality gate

### Out of scope (for this package / MVP)

- User accounts, cloud sync, email/calendar provider integrations
- Native mobile apps
- Physical device lab (real iPhone Safari, real Android Chrome)
- Full assistive-technology audit (NVDA/VoiceOver) and formal WCAG certification
- Google Sheets / Excel interactive round-trip beyond BOM/parse unit coverage
- Load testing with thousands of concurrent users (single-user local app)

---

## 2. Functional and non-functional requirements

Primary inventory: `docs/REQUIREMENTS.md` in the application repository.

### Functional (summary)

| Area | Example IDs |
|------|-------------|
| Cross-cutting CRUD, search, filter, sort, LocalStorage, import/export, themes, responsive | FR-01 … FR-14 |
| Dashboard | FR-D1 … FR-D3 |
| Applications | FR-A1 … FR-A5 |
| Kanban | FR-K1 … FR-K4 |
| Companies / Contacts | FR-C1 … FR-C3, FR-T1 … FR-T3 |
| Calendar | FR-V1 … FR-V4 |
| Analytics | FR-N1 … FR-N8 |
| Settings | FR-S1 … FR-S6 |

### Non-functional (summary)

| ID | Category | Test implication |
|----|----------|------------------|
| NFR-01 | Privacy | Fictional fixtures; no real PII in git |
| NFR-02 | Security | Sanitize/validate imports; safe href; no eval of user files |
| NFR-03 | Performance | Interactive paint target; efficient Chart.js loading (now vendored) |
| NFR-04 | Compatibility | Latest major Chromium/Firefox/Safari/Edge — automated engines used as proxy |
| NFR-05 | Accessibility | WCAG 2.2 AA is a **target**, not a certified claim in this package |
| NFR-06 | Maintainability | ES modules, storage abstraction |
| NFR-07 | Deployability | Static GitHub Pages with base-path bootstrap |
| NFR-08 | Testability | Playwright critical flows; pure domain unit tests |
| NFR-09 | i18n | English MVP |
| NFR-10 | Documentation | Architecture/data model/LocalStorage limits documented |

---

## 3. Test strategy

| Level | Approach | Location |
|-------|----------|----------|
| Unit | Node suites for domain, repos, analytics, import/export, security, performance thresholds | `tests/unit/*.test.js` |
| E2E | Playwright against static server (`serve` :4173) | `tests/e2e/*.spec.js` |
| Responsive regression | Measure `scrollWidth` vs `clientWidth` across routes/viewports | `tests/e2e/responsive.spec.js` |
| Security | Unit + dedicated a11y-security E2E | `tests/unit/security.test.js`, `tests/e2e/a11y-security.spec.js` |
| Manual / exploratory | Checklist for gaps automation cannot cover | `MANUAL_TESTING_CHECKLIST.md` |
| CI gate | Lint → unit → matrix E2E; Pages deploy needs same gate | `.github/workflows/ci.yml`, `pages.yml` |

**Risk-based priority:** P0 data-loss / security / routing; P1 core CRUD and sync; P2 polish/UX; P3 nice-to-have.

**Honesty rule:** Catalog cases without automated mapping or recorded manual execution remain **Not Run**. Historical results are labeled separately from the portfolio re-run.

---

## 4. Test environment

### Portfolio re-run (this package)

| Attribute | Value |
|-----------|-------|
| OS | Linux (CI-like VM) |
| Node | 22.x (aligned with GitHub Actions) |
| Application version | `1.0.0` (`src/app/version.js`, `package.json`) |
| Git commit | `5c82691` |
| Git tag | `v1.0.0` |
| Browsers | Playwright Chromium, Firefox, WebKit |
| App server | `npx serve -l 4173 .` (Playwright `webServer`) |
| Production reference | https://safr0ra.github.io/career-tracker/ |

### Production verification notes (release verification, 8 Dec 2026)

After Pages deploy run `48038387953` succeeded:

- `src/vendor/chart.auto.js` returned HTTP 200
- `chartLoader.js` imported the local vendor bundle (no jsDelivr CDN)
- Responsive/Kanban CSS containment present in published `components.css`

---

## 5. Entry and exit criteria

### Entry criteria

- Source on a known commit/tag (`v1.0.0` / `5c82691` for this package)
- Dependencies installable (`npm ci`)
- Playwright browsers installable for the matrix under test
- Test catalog and requirements available for traceability

### Exit criteria (release-quality bar used for v1.0.0)

- `npm run lint` passes
- `npm test` passes
- Multi-browser Playwright suite passes on CI and/or local `CI=true` run
- Pages deploy workflow succeeds on `main` when publishing
- Known defects either fixed or explicitly accepted as limitations
- No claim of physical iOS Safari or full WCAG certification without evidence

### Case-study package exit

- Nine required documents present
- Portfolio automation re-run recorded
- Gaps listed (Not Run / limitations)
- ZIP archive produced for portfolio repository import

---

## 6. Risks and limitations

| Risk / limitation | Mitigation / note |
|-------------------|-------------------|
| Playwright ≠ real device Safari/Chrome | Document as engine coverage; keep physical devices Not Run |
| Catalog larger than automation | Map what automation covers; leave rest Not Run |
| LocalStorage volatility / no encryption | Documented product limitation, not a test defect |
| Flaky overlay/toast interactions historically blocked Pages | Fixed in #11 / #13; regression covered by settings + a11y E2E |
| Performance unit tests are CPU-only | Do not claim UI lag for 1000 rows without browser measurement |
| Accessibility target vs claim | Partial automated smoke only; AT/contrast lab Not Run |
| Single-user static app | No multi-tenant or backend API testing |

---

## 7. Deliverables

1. This test plan  
2. Test case catalog with statuses  
3. Bug reports with PR/commit linkage  
4. Automation and responsive reports  
5. Requirements traceability matrix  
6. Test execution report (historical + new)  
7. Manual testing checklist  
8. Downloadable ZIP for the separate QA portfolio repository  
