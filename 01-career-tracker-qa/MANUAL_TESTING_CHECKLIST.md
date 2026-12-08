# Manual Testing Checklist — Career Tracker QA Case Study

Practical follow-up checklist for areas **not fully covered** by automation or left **Not Run** in `TEST_CASES.md`.  
Check items only when actually executed; leave unchecked otherwise. Do not invent dates or outcomes.

**Suggested build:** v1.0.0 — https://safr0ra.github.io/career-tracker/ or local `npm start`  
**Browsers to consider:** latest Chrome, Firefox, Safari (desktop), Edge

---

## 1. First-run / empty states

- [ ] Fresh profile / cleared LocalStorage shows empty Dashboard guidance (TC-UX-001)
- [ ] Each module empty state shows a clear CTA
- [ ] After reset-all, empty CTAs still appear (TC-REG-004)

## 2. Applications & Dashboard

- [ ] Combined status + priority filters with sort by date (TC-FUN-004)
- [ ] Dashboard active counts match Applications for a known dataset (TC-FUN-006)
- [ ] Upcoming / overdue widgets show correct window and overdue styling (TC-FUN-006 / TC-FUN-019)
- [ ] Dashboard quick action creates an application (TC-FUN-007)
- [ ] Long notes and HTML-looking text render as text only (TC-UX-006 / TC-SEC-001 visual)

## 3. Kanban usability

- [ ] Card shows role, company, priority, next event summary (TC-FUN-011)
- [ ] Drag feel and toast feedback acceptable on trackpad/mouse (TC-UX-004)
- [ ] Long titles wrap without clipping actions (regression for BUG-908)

## 4. Calendar / overdue accessibility

- [ ] Overdue deadlines use text/icon, not color alone (TC-FUN-019 / TC-A11Y-004)
- [ ] Week/day views if exposed behave correctly with linked applications

## 5. Import / export edge paths

- [ ] JSON **replace** mode clears after auto-backup (TC-FUN-029)
- [ ] CSV import template mapping + duplicate skip end-to-end (TC-FUN-031)
- [ ] Corrupt/non-JSON file UX message is clear (TC-NEG-005 UI)
- [ ] Wrong app id / future schemaVersion messages (TC-NEG-003 / TC-NEG-004 UI)
- [ ] Exported CSV opens in Excel and Google Sheets with expected columns/BOM (TC-COMPAT-005)

## 6. Settings & privacy

- [ ] LocalStorage usage estimate and privacy notes readable (TC-FUN-035)
- [ ] Theme light/dark/system visually correct across modules (TC-FUN-026 visual)
- [ ] Charts readable in both themes (TC-UX-005)

## 7. Security / resilience (manual)

- [ ] No unexpected third-party network calls carrying user content while using the app (TC-SEC-006) — use DevTools Network
- [ ] Storage quota / private-mode failure surfaces a safe message if reproducible (TC-SEC-008)

## 8. Accessibility (assistive technology)

- [ ] Keyboard-only full shell traversal beyond smoke (TC-A11Y-001 extended)
- [ ] Form errors announced with NVDA or VoiceOver (TC-A11Y-002)
- [ ] Contrast spot-check for body text, buttons, errors in light and dark (TC-A11Y-006)
- [ ] Full WCAG 2.2 AA audit — only if formally commissioned; **do not claim** without report

## 9. Compatibility / devices

- [ ] Microsoft Edge latest smoke (TC-COMPAT-004)
- [ ] Physical iPhone Safari smoke (routing, LocalStorage, forms, Kanban) — **not** Playwright WebKit
- [ ] Physical Android Chrome smoke
- [ ] Landscape phone orientation quick pass

## 10. Performance (browser)

- [ ] Cold load interactive feel on mid-range laptop broadband (TC-PERF-001) — record measured LCP if tooling used
- [ ] 100 / 500 / 1000 applications: list, Kanban, Analytics remain usable (TC-PERF-002–004 UI)
- [ ] Confirm Analytics still works offline relative to Chart.js vendor (no CDN dependency)

## 11. Regression after release

- [ ] Hash deep-link `#/analytics` reload on GitHub Pages base path `/career-tracker/`
- [ ] Demo mode on → personal create → clear demo keeps personal records
- [ ] Toast after export does not block Delete all data (BUG-906 regression)
- [ ] Mobile nav overlay dismiss works by tapping dimmed area beside drawer (BUG-909 regression)

---

## Sign-off (optional)

| Field | Value |
|-------|-------|
| Tester | |
| Date (Europe/Tallinn) | |
| Build / commit | |
| Environment | |
| Notes | |
