# Bug Reports — Career Tracker QA Case Study

**Rule:** Only defects with repository evidence (audit notes, CHANGELOG, failing CI, or merged PRs) are listed. No invented bugs.

Severity scale: **Blocker** / **Major** / **Minor** / **Info**  
Priority scale: **P0** / **P1** / **P2** / **P3**

---

## BUG-901 — Unsafe `javascript:` URLs could become `href` after JSON import

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-901 |
| **Description** | Crafted backup JSON could store `javascript:` in URL fields; detail views set `href` directly even though UI validators blocked the form path. |
| **Steps to reproduce** | 1. Craft JSON backup with `sourceUrl` / `website` / `linkedin` = `javascript:alert(1)`. 2. Merge import. 3. Open detail view and inspect anchors. |
| **Expected behavior** | Unsafe schemes rejected or stripped; never used as `href`. |
| **Actual behavior** | Entities stored raw URLs; render path trusted stored values. |
| **Severity** | Major (security) |
| **Priority** | P0 |
| **Resolution** | Fixed — `sanitizeUrlFields` on JSON import; `safeExternalHref` at render; calendar location scheme validation tightened. |
| **Related** | PR [#9](https://github.com/safr0ra/career-tracker/pull/9); `tests/unit/security.test.js`; `tests/e2e/a11y-security.spec.js`; `docs/qa/BUG_REPORTS.md` |

---

## BUG-902 — Global search still showed Phase 3 stub toast

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-902 |
| **Description** | Top search pressed Enter showed a Phase 3 placeholder toast instead of navigating to Applications. |
| **Steps to reproduce** | 1. Enter text in global search. 2. Press Enter. |
| **Expected behavior** | Navigate to Applications with query applied. |
| **Actual behavior** | Toast: “Global search will filter applications in Phase 3.” |
| **Severity** | Minor |
| **Priority** | P2 |
| **Resolution** | Fixed — hash `#/applications?q=…`; router parses query; Applications seeds search box. |
| **Related** | PR [#9](https://github.com/safr0ra/career-tracker/pull/9); `tests/e2e/smoke.spec.js` |

---

## BUG-903 — Analytics rebuilt all Chart.js instances on every filter keystroke

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-903 |
| **Description** | Typing in Analytics filters destroyed and recreated all charts on each `input` event. |
| **Steps to reproduce** | 1. Open Analytics with data. 2. Type quickly in country/company/industry filters. |
| **Expected behavior** | Debounced or incremental updates. |
| **Actual behavior** | Full chart destroy/recreate per keystroke. |
| **Severity** | Major (performance) |
| **Priority** | P1 |
| **Resolution** | Fixed — ~220ms debounce on text filters. |
| **Related** | PR [#9](https://github.com/safr0ra/career-tracker/pull/9) |

---

## BUG-904 — Applications table rendered unbounded DOM for large lists

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-904 |
| **Description** | Applications list rendered every row; search rebuilt the full table each keystroke. |
| **Steps to reproduce** | 1. Load hundreds of applications. 2. Open list and type in search. |
| **Expected behavior** | Pagination or virtualization; debounced rebuild. |
| **Actual behavior** | Full `forEach` row render; no pager. |
| **Severity** | Major (performance) |
| **Priority** | P1 |
| **Resolution** | Fixed — page size 50 + pager; ~200ms debounce on text filters. |
| **Related** | PR [#9](https://github.com/safr0ra/career-tracker/pull/9) |

---

## BUG-905 — Event location with non-http URL schemes not fully validated

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-905 |
| **Description** | Calendar location validation only URL-checked values already matching `^https?:`, leaving other schemes insufficiently guarded. |
| **Steps to reproduce** | 1. Set location to `javascript:alert(1)` via crafted payload. 2. Observe validator behavior. |
| **Expected behavior** | URL-like schemes that are not http(s) are rejected. |
| **Actual behavior** | Incomplete validation for non-http schemes. |
| **Severity** | Minor (defense-in-depth) |
| **Priority** | P1 |
| **Resolution** | Fixed — any `scheme:` location must pass `isValidUrl` (http/https). |
| **Related** | PR [#9](https://github.com/safr0ra/career-tracker/pull/9); `tests/unit/security.test.js` |

---

## BUG-906 — Toast overlay blocked Settings “Delete all data” clicks (Pages gate failure)

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-906 |
| **Description** | After Export JSON, the toast stack intercepted clicks on “Delete all data…”, causing Playwright retries and failing the Pages deploy gate. |
| **Steps to reproduce** | 1. Open Settings. 2. Export JSON (toast appears). 3. Immediately click Delete all data… |
| **Expected behavior** | Destructive control remains clickable; toast does not steal pointer events from page actions. |
| **Actual behavior** | Toast overlay intercepted clicks; E2E timed out / failed on Chromium in Pages workflow. |
| **Severity** | Major (release blocker for Pages) |
| **Priority** | P0 |
| **Resolution** | Fixed — `.toast { pointer-events: none }` with interactive close; dismiss timer pauses on hover/focus and resumes. |
| **Related** | PR [#11](https://github.com/safr0ra/career-tracker/pull/11); commit `7f09b3b`; `src/components/toast.js`; `src/styles/components.css`; `tests/e2e/settings-import-export.spec.js` |

---

## BUG-907 — Page-level horizontal overflow at 320px (Analytics / Calendar / Contacts)

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-907 (audit IDs AUD-002 / AUD-003 / AUD-004) |
| **Description** | At ~320px width with demo data, Analytics tables, Calendar toolbar/panels, and Contacts directory cards caused page-level horizontal scrolling. |
| **Steps to reproduce** | 1. Load demo data. 2. Set viewport to 320px width. 3. Visit Analytics, Calendar, Contacts. 4. Compare `documentElement.scrollWidth` to `clientWidth`. |
| **Expected behavior** | No page-level horizontal overflow; internal scroll containers allowed where designed (e.g. Kanban board). |
| **Actual behavior** | `scrollWidth > clientWidth` on affected routes. |
| **Severity** | Major (responsive usability) |
| **Priority** | P1 |
| **Resolution** | Fixed — table/card containment, calendar nav wrap, modal clamp; removed body-level `overflow-x: hidden` mask. |
| **Related** | PR [#12](https://github.com/safr0ra/career-tracker/pull/12); commit `a4a84d0`; `CHANGELOG.md`; `tests/e2e/responsive.spec.js`; `src/styles/components.css`, `base.css`, `layout.css` |

---

## BUG-908 — Kanban card titles truncated / hard to read with action buttons

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-908 (audit ID AUD-005) |
| **Description** | Kanban card headers truncated company/job titles when action buttons shared the heading row. |
| **Steps to reproduce** | 1. Create applications with long titles/company names. 2. Open Kanban on a narrow card column. 3. Observe title/company truncation. |
| **Expected behavior** | Titles wrap; actions remain usable. |
| **Actual behavior** | Truncation to a short horizontal band with actions competing for space. |
| **Severity** | Minor / Major (usability — treated as Major in audit remediation) |
| **Priority** | P1 |
| **Resolution** | Fixed — multiline wrap (`overflow-wrap: anywhere`); actions moved below headings. |
| **Related** | PR [#12](https://github.com/safr0ra/career-tracker/pull/12); `src/styles/components.css` (`.kanban-card__title`) |

---

## BUG-909 — WebKit mobile-nav overlay center-click timed out (Pages gate failure)

| Field | Value |
|-------|-------|
| **Bug ID** | BUG-909 |
| **Description** | Pages gate on `a4a84d0` failed: WebKit test `mobile nav drawer opens and closes` timed out clicking `#sidebar-overlay` because the open sidebar (~16rem) intercepted the default center click. |
| **Steps to reproduce** | 1. Set viewport 375×812. 2. Open mobile nav. 3. Click center of `#sidebar-overlay` with Playwright default actionability. |
| **Expected behavior** | Overlay dismisses drawer (or test clicks an exposed overlay region). |
| **Actual behavior** | Sidebar nav intercepted pointer events; 60s timeout after retries. CI matrix WebKit job had passed; combined Pages gate failed. |
| **Severity** | Major (release blocker for Pages) |
| **Priority** | P0 |
| **Resolution** | Fixed — click exposed right strip of overlay; Pages e2e aligned to per-browser matrix. |
| **Related** | PR [#13](https://github.com/safr0ra/career-tracker/pull/13); commit `5c82691`; failed run [48036931027](https://github.com/safr0ra/career-tracker/actions/runs/48036931027); successful Pages [48038387953](https://github.com/safr0ra/career-tracker/actions/runs/48038387953); `tests/e2e/a11y-security.spec.js` |

---

## Known limitations (not defects)

These are product/process limitations documented at release — **not** open bugs:

1. LocalStorage is unencrypted and browser-profile specific.
2. No cross-device sync or accounts.
3. Playwright WebKit ≠ physical iPhone Safari testing.
4. Full WCAG 2.2 AA audit with assistive technology **not** completed — compliance is **not claimed**.
5. Full 96-case manual catalog remains partially **Not Run** (see `TEST_CASES.md`).

Historical note: early Phase 9 docs mentioned Chart.js CDN runtime dependency; as of v1.0.0 / PR #12 Chart.js is vendored locally (`src/vendor/chart.auto.js`).
