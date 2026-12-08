# Requirements Traceability Matrix — Career Tracker QA Case Study

**Sources:** `docs/REQUIREMENTS.md`, `docs/USER_STORIES.md`, `docs/qa/REQUIREMENTS_TRACEABILITY_MATRIX.md`, `TEST_CASES.md`  
**Application:** Career Tracker v1.0.0 (`5c82691`)  
**Status key:** **Covered** = at least one catalog case mapped to Passed (auto*) in this package; **Partial** = some related automation exists but key catalog cases remain Not Run; **Untested (catalog)** = requirement still Not Run in catalog mapping.

---

## 1. Functional requirements

| Requirement | Description (short) | Primary test cases | Automation evidence | Coverage |
|-------------|---------------------|--------------------|---------------------|----------|
| FR-01 | CRUD applications/companies/contacts/events | TC-FUN-001, 013, 015, 017; TC-NEG-* | applications, companies-contacts, calendar e2e + units | Covered |
| FR-02 | Free-text search | TC-FUN-003, TC-FUN-012 | applications.spec, kanban.spec | Covered |
| FR-03 / FR-04 | Filter and sort | TC-FUN-004, TC-BVA-006 | Partial unit/e2e; **TC-FUN-004 Not Run** as dedicated case | Partial |
| FR-05 | LocalStorage persistence | TC-INT-008, TC-REG-* | Module e2e reload patterns | Covered |
| FR-06 | JSON export/import + validation | TC-FUN-027–029, TC-NEG-003–005 | settings e2e + import-export unit; replace path **TC-FUN-029 Not Run** | Partial |
| FR-07 | CSV export (/contacts optional) | TC-FUN-030–031, TC-SEC-003 | settings e2e + unit; full import wizard mapping **TC-FUN-031 Not Run** | Partial |
| FR-08 | Accessible form validation | TC-NEG-001, TC-A11Y-002 | applications validation e2e; **TC-A11Y-002 Not Run** (AT) | Partial |
| FR-09 | Empty states + CTA | TC-REG-004, TC-UX-001 | kanban empty covered; full empty dashboard **Not Run** | Partial |
| FR-10 | Storage/import error handling | TC-SEC-008, TC-NEG-005 | Invalid JSON unit covered; quota UI **Not Run** | Partial |
| FR-11 | Demo dataset load/clear | TC-FUN-032–033, TC-FUN-016 | settings-import-export.spec | Covered |
| FR-12 | Light/dark/system theme | TC-FUN-026 | settings-import-export.spec | Covered |
| FR-13 | Responsive ~320px+ | TC-BVA-005, TC-COMPAT-006 | responsive.spec.js | Covered |
| FR-14 | Keyboard-accessible nav/dialogs | TC-A11Y-001, TC-A11Y-003 | a11y-security + kanban move; full AT **Not Run** | Partial |
| FR-D1 / FR-D2 | Dashboard counts & upcoming | TC-FUN-006 | calendar follow-up/dashboard sync partial; **TC-FUN-006 Not Run** | Partial |
| FR-D3 | Quick create from dashboard | TC-FUN-007 | **Not Run** | Untested (catalog) |
| FR-A1 | Application fields CRUD | TC-FUN-001–002 | applications.spec | Covered |
| FR-A2 | Delete with confirmation | TC-FUN-005 | applications.spec | Covered |
| FR-A3 | Link company/contacts | TC-INT-004, TC-FUN-015 | companies-contacts.spec | Covered |
| FR-A4 | Attach events | TC-FUN-017, TC-INT-003 | calendar.spec | Covered |
| FR-A5 | Status change | TC-FUN-002, TC-FUN-009–010 | applications + kanban | Covered |
| FR-K1 | Seven status columns | TC-FUN-008 | kanban.spec | Covered |
| FR-K2 | Move updates status/updatedAt | TC-FUN-009, TC-INT-001 | kanban.spec | Covered |
| FR-K3 | Drag + keyboard move | TC-FUN-009, TC-FUN-010, TC-A11Y-003 | kanban.spec | Covered |
| FR-K4 | Card summary fields | TC-FUN-011 | **Not Run** (visual summary fields) | Untested (catalog) |
| FR-C1–C3 | Company CRUD / relations / delete rules | TC-FUN-013–014, TC-NEG-007 | companies-contacts.spec + unit | Covered |
| FR-T1–T3 | Contacts CRUD / links / no real PII | TC-FUN-015–016, TC-SEC-007 | companies-contacts + demo tests | Covered |
| FR-V1–V3 | Calendar CRUD / month / links | TC-FUN-017–018 | calendar.spec | Covered |
| FR-V4 | Overdue distinct | TC-FUN-019, TC-A11Y-004 | **Not Run** (visual/a11y overdue) | Untested (catalog) |
| FR-N1–N8 | Analytics charts/metrics/filters/tables | TC-FUN-020–025, TC-A11Y-005 | analytics e2e + unit | Covered (print/PII partial by e2e) |
| FR-S1–S5 | Settings theme/demo/JSON/CSV/reset | TC-FUN-026–034 | settings-import-export.spec | Covered (S6 usage estimate **TC-FUN-035 Not Run**) |
| FR-S6 | Storage usage estimate + privacy notes | TC-FUN-035 | **Not Run** | Untested (catalog) |

