# Test Execution Report — Career Tracker QA Case Study

This report separates **historical** project results (from repository QA docs and GitHub Actions) from the **portfolio re-run** executed while assembling this package.

---

## A. Portfolio re-run (new execution)

| Field | Value |
|-------|-------|
| **Execution date** | 8 December 2026 (Europe/Tallinn) |
| **Application version** | 1.0.0 (`src/app/version.js`, `package.json`) |
| **Git commit** | `5c82691bca310c927b544abf2349749931e7db33` |
| **Git tag** | `v1.0.0` |
| **Environment** | Linux CI-like VM; Node 22; Playwright Chromium/Firefox/WebKit; static `serve` on `:4173` |
| **Live app reference** | https://safr0ra.github.io/career-tracker/ |

### Commands and results

| Command | Passed | Failed | Blocked | Notes |
|---------|-------:|-------:|--------:|-------|
| `npm run lint` | 1 job | 0 | 0 | ESLint 10 on `src` + `tests` |
| `npm test` | 55 assertions | 0 | 0 | Seven unit files |
| `CI=true npx playwright test` | **135** | 0 | 0 | 45 per browser × 3 |

### Catalog outcomes after mapping

| Status | Count |
|--------|------:|
| Passed (auto / partial / CPU-only) | 58 |
| Failed | 0 |
| Blocked | 0 |
| **Not Run** | 38 |
| **Total catalog cases** | 96 |

Details: `TEST_CASES.md`.

### Final QA assessment (portfolio re-run)

Career Tracker **v1.0.0** at `5c82691` meets the automated release gate used by the project: lint, unit, and multi-browser Playwright all green in this environment. Production Pages content for the stabilization build was previously verified after deploy run `48038387953`. Remaining risk is concentrated in **Not Run** manual/AT/device/catalog gaps, not in failing automation.

---

## B. Historical executions (do not treat as this package’s new run)

### B1. Phase 9 QA (5 December 2026) — `docs/qa/TEST_EXECUTION_REPORT.md`

| Bucket | Result |
|--------|--------|
| Unit | All listed suites Passed |
| Playwright Chromium | **36 passed** (pre-`responsive.spec.js`) |
| Firefox / WebKit | **Not Run** in that report |
| Catalog manual fill | **0** executed / 96 Not Run (catalog left blank by design) |
| Defects found | BUG-901 … BUG-905 (all fixed in PR #9) |
| Lighthouse (lab, empty dashboard) | Performance **0.89**, Accessibility **0.95**, LCP ~3.3s — **not** WCAG certification |

### B2. Phase 10 packaging re-verification

| Check | Result |
|-------|--------|
| lint / unit / Chromium e2e | Passed (36 e2e) |
| Local Pages path simulation | Passed per project report |
| Production github.io at that moment | Later verified live |

### B3. Stabilization (8 December 2026) — PR #12 / docs

| Check | Result |
|-------|--------|
| Multi-browser e2e (documented) | **134 passed** across Chromium/Firefox/WebKit including responsive suite |
| Responsive overflow after AUD-002–004 | No page-level overflow in measured checks |
| Chart.js | Vendored locally |
| npm audit (prod) | 0 vulnerabilities (as documented) |

### B4. Release verification Actions (8 December 2026)

| Run | Workflow | Conclusion |
|-----|----------|------------|
| [48036930752](https://github.com/safr0ra/career-tracker/actions/runs/48036930752) | CI on `a4a84d0` | success |
| [48036931027](https://github.com/safr0ra/career-tracker/actions/runs/48036931027) | Pages on `a4a84d0` | **failure** (BUG-909) |
| [48038387586](https://github.com/safr0ra/career-tracker/actions/runs/48038387586) | CI on `5c82691` | success |
| [48038387953](https://github.com/safr0ra/career-tracker/actions/runs/48038387953) | Pages on `5c82691` | **success** (deploy) |
| Release | https://github.com/safr0ra/career-tracker/releases/tag/v1.0.0 | published 8 Dec 2026 12:22 Europe/Tallinn (`10:22:28Z`) |

Suite size note: stabilization docs cite **134** E2E executions; the portfolio re-run on the post-#13 tree lists **135** tests (`--list` / run). The delta is expected from suite evolution between those documentation snapshots — both figures are reported as recorded, not rounded inventively.

---

## C. Known limitations

1. Physical iPhone Safari / real Android Chrome: **Not Run**
2. Screen-reader AT (NVDA/VoiceOver): **Not Run**
3. Full WCAG 2.2 AA audit: **Not Run** — **not claimed**
4. Microsoft Edge manual: **Not Run** (Chromium engine covered)
5. Google Sheets CSV interactive round-trip: **Not Run**
6. Browser UI lag / memory with 1000 LocalStorage rows: **Not Run** (CPU unit only)
7. 38 catalog cases remain **Not Run** after honest automation mapping

---

## D. Recommendation

**Ship confidence for v1.0.0 automated gates: Pass.**  
**Portfolio honesty: Pass** — gaps explicitly labeled.  
**Next testing investment:** manual checklist items, AT spot-checks, and physical-device smoke if targeting mobile Safari users.
