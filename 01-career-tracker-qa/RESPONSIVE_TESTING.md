# Responsive Testing — Career Tracker QA Case Study

**Application version:** v1.0.0 (`5c82691`)  
**Primary automation:** `tests/e2e/responsive.spec.js`  
**Portfolio re-run:** 8 December 2026 (Europe/Tallinn)

---

## 1. Tested screen sizes

Automated viewport widths (Playwright `setViewportSize`):

| Width (px) | Typical intent | Automated? |
|-----------:|----------------|------------|
| 320 | Narrow phone / audit minimum | Yes — overflow matrix + modal fit |
| 375 | Common phone (e.g. iPhone SE-class width) | Yes — overflow matrix |
| 390 | Common modern phone width | Yes — overflow + mobile nav + Kanban scroll |
| 430 | Larger phone | Yes — overflow matrix |
| 768 | Tablet | Yes — overflow matrix |
| 1024 | Small desktop / large tablet | Yes — overflow matrix |
| 1440 | Desktop | Yes — overflow matrix |

Heights used in specific tests include `812` (mobile nav a11y test) and default Playwright heights for the overflow matrix.

**Not tested:** physical iPhone Safari, real Android Chrome devices, foldables, or landscape-only device lab scenarios.

---

## 2. Responsive layout checks

Routes exercised at each width (`ROUTES` in `responsive.spec.js`):

1. `dashboard`
2. `applications`
3. `kanban`
4. `companies`
5. `contacts`
6. `calendar`
7. `analytics`
8. `settings`

### Page-level overflow metric

For each route/viewport combination after loading demonstration data:

```text
overflowX = max(documentElement.scrollWidth, body.scrollWidth) > clientWidth + 1
```

**Pass criterion:** `overflowX === false` for page-level scrolling.

### Allowed internal scrolling

- Kanban may scroll horizontally **inside** `.kanban` only.
- Tables may scroll inside `.table-wrap` / analytics table wrappers.
- Modals must fit viewport width (`boundingBox` right edge ≤ viewport width).

### Shell / navigation

- At mobile widths, `#menu-toggle` opens `#sidebar` with `#sidebar-overlay`.
- Overlay dismiss must click an **exposed** region (right strip), because the drawer (~`16rem` / `--sidebar-width`) covers the left portion (see BUG-909).

---

## 3. Overflow testing strategy

| Layer | Approach |
|-------|----------|
| Detection | Scripted `scrollWidth` vs `clientWidth` (not visual guesswork) |
| Data | Demonstration mode loaded so dense UI (tables/cards/calendar) is present |
| Containment CSS | `.table-wrap`, `.directory-card`, `.calendar__nav`, `.modal` clamps; `.view-outlet { min-width: 0 }` |
| Anti-mask | Body must **not** use global `overflow-x: hidden` (commented explicitly in `src/styles/base.css`) |
| Regression suite | Runs in Chromium, Firefox, and WebKit under CI/Pages |

---

## 4. Verified historical issues and fixes

| ID | Issue | Fix evidence |
|----|-------|--------------|
| AUD-002 / AUD-003 / AUD-004 → BUG-907 | 320px page overflow on Analytics, Calendar, Contacts | PR [#12](https://github.com/safr0ra/career-tracker/pull/12); `CHANGELOG.md`; CSS in `components.css` / `layout.css` / `base.css` |
| AUD-005 → BUG-908 | Kanban title/company truncation | PR #12; `.kanban-card__title` / `__company` wrap; actions below heading |
| BUG-909 | WebKit overlay center-click flake/failure | PR [#13](https://github.com/safr0ra/career-tracker/pull/13); click position on exposed overlay |

### Portfolio re-run result (responsive suite)

Under `CI=true npx playwright test` on `5c82691`:

- All `responsive.spec.js` cases passed on Chromium, Firefox, and WebKit (7 viewport tests + modal + nav/Kanban checks per browser).
- Combined multi-browser total for the whole E2E suite: **135 passed**.

### Production spot-check (release verification)

After Pages deploy `48038387953` (8 Dec 2026, ~12:21 Europe/Tallinn Last-Modified):

- Published CSS included Kanban wrap and toast `pointer-events` rules.
- This package does **not** invent mobile screenshots; overflow confidence for v1.0.0 rests on the automated matrix plus the recorded audit fixes.

---

## 5. Remaining responsive gaps

| Gap | Status |
|-----|--------|
| Physical iPhone Safari | **Not Run** |
| Real Android Chrome | **Not Run** |
| Edge-specific manual pass | **Not Run** (Chromium engine covered) |
| Manual visual polish at every breakpoint | See `MANUAL_TESTING_CHECKLIST.md` |
| Landscape phone orientations | **Not Run** |