---

## 2. Non-functional requirements

| Requirement | Description | Test cases | Coverage |
|-------------|-------------|------------|----------|
| NFR-01 | Privacy / fictional fixtures | TC-FUN-016, TC-SEC-007 | Covered |
| NFR-02 | Security sanitize/validate | TC-SEC-001–005 | Covered (beacon/quota SEC-006/008 Not Run) |
| NFR-03 | Performance targets | TC-PERF-001–005 | Partial — CPU unit for 100/500/1000; Lighthouse/UI lag **Not Run** this package |
| NFR-04 | Browser compatibility | TC-COMPAT-001–004 | Chromium/Firefox/WebKit Covered; **Edge Not Run**; physical Safari **Not Run** |
| NFR-05 | Accessibility WCAG 2.2 AA **target** | TC-A11Y-001–006 | Partial smoke only — **no compliance claim** |
| NFR-06 | Maintainability | Indirect via lint/CI | Covered operationally (lint pass) |
| NFR-07 | GitHub Pages deployability | Release verification + Pages workflow | Covered (deploy `48038387953` success) |
| NFR-08 | Testability | This package + CI | Covered |
| NFR-09 | English UI | Manual observation / product docs | Not separately cased |
| NFR-10 | Documentation | Repo `docs/*` | Present in application repo |

---

## 3. User stories (primary links)

| Story | Test cases | Coverage |
|-------|------------|----------|
| US-01 Create application | TC-FUN-001, TC-NEG-001 | Covered |
| US-02 Edit / status | TC-FUN-002, TC-REG-002 | Partial (**TC-REG-002 Not Run**) |
| US-03 Search/filter/sort | TC-FUN-003–004 | Partial |
| US-04 Delete application | TC-FUN-005 | Covered |
| US-05 Kanban | TC-FUN-008–012, TC-INT-001 | Covered (summary fields Not Run) |
| US-07 / US-08 Companies / Contacts | TC-FUN-013–016 | Covered |
| US-09 / US-10 Calendar / follow-ups | TC-FUN-017–019, TC-INT-003 | Partial (overdue visual Not Run) |
| US-11 Analytics | TC-FUN-020–025 | Covered |
| US-12 Theme | TC-FUN-026 | Covered |
| US-13 JSON backup | TC-FUN-027–029 | Partial |
| US-14 CSV | TC-FUN-030–031 | Partial |
| US-15 Demo mode | TC-FUN-032–033 | Covered |
| US-16 Reset data | TC-FUN-034, TC-UX-002 | Covered (UX exploratory Not Run) |

---

## 4. Tested vs untested summary

| Bucket | Approx. count / note |
|--------|----------------------|
| Catalog cases Passed (auto*) in this package | **58 / 96** |
| Catalog cases **Not Run** | **38 / 96** |
| Highest-risk untested areas | Physical devices, AT/WCAG lab, Edge manual, Sheets round-trip, dashboard quick-action, overdue visual, JSON replace path, storage quota UI, UI lag at 1000 rows |

Automation can pass while catalog rows remain Not Run when no dedicated case mapping was recorded — that distinction is intentional.
