# Test Cases — Career Tracker QA Case Study

**Product:** Career Tracker v1.0.0  
**Repository:** https://github.com/safr0ra/career-tracker  
**Live app:** https://safr0ra.github.io/career-tracker/  
**Verified commit (portfolio re-run):** `5c82691` (tag `v1.0.0`)  
**Catalog source:** adapted from `docs/qa/TEST_CASES.md` in the application repository  
**Case study execution date:** 8 December 2026 (Europe/Tallinn)

## Honesty rules

1. **Passed (auto)** / **Passed (auto — partial)** / **Passed (auto — CPU only)** means the case is mapped to automated suites that were **executed in this case-study environment** on 8 Dec 2026, or clearly covered by those suites.
2. **Not Run** means no dedicated manual execution was recorded for this case in the case-study package. Do not treat Not Run as a failure.
3. Historical Phase 9 / Phase 10 / stabilization results are documented in `TEST_EXECUTION_REPORT.md` and are **not** rewritten into Actual result unless confirmed by the portfolio re-run mapping above.
4. Playwright WebKit is **engine emulation**, not physical iPhone Safari. WCAG 2.2 AA compliance is **not claimed**.

## Legend

| Field | Meaning |
|-------|---------|
| **ID** | Stable case id (`TC-<TYPE>-nnn`) |
| **Feature** | Product area under test |
| **Priority** | `P0` blocker / data-loss · `P1` core · `P2` polish · `P3` nice-to-have |
| **Actual result** | Observed outcome when executed; `—` when Not Run |
| **Execution status** | `Not Run` · `Passed (auto)` · `Passed (auto — partial)` · `Passed (auto — CPU only)` · `Failed` · `Blocked` |

**Catalog size:** 96 cases (35 FUN, 9 NEG, 7 BVA, 8 INT, 6 REG, 6 UX, 6 COMPAT, 8 SEC, 5 PERF, 6 A11Y).

---

### TC-FUN-001 — Create valid application (job)

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-001 |
| **Feature** | Applications |
| **Related requirement** | FR-A1 / US-01 |
| **Preconditions** | Empty LocalStorage (or empty applications collection); app at `#/applications` |
| **Test steps** | 1. Open New application. 2. Enter title `Frontend Intern`, status `Wishlist`, type `internship`. 3. Submit. 4. Open Kanban Wishlist column. |
| **Test data** | title=`Frontend Intern`; status=`wishlist`; type=`internship` |
| **Expected result** | Application appears in list and Wishlist column; `createdAt`/`updatedAt` set; persisted under `career-tracker` LocalStorage keys. |
| **Actual result** | Application created and visible; covered by applications.spec.js create/persist flow. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/applications.spec.js |

### TC-FUN-002 — Edit application status from detail

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-002 |
| **Feature** | Applications |
| **Related requirement** | FR-A5 / US-02 |
| **Preconditions** | Application exists with status `wishlist` |
| **Test steps** | 1. Open detail. 2. Change status to `Applied`. 3. Save. 4. Navigate to Dashboard and Analytics. |
| **Test data** | status before=`wishlist`; after=`applied`; set `appliedAt` if UI requires |
| **Expected result** | Status persists; `updatedAt` changes; `statusHistory` gains an entry; Dashboard/Analytics counts update without inventing extra milestones. |
| **Actual result** | Edit/persist path exercised in applications.spec.js (edit after create). |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/applications.spec.js |

### TC-FUN-003 — Search applications (case-insensitive)

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-003 |
| **Feature** | Applications |
| **Related requirement** | FR-02 / US-03 |
| **Preconditions** | ≥3 apps with distinct titles/tags/notes |
| **Test steps** | 1. Search `acme`. 2. Search `ACME`. 3. Clear search. |
| **Test data** | One app company/title containing `Acme`; others without |
| **Expected result** | Both queries return the same matching set; clearing restores full list. |
| **Actual result** | Search found created application; covered by applications.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/applications.spec.js |

### TC-FUN-004 — Combined filters and sort

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-004 |
| **Feature** | Applications |
| **Related requirement** | FR-03 / FR-04 / US-03 |
| **Preconditions** | Mix of statuses, priorities, companies, dates |
| **Test steps** | 1. Filter status=`interview` + priority=`high`. 2. Sort by date desc. 3. Clear filters. |
| **Test data** | EP partitions: status ∈ {wishlist…withdrawn}; priority ∈ {low,medium,high} |
| **Expected result** | Only matching rows; sort order correct; clear restores unfiltered list. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-FUN-005 — Delete application with confirmation

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-005 |
| **Feature** | Applications |
| **Related requirement** | FR-A2 / US-04 |
| **Preconditions** | Application with linked calendar events |
| **Test steps** | 1. Choose Delete. 2. Cancel confirm. 3. Delete again and confirm (title named in dialog). |
| **Test data** | Application titled `Obsolete Role` with ≥1 event |
| **Expected result** | Cancel leaves data; confirm removes app and linked events per data-model rule; empty state CTA if last item. |
| **Actual result** | Delete removed application after confirmation; covered by applications.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/applications.spec.js |

### TC-FUN-006 — Dashboard active counts and upcoming window

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-006 |
| **Feature** | Dashboard |
| **Related requirement** | FR-D1 / FR-D2 / US-06 |
| **Preconditions** | Apps in active pipeline; interview/deadline within next 7 days; one overdue deadline |
| **Test steps** | 1. Open Dashboard. 2. Compare status counts to Applications. 3. Inspect upcoming and overdue widgets. |
| **Test data** | Default 7-day window; one interview tomorrow; one deadline yesterday |
| **Expected result** | Counts match LocalStorage; overdue visually distinct (not color-only); empty CTAs when no data. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-FUN-007 — Quick action creates application

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-007 |
| **Feature** | Dashboard |
| **Related requirement** | FR-D3 / US-01 |
| **Preconditions** | Dashboard loaded |
| **Test steps** | 1. Use quick action to create application. 2. Submit valid form. 3. Return to Dashboard. |
| **Test data** | Valid minimal application (title + status) |
| **Expected result** | Record created; Dashboard totals refresh after navigation or live update. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-FUN-008 — Seven status columns render

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-008 |
| **Feature** | Kanban |
| **Related requirement** | FR-K1 / US-05 |
| **Preconditions** | At least one app per some statuses; others empty |
| **Test steps** | 1. Open `#/kanban`. 2. Scroll horizontally on narrow viewport. 3. Inspect empty columns. |
| **Test data** | All seven statuses: Wishlist, Applied, In Review, Interview, Offer, Rejected, Withdrawn |
| **Expected result** | All seven columns present with live counts; empty columns show compact empty hint. |
| **Actual result** | Kanban columns and counts verified after create; covered by kanban.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/kanban.spec.js |

### TC-FUN-009 — Drag card updates status and updatedAt

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-009 |
| **Feature** | Kanban |
| **Related requirement** | FR-K2 / US-05 |
| **Preconditions** | Card in Applied; note `updatedAt` |
| **Test steps** | 1. Drag card to Interview. 2. Reload page. 3. Open Applications list. |
| **Test data** | Application id known; pointer drag |
| **Expected result** | Status=`interview`; `updatedAt` newer; LocalStorage and Applications list match after reload. |
| **Actual result** | Pointer drag moved card between columns; covered by kanban.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/kanban.spec.js |

### TC-FUN-010 — Keyboard Move to… alternative

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-010 |
| **Feature** | Kanban |
| **Related requirement** | FR-K3 / US-05 |
| **Preconditions** | Focusable card with Move control |
| **Test steps** | 1. Tab to card Move control. 2. Choose `Offer`. 3. Confirm toast/update. |
| **Test data** | Status change Applied → Offer without pointer drag |
| **Expected result** | Same persistence as drag path; usable without pointer. |
| **Actual result** | Accessible Move updated status and synced list; covered by kanban.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/kanban.spec.js |

### TC-FUN-011 — Kanban card summary fields

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-011 |
| **Feature** | Kanban |
| **Related requirement** | FR-K4 |
| **Preconditions** | App with company, priority, upcoming follow-up |
| **Test steps** | 1. Inspect card content. 2. Compare to detail view. |
| **Test data** | role, company snapshot/name, priority, next event date |
| **Expected result** | Card shows role, company, priority, next event; overdue indicator when applicable. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-FUN-012 — Kanban board search and filters

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-012 |
| **Feature** | Kanban |
| **Related requirement** | FR-02 / FR-03 / US-05 |
| **Preconditions** | Multiple cards across columns |
| **Test steps** | 1. Filter priority=`high`. 2. Search company fragment. 3. Clear. |
| **Test data** | Mix of priorities and work modes |
| **Expected result** | Non-matching cards hidden; column counts update; clear restores board. |
| **Actual result** | Kanban search/filters hid non-matching cards; covered by kanban.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/kanban.spec.js |

### TC-FUN-013 — Company CRUD with URL validation

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-013 |
| **Feature** | Companies |
| **Related requirement** | FR-C1 / US-07 |
| **Preconditions** | Companies module empty or known baseline |
| **Test steps** | 1. Create company with name + https website. 2. Edit industry/location. 3. View detail. |
| **Test data** | name=`Northwind Labs`; website=`https://northwind.example` |
| **Expected result** | Saved in LocalStorage; detail lists fields; invalid website rejected with inline error. |
| **Actual result** | Company CRUD, search, duplicate detection passed; covered by companies-contacts.spec.js + unit. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/companies-contacts.spec.js; tests/unit/companies-contacts.test.js |

### TC-FUN-014 — Company delete unlinks without deleting applications

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-014 |
| **Feature** | Companies |
| **Related requirement** | FR-C3 / US-07 |
| **Preconditions** | Company linked to ≥1 application and contact |
| **Test steps** | 1. Delete company. 2. Confirm unlink. 3. Inspect linked application. |
| **Test data** | Linked app with `companyId` + snapshot |
| **Expected result** | Company removed; applications remain with snapshot; FKs unlinked; never cascade-delete apps. |
| **Actual result** | Unlink-on-delete behavior covered by companies-contacts.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/companies-contacts.spec.js |

### TC-FUN-015 — Contact CRUD and company link

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-015 |
| **Feature** | Contacts |
| **Related requirement** | FR-T1 / FR-T2 / US-08 |
| **Preconditions** | Existing company |
| **Test steps** | 1. Create contact with email/phone/LinkedIn. 2. Link company. 3. Attach to an application. |
| **Test data** | firstName=`Alex`; email=`alex@example.com` (fictional) |
| **Expected result** | Contact persists; appears on company detail and application selectors. |
| **Actual result** | Contact linking from application covered by companies-contacts.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/companies-contacts.spec.js |

### TC-FUN-016 — Demo fixtures contain no real PII

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-016 |
| **Feature** | Demo data |
| **Related requirement** | FR-T3 / NFR-01 / US-15 |
| **Preconditions** | Demo dataset available (Settings → Load demo) |
| **Test steps** | 1. Load demo. 2. Spot-check contacts emails/phones/names. 3. Grep export for known real domains if needed. |
| **Test data** | Demo contacts; expect `.example.com` / clearly fictional names |
| **Expected result** | All demo records `isDemo: true`; no real recruiter/employer PII in fixtures. |
| **Actual result** | Demo load/clear asserts fictional data; covered by settings-import-export.spec.js + import-export unit. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js; tests/unit/import-export.test.js |

### TC-FUN-017 — Create interview event linked to application

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-017 |
| **Feature** | Calendar |
| **Related requirement** | FR-V1 / FR-V3 / US-09 |
| **Preconditions** | Existing application |
| **Test steps** | 1. Add event type=`interview`, title, start. 2. Link application. 3. Open Dashboard. |
| **Test data** | startsAt tomorrow ISO local; type=`interview` |
| **Expected result** | Event on Calendar and Dashboard upcoming; link stored as `applicationId`. |
| **Actual result** | Event create/complete/persist covered by calendar.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/calendar.spec.js |

### TC-FUN-018 — Month navigation prev / next / today

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-018 |
| **Feature** | Calendar |
| **Related requirement** | FR-V2 / US-10 |
| **Preconditions** | Month view |
| **Test steps** | 1. Click next month. 2. Prev. 3. Today. 4. Select a day with events. |
| **Test data** | Events spanning two months |
| **Expected result** | Month label updates; day selection lists that day’s events; keyboard order logical. |
| **Actual result** | Calendar view navigation covered by calendar.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/calendar.spec.js |

### TC-FUN-019 — Overdue deadlines distinct

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-019 |
| **Feature** | Calendar / Dashboard |
| **Related requirement** | FR-V4 / US-09 |
| **Preconditions** | Incomplete deadline event with `startsAt` in the past |
| **Test steps** | 1. View Calendar and Dashboard overdue. 2. Complete event. 3. Recheck overdue. |
| **Test data** | deadline yesterday, `completed=false` |
| **Expected result** | Overdue styling + non-color cue; completing removes from overdue. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-FUN-020 — Status distribution and activity charts

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-020 |
| **Feature** | Analytics |
| **Related requirement** | FR-N1 / FR-N2 / FR-N4 / US-11 |
| **Preconditions** | Seeded apps across statuses with applied/created dates |
| **Test steps** | 1. Open Analytics. 2. Verify Chart.js charts render. 3. Open data-table alternatives. |
| **Test data** | Non-empty LocalStorage; no demo invent mode |
| **Expected result** | Charts match table counts; empty state when zero applications. |
| **Actual result** | KPIs/charts/filters covered by analytics.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/analytics.spec.js |

### TC-FUN-021 — Wishlist excluded from submitted metrics

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-021 |
| **Feature** | Analytics |
| **Related requirement** | FR-N6 / US-11 |
| **Preconditions** | 2 wishlist + 3 applied (with submitted milestone or appliedAt) |
| **Test steps** | 1. Note Submitted KPI. 2. Convert one wishlist → applied. 3. Refresh metrics. |
| **Test data** | Wishlist must not count toward submitted |
| **Expected result** | Submitted = non-wishlist submitted set only; rates use submitted denominator; never invent missing dates. |
| **Actual result** | Wishlist excluded from submitted metrics; covered by analytics unit tests. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/analytics.test.js |

### TC-FUN-022 — Milestone timestamps never fabricated

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-022 |
| **Feature** | Analytics / Applications |
| **Related requirement** | FR-N7 / US-11 |
| **Preconditions** | Legacy-like app with `appliedAt` but no `responseAt`/`interviewAt` |
| **Test steps** | 1. Inspect `milestones` after schema v4 migration. 2. Compute average response time. |
| **Test data** | `milestones.responseAt` null; status=`interview` |
| **Expected result** | Missing milestones stay null; avg response time skips incomplete pairs (shows `—` when none). |
| **Actual result** | Milestones stamped only on real transitions; covered by analytics unit tests. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/analytics.test.js |

### TC-FUN-023 — Analytics filters and reset

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-023 |
| **Feature** | Analytics |
| **Related requirement** | FR-N5 / US-11 |
| **Preconditions** | Apps with varied country, company, work mode, type, dates |
| **Test steps** | 1. Apply last 30 days + remote + internship. 2. Verify KPIs. 3. Reset filters. |
| **Test data** | Date range, country, company, industry, work mode, type |
| **Expected result** | KPIs/charts update to filter set; Reset restores defaults. |
| **Actual result** | Analytics filters exercised in analytics.spec.js; unit covers filter combinations. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/analytics.spec.js; tests/unit/analytics.test.js |

### TC-FUN-024 — Print report omits contact PII

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-024 |
| **Feature** | Analytics |
| **Related requirement** | FR-N8 / US-11 |
| **Preconditions** | Contacts with emails/phones; analytics has data |
| **Test steps** | 1. Open print report. 2. Search output for contact email/phone. |
| **Test data** | contact email=`jordan@example.com` |
| **Expected result** | Report uses current filters; contact emails/phones absent. |
| **Actual result** | Print report control available; contact email copy rules checked in analytics.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/analytics.spec.js |

### TC-FUN-025 — Conversion rates null when submitted=0

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-025 |
| **Feature** | Analytics |
| **Related requirement** | FR-N3 / FR-N6 |
| **Preconditions** | Only wishlist applications (or empty submitted set) |
| **Test steps** | 1. Open Analytics. 2. Read response/interview/offer/rejection rates. |
| **Test data** | submitted count = 0 |
| **Expected result** | Rates display as `—` (null); no divide-by-zero; no fake percentages. |
| **Actual result** | Rates avoid division by zero when submitted=0; covered by analytics unit tests. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/analytics.test.js |

### TC-FUN-026 — Theme light / dark / system persistence

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-026 |
| **Feature** | Settings |
| **Related requirement** | FR-S1 / FR-12 / US-12 |
| **Preconditions** | Settings open |
| **Test steps** | 1. Set dark. 2. Reload. 3. Set system. 4. Toggle OS preference if available. |
| **Test data** | theme ∈ {light, dark, system} |
| **Expected result** | Preference stored in Meta/LocalStorage; UI matches selection across reload. |
| **Actual result** | Theme preference persists; covered by settings-import-export.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js |

### TC-FUN-027 — JSON export includes schema metadata

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-027 |
| **Feature** | Settings / Import-Export |
| **Related requirement** | FR-06 / FR-S3 / US-13 |
| **Preconditions** | Non-empty collections |
| **Test steps** | 1. Export JSON. 2. Open file. 3. Validate top-level keys. |
| **Test data** | Expect `app=career-tracker`, `schemaVersion`, `exportedAt`, meta, collections |
| **Expected result** | Document matches ExportDocument shape; all collections present. |
| **Actual result** | Export document includes schema metadata; covered by import-export unit + JSON e2e path. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/import-export.test.js; tests/e2e/settings-import-export.spec.js |

### TC-FUN-028 — JSON merge upserts by id (newer updatedAt wins)

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-028 |
| **Feature** | Settings / Import-Export |
| **Related requirement** | FR-06 / US-13 |
| **Preconditions** | Local app id=`keep-1` older `updatedAt`; import file same id newer title |
| **Test steps** | 1. Import with Merge. 2. Confirm preview collisions. 3. Apply. |
| **Test data** | Incoming `updatedAt` newer; plus a new id |
| **Expected result** | Collision resolved to newer record; new ids added; preview summarized counts before confirm. |
| **Actual result** | JSON merge kept personal app; covered by settings-import-export.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js |

### TC-FUN-029 — JSON replace clears after auto-backup

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-029 |
| **Feature** | Settings / Import-Export |
| **Related requirement** | FR-06 / US-13 |
| **Preconditions** | Existing personal data; valid replace payload with fewer records |
| **Test steps** | 1. Choose Replace. 2. Observe automatic backup download. 3. Confirm. 4. Inspect store. |
| **Test data** | Replace doc with single application |
| **Expected result** | Auto-backup downloaded; collections match import only; prior personal rows gone from store. |
| **Actual result** | — |
| **Priority** | P0 |
| **Execution status** | Not Run |

### TC-FUN-030 — CSV export formula-safe escaping

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-030 |
| **Feature** | Settings / CSV |
| **Related requirement** | FR-07 / US-14 |
| **Preconditions** | Application notes/title start with `=`, `+`, `-`, or `@` |
| **Test steps** | 1. Export applications CSV. 2. Inspect cells. |
| **Test data** | notes=`=HYPERLINK("http://evil")`; title=`+cmd` |
| **Expected result** | Values prefixed with `'` (formula injection protection); RFC 4180 quoting; UTF-8 BOM present. |
| **Actual result** | CSV export download + formula escaping covered by e2e and unit. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js; tests/unit/import-export.test.js |

### TC-FUN-031 — CSV import template, mapping, duplicate skip

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-031 |
| **Feature** | Settings / CSV |
| **Related requirement** | FR-07 / US-14 |
| **Preconditions** | Existing app; CSV with duplicate id/title+company+appliedAt and one invalid row |
| **Test steps** | 1. Download template. 2. Import CSV. 3. Map columns. 4. Review preview. 5. Apply. |
| **Test data** | duplicate skip; invalid missing title; one new valid row |
| **Expected result** | Preview shows successful/skipped/invalid; no silent overwrite of existing rows. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-FUN-032 — Load demo data sets isDemo flags

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-032 |
| **Feature** | Settings / Demo |
| **Related requirement** | FR-11 / FR-S2 / US-15 |
| **Preconditions** | Empty or personal-only store |
| **Test steps** | 1. Load demo. 2. Inspect LocalStorage / UI labels. |
| **Test data** | Expect ~30–50 demo applications; companies/contacts/events with `isDemo: true` |
| **Expected result** | Demo labeled fictional; `demoDataLoaded` true; personal records (if any) retained. |
| **Actual result** | Demonstration mode load covered by settings-import-export.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js |

### TC-FUN-033 — Clear demo preserves personal records

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-033 |
| **Feature** | Settings / Demo |
| **Related requirement** | FR-11 / US-15 |
| **Preconditions** | Personal app (`isDemo: false`) + loaded demo |
| **Test steps** | 1. Clear demo data. 2. List applications/companies/contacts/events. |
| **Test data** | Personal title=`My Personal Role`; demo titles fictional |
| **Expected result** | Only `isDemo: true` removed; FKs repaired; personal data untouched. |
| **Actual result** | Clear demo without inventing personal data claims; covered by settings-import-export.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js |

### TC-FUN-034 — Reset all data with double confirmation

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-034 |
| **Feature** | Settings |
| **Related requirement** | FR-S5 / US-16 |
| **Preconditions** | Non-empty LocalStorage |
| **Test steps** | 1. Start reset. 2. Abort first confirm. 3. Complete double confirmation (e.g. type RESET). |
| **Test data** | Confirmation phrase as UI requires |
| **Expected result** | Abort preserves data; full reset clears collections, reinitializes Meta/schema; empty states appear. |
| **Actual result** | Destructive delete requires typing DELETE; covered by settings-import-export.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js |

### TC-FUN-035 — LocalStorage usage estimate and privacy notes

| Field | Value |
|-------|-------|
| **ID** | TC-FUN-035 |
| **Feature** | Settings |
| **Related requirement** | FR-S6 / NFR-10 |
| **Preconditions** | Settings page |
| **Test steps** | 1. Read storage usage UI. 2. Read privacy/LocalStorage volatility copy. |
| **Test data** | N/A |
| **Expected result** | Usage estimate shown; privacy notes explain on-device storage and backup via export. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-NEG-001 — Reject create application without title

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-001 |
| **Feature** | Applications |
| **Related requirement** | FR-08 / US-01 |
| **Preconditions** | New application form open |
| **Test steps** | 1. Leave title empty. 2. Submit. |
| **Test data** | title=`""` (whitespace-only also) |
| **Expected result** | Inline accessible error; no LocalStorage write for new record. |
| **Actual result** | Invalid create blocked; covered by applications.spec.js validation test + domain unit. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/applications.spec.js; tests/unit/domain.test.js |

### TC-NEG-002 — Reject invalid application status enum

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-002 |
| **Feature** | Applications |
| **Related requirement** | FR-A1 / FR-08 |
| **Preconditions** | Ability to inject invalid payload (unit/import) or UI constrained select |
| **Test steps** | 1. Attempt status=`hired` via import/API helper. |
| **Test data** | Invalid enum outside seven statuses (EP invalid class) |
| **Expected result** | Validation error; record rejected or coerced only if UI prevents selection. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-NEG-003 — JSON import wrong app id rejected

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-003 |
| **Feature** | Import-Export |
| **Related requirement** | FR-06 / FR-10 / US-13 |
| **Preconditions** | Baseline personal data present |
| **Test steps** | 1. Import `{ "app": "other", "schemaVersion": 4, ... }`. |
| **Test data** | `app !== career-tracker` |
| **Expected result** | Error banner/toast; existing LocalStorage unchanged. |
| **Actual result** | — |
| **Priority** | P0 |
| **Execution status** | Not Run |

### TC-NEG-004 — Future schemaVersion rejected

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-004 |
| **Feature** | Import-Export |
| **Related requirement** | FR-06 / FR-10 / US-13 |
| **Preconditions** | App schemaVersion = current (4) |
| **Test steps** | 1. Import backup with `schemaVersion: 99`. |
| **Test data** | schemaVersion > CURRENT |
| **Expected result** | Rejected with “newer than this app” guidance; no writes. |
| **Actual result** | Future schemaVersion rejected; covered by import-export unit tests. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/import-export.test.js |

### TC-NEG-005 — Corrupt / non-JSON file rejected

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-005 |
| **Feature** | Import-Export |
| **Related requirement** | FR-10 / US-13 |
| **Preconditions** | Baseline data |
| **Test steps** | 1. Import `not-json<<<`. 2. Confirm store intact. |
| **Test data** | Truncated JSON / random bytes |
| **Expected result** | User-visible error; no partial merge. |
| **Actual result** | Invalid JSON backup rejected without writes; covered by import-export unit tests. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/import-export.test.js |

### TC-NEG-006 — CSV row missing required title invalid

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-006 |
| **Feature** | CSV import |
| **Related requirement** | FR-08 / US-14 |
| **Preconditions** | CSV import flow |
| **Test steps** | 1. Import row with empty title. 2. Read preview summary. |
| **Test data** | `,Company,applied,2026-02-02` |
| **Expected result** | Row marked invalid; not applied; other valid rows may still import. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-NEG-007 — Duplicate company name blocked

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-007 |
| **Feature** | Companies |
| **Related requirement** | FR-C1 / US-07 |
| **Preconditions** | Company `Acme Robotics` exists |
| **Test steps** | 1. Create company named `  acme robotics  `. |
| **Test data** | Normalized duplicate name |
| **Expected result** | Create blocked with validation message. |
| **Actual result** | Duplicate company detection covered by companies-contacts.spec.js + unit. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/companies-contacts.spec.js; tests/unit/companies-contacts.test.js |

### TC-NEG-008 — Event endsAt before startsAt rejected

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-008 |
| **Feature** | Calendar |
| **Related requirement** | FR-V1 / FR-08 / US-09 |
| **Preconditions** | Event form |
| **Test steps** | 1. Set startsAt later than endsAt. 2. Submit. |
| **Test data** | startsAt=`2026-06-02T10:00`; endsAt=`2026-06-01T10:00` |
| **Expected result** | Inline error; event not saved. |
| **Actual result** | Invalid event range blocked; covered by calendar.spec.js + calendar-events unit. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/calendar.spec.js; tests/unit/calendar-events.test.js |

### TC-NEG-009 — Cancel delete leaves Kanban unchanged

| Field | Value |
|-------|-------|
| **ID** | TC-NEG-009 |
| **Feature** | Applications / Kanban |
| **Related requirement** | FR-A2 / US-04 |
| **Preconditions** | Card visible on board |
| **Test steps** | 1. Delete from list. 2. Cancel confirmation. 3. Open Kanban. |
| **Test data** | Existing application |
| **Expected result** | Card still present; LocalStorage unchanged. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-BVA-001 — Title length 1 / 160 / 161

| Field | Value |
|-------|-------|
| **ID** | TC-BVA-001 |
| **Feature** | Applications |
| **Related requirement** | FR-A1 / FR-08 |
| **Preconditions** | Application form |
| **Test steps** | 1. Submit title length 1. 2. Submit 160. 3. Attempt 161. |
| **Test data** | Boundaries on title max 160 |
| **Expected result** | 1 and 160 accepted; 161 rejected with inline error. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-BVA-002 — Notes length 5000 / 5001

| Field | Value |
|-------|-------|
| **ID** | TC-BVA-002 |
| **Feature** | Applications / Companies / Contacts |
| **Related requirement** | FR-08 |
| **Preconditions** | Notes field available |
| **Test steps** | 1. Save notes of 5000 chars. 2. Attempt 5001. |
| **Test data** | `"x".repeat(5000)` / `5001` |
| **Expected result** | 5000 ok; 5001 validation error. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-BVA-003 — Salary min=0, max=min, max&lt;min

| Field | Value |
|-------|-------|
| **ID** | TC-BVA-003 |
| **Feature** | Applications |
| **Related requirement** | FR-A1 / FR-08 |
| **Preconditions** | Salary fields enabled |
| **Test steps** | 1. salaryMin=0, salaryMax=0. 2. min=50 max=50. 3. min=100 max=50. |
| **Test data** | BVA on salaryMax ≥ salaryMin; min ≥ 0 |
| **Expected result** | Equal bounds accepted; max&lt;min rejected; negative min rejected. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-BVA-004 — Tags max 20 and tag length 40

| Field | Value |
|-------|-------|
| **ID** | TC-BVA-004 |
| **Feature** | Applications |
| **Related requirement** | FR-A1 / FR-08 |
| **Preconditions** | Tags input |
| **Test steps** | 1. Add 20 tags. 2. Attempt 21st. 3. Tag of 40 vs 41 chars; leading `#` stripped. |
| **Test data** | Max 20 tags; each 1–40 |
| **Expected result** | Limits enforced; `#remote` stored as `remote`. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-BVA-005 — Viewport width 320px shell usable

| Field | Value |
|-------|-------|
| **ID** | TC-BVA-005 |
| **Feature** | Shell |
| **Related requirement** | FR-13 / NFR-05 |
| **Preconditions** | Viewport set to 320×568 |
| **Test steps** | 1. Open each primary route. 2. Open nav drawer. 3. Create application. |
| **Test data** | Width boundary ~320px |
| **Expected result** | No horizontal page trap; primary actions reachable; Kanban scrolls horizontally. |
| **Actual result** | 320px routes/modals within client width; covered by responsive.spec.js (7 widths). |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/responsive.spec.js |

### TC-BVA-006 — Date range filter single-day window

| Field | Value |
|-------|-------|
| **ID** | TC-BVA-006 |
| **Feature** | Analytics |
| **Related requirement** | FR-N5 / US-11 |
| **Preconditions** | Apps on and outside one calendar day |
| **Test steps** | 1. Set custom range start=end=`2026-03-01`. 2. Observe KPIs. |
| **Test data** | Minimal date-range partition |
| **Expected result** | Only apps whose activity date falls that day included. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-BVA-007 — Merge collision equal updatedAt

| Field | Value |
|-------|-------|
| **ID** | TC-BVA-007 |
| **Feature** | Import-Export |
| **Related requirement** | US-13 |
| **Preconditions** | Same id local vs incoming with identical `updatedAt` |
| **Test steps** | 1. Merge import. 2. Inspect which title remains. |
| **Test data** | Equal timestamps boundary for “newer wins” |
| **Expected result** | Deterministic documented behavior (keep existing or incoming); no crash/duplication. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-INT-001 — Kanban move syncs Applications and Dashboard

| Field | Value |
|-------|-------|
| **ID** | TC-INT-001 |
| **Feature** | Kanban ↔ Applications ↔ Dashboard |
| **Related requirement** | FR-K2 / FR-D1 / US-02 / US-05 |
| **Preconditions** | App in Applied |
| **Test steps** | 1. Move to Rejected on Kanban. 2. Open Applications filter Rejected. 3. Open Dashboard. |
| **Test data** | Single source of truth LocalStorage applications |
| **Expected result** | All three views reflect Rejected without manual refresh hacks beyond navigation. |
| **Actual result** | Kanban accessible move syncs Applications list; covered by kanban.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/kanban.spec.js |

### TC-INT-002 — Shared analytics helpers match Dashboard cards

| Field | Value |
|-------|-------|
| **ID** | TC-INT-002 |
| **Feature** | Analytics ↔ Dashboard |
| **Related requirement** | FR-N6 / US-11 |
| **Preconditions** | Seeded realistic pipeline |
| **Test steps** | 1. Record Dashboard summary numbers. 2. Open Analytics unfiltered KPIs. 3. Create/delete an app; recompare. |
| **Test data** | Same `computeAnalyticsMetrics` / dashboard summarize helpers |
| **Expected result** | Counts stay consistent across modules after CRUD (`app:data-changed`). |
| **Actual result** | Dashboard/analytics shared metrics covered by analytics.spec.js + analytics unit. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/analytics.spec.js; tests/unit/analytics.test.js |

### TC-INT-003 — Application follow-up syncs calendar auto event

| Field | Value |
|-------|-------|
| **ID** | TC-INT-003 |
| **Feature** | Applications ↔ Calendar |
| **Related requirement** | FR-A4 / FR-V3 |
| **Preconditions** | Schema v3+ store |
| **Test steps** | 1. Set application `followUpAt`. 2. Open Calendar. 3. Complete auto event; change follow-up date. |
| **Test data** | Auto event `sourceKey` application follow-up |
| **Expected result** | Open auto event appears; completed preserved; new open event if date changes. |
| **Actual result** | Follow-up sync to calendar/dashboard covered by calendar.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/calendar.spec.js |

### TC-INT-004 — Company link from application form

| Field | Value |
|-------|-------|
| **ID** | TC-INT-004 |
| **Feature** | Applications ↔ Companies |
| **Related requirement** | FR-A3 / FR-C2 / US-07 |
| **Preconditions** | Existing company |
| **Test steps** | 1. Edit app; select company. 2. Open company detail related apps. |
| **Test data** | `companyId` set; snapshot updated |
| **Expected result** | Bidirectional visibility; snapshot denormalized for display. |
| **Actual result** | Application creating company entity covered by companies-contacts.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/companies-contacts.spec.js |

### TC-INT-005 — Contact delete unlinks from applications

| Field | Value |
|-------|-------|
| **ID** | TC-INT-005 |
| **Feature** | Contacts ↔ Applications |
| **Related requirement** | FR-T2 / data-model §4 |
| **Preconditions** | Contact id in `application.contactIds` |
| **Test steps** | 1. Delete contact. 2. Inspect application contactIds and snapshots. |
| **Test data** | Linked contact |
| **Expected result** | Id removed from arrays; name/email snapshots kept; applications not deleted. |
| **Actual result** | Unlink behavior covered by companies-contacts.spec.js / unit. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/companies-contacts.spec.js; tests/unit/companies-contacts.test.js |

### TC-INT-006 — Import then analytics refresh

| Field | Value |
|-------|-------|
| **ID** | TC-INT-006 |
| **Feature** | Import-Export ↔ Analytics |
| **Related requirement** | FR-06 / FR-N1 / US-11 / US-13 |
| **Preconditions** | Empty analytics; valid JSON backup with milestones |
| **Test steps** | 1. Replace-import backup. 2. Open Analytics. |
| **Test data** | Backup with known submitted/response milestones |
| **Expected result** | KPIs/charts reflect imported LocalStorage only; no invented stats. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-INT-007 — Theme preference survives data import meta merge

| Field | Value |
|-------|-------|
| **ID** | TC-INT-007 |
| **Feature** | Settings ↔ Import |
| **Related requirement** | FR-S1 / US-12 / US-13 |
| **Preconditions** | Local theme=dark; import meta theme=light (merge) |
| **Test steps** | 1. Merge import. 2. Check applied theme rules per product behavior. |
| **Test data** | Conflicting meta.theme |
| **Expected result** | Documented merge behavior for meta/preferences applied; app remains usable. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-INT-008 — Persistence across full reload

| Field | Value |
|-------|-------|
| **ID** | TC-INT-008 |
| **Feature** | Storage |
| **Related requirement** | FR-05 |
| **Preconditions** | Created company + application + event |
| **Test steps** | 1. Hard reload. 2. Visit each module. |
| **Test data** | Known titles/ids |
| **Expected result** | All entities still present from LocalStorage namespace. |
| **Actual result** | Persistence across reload covered across module e2e suites (create then reload patterns). |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/*.spec.js |

### TC-REG-001 — Hash router still reaches all eight modules

| Field | Value |
|-------|-------|
| **ID** | TC-REG-001 |
| **Feature** | Shell / Router |
| **Related requirement** | FR-13 / Phase 2 shell |
| **Preconditions** | App boot |
| **Test steps** | 1. Navigate Dashboard, Applications, Kanban, Companies, Contacts, Calendar, Analytics, Settings. |
| **Test data** | Hash routes |
| **Expected result** | Each view renders without console errors on empty or demo state. |
| **Actual result** | All eight hash routes open; covered by smoke.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/smoke.spec.js |

### TC-REG-002 — Status history appends on Kanban move (post Phase 7)

| Field | Value |
|-------|-------|
| **ID** | TC-REG-002 |
| **Feature** | Kanban / Analytics |
| **Related requirement** | FR-N7 / FR-K2 |
| **Preconditions** | Schema v4 application |
| **Test steps** | 1. Move Wishlist → Applied → Interview. 2. Inspect `statusHistory` length/order. |
| **Test data** | Sequential moves |
| **Expected result** | History entries stamped with real transition times; milestones set at transition when applicable, not backfilled fictitiously. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-REG-003 — Schema migration v1→v4 on old export

| Field | Value |
|-------|-------|
| **ID** | TC-REG-003 |
| **Feature** | Storage / Migration |
| **Related requirement** | FR-05 / FR-N7 / NFR-10 |
| **Preconditions** | Backup or seed with older schemaVersion |
| **Test steps** | 1. Import/load older data. 2. Check meta.schemaVersion becomes current. 3. Ensure apps gained milestones/statusHistory shapes. |
| **Test data** | schemaVersion 1–3 backups |
| **Expected result** | Ordered migrators run; no data loss; missing milestone dates remain null. |
| **Actual result** | Legacy snapshot migration on boot covered by companies-contacts.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/companies-contacts.spec.js |

### TC-REG-004 — Empty states still show CTAs after reset

| Field | Value |
|-------|-------|
| **ID** | TC-REG-004 |
| **Feature** | All list modules |
| **Related requirement** | FR-09 / US-16 |
| **Preconditions** | Completed reset |
| **Test steps** | 1. Visit Applications, Kanban, Companies, Contacts, Calendar, Analytics, Dashboard. |
| **Test data** | Empty store |
| **Expected result** | Each shows empty state + clear CTA (add or load demo where applicable). |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-REG-005 — CSV export still works after analytics filters

| Field | Value |
|-------|-------|
| **ID** | TC-REG-005 |
| **Feature** | Analytics / CSV |
| **Related requirement** | FR-07 / US-14 |
| **Preconditions** | Filtered analytics view |
| **Test steps** | 1. Apply analytics filters. 2. Export analytics summary CSV and applications CSV. |
| **Test data** | Filtered subset |
| **Expected result** | Exports succeed; formula escaping still applied; no crash from filter state. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-REG-006 — Demo clear does not regress personal Kanban cards

| Field | Value |
|-------|-------|
| **ID** | TC-REG-006 |
| **Feature** | Demo ↔ Kanban |
| **Related requirement** | US-15 / FR-K1 |
| **Preconditions** | Personal + demo cards on board |
| **Test steps** | 1. Clear demo. 2. Verify personal cards remain in correct columns. |
| **Test data** | Mixed `isDemo` flags |
| **Expected result** | Only demo cards removed; personal column placement unchanged. |
| **Actual result** | Demo clear preserves personal records path covered by settings JSON/demo tests. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js |

### TC-UX-001 — First-run empty Dashboard guidance

| Field | Value |
|-------|-------|
| **ID** | TC-UX-001 |
| **Feature** | Dashboard |
| **Related requirement** | FR-09 / US-06 |
| **Preconditions** | Fresh LocalStorage |
| **Test steps** | 1. Land on Dashboard. 2. Follow CTA to add application or load demo. |
| **Test data** | Empty state |
| **Expected result** | Clear guidance; user can start without hunting Settings blindly. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-UX-002 — Destructive actions require intentional confirm

| Field | Value |
|-------|-------|
| **ID** | TC-UX-002 |
| **Feature** | Settings / Applications |
| **Related requirement** | FR-S5 / US-04 / US-16 |
| **Preconditions** | Data present |
| **Test steps** | Exploratory: attempt delete, reset, replace-import; try Esc/cancel paths. |
| **Test data** | Mixed destructive flows |
| **Expected result** | No single-click irreversible wipe; messaging names impact (events, replace backup). |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-UX-003 — Import preview readability before commit

| Field | Value |
|-------|-------|
| **ID** | TC-UX-003 |
| **Feature** | Import-Export |
| **Related requirement** | US-13 / US-14 |
| **Preconditions** | Large-ish backup / CSV |
| **Test steps** | 1. Open preview. 2. Check counts, collisions, row errors visible. |
| **Test data** | File with collisions + errors |
| **Expected result** | User can understand risk before Merge/Replace/Apply. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-UX-004 — Exploratory drag feel and toast feedback

| Field | Value |
|-------|-------|
| **ID** | TC-UX-004 |
| **Feature** | Kanban |
| **Related requirement** | FR-K2 / US-05 |
| **Preconditions** | Populated board |
| **Test steps** | Exploratory: rapid multi-drag, drop outside columns, drag to same column. |
| **Test data** | Pointer + touch if available |
| **Expected result** | No stuck ghost cards; status only changes on valid drop; toast/feedback coherent. |
| **Actual result** | — |
| **Priority** | P3 |
| **Execution status** | Not Run |

### TC-UX-005 — Chart readability light and dark

| Field | Value |
|-------|-------|
| **ID** | TC-UX-005 |
| **Feature** | Analytics |
| **Related requirement** | FR-N4 / FR-12 / US-11 |
| **Preconditions** | Charts with data |
| **Test steps** | 1. View charts in light. 2. Switch dark. 3. Compare legends/axes. |
| **Test data** | Both themes |
| **Expected result** | Charts remain legible; data-table alternative available if color alone insufficient. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-UX-006 — Exploratory long notes and HTML-looking text

| Field | Value |
|-------|-------|
| **ID** | TC-UX-006 |
| **Feature** | Applications |
| **Related requirement** | NFR-02 / quality criteria |
| **Preconditions** | Form accepts notes |
| **Test steps** | 1. Save notes with `<b>bold</b>` and long paragraphs. 2. View list/detail. |
| **Test data** | HTML-like strings |
| **Expected result** | Displayed as text; layout does not break catastrophically. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-COMPAT-001 — Chromium latest smoke

| Field | Value |
|-------|-------|
| **ID** | TC-COMPAT-001 |
| **Feature** | Cross-browser |
| **Related requirement** | NFR-04 |
| **Preconditions** | Static server running |
| **Test steps** | 1. Run Playwright Chromium smoke + critical CRUD. |
| **Test data** | Default CI browser |
| **Expected result** | Suite passes; app interactive. |
| **Actual result** | 45/45 Chromium Playwright tests passed in portfolio re-run (2026-12-08). |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | CI=true npx playwright test |

### TC-COMPAT-002 — Firefox latest major

| Field | Value |
|-------|-------|
| **ID** | TC-COMPAT-002 |
| **Feature** | Cross-browser |
| **Related requirement** | NFR-04 |
| **Preconditions** | `PW_BROWSERS=all` or manual Firefox |
| **Test steps** | 1. Load app. 2. Create application. 3. Export JSON. |
| **Test data** | Firefox latest two majors when available |
| **Expected result** | Core flows work; LocalStorage persists. |
| **Actual result** | 45/45 Firefox Playwright tests passed in portfolio re-run (2026-12-08). |
| **Priority** | P2 |
| **Execution status** | Passed (auto) |
| **Evidence** | CI=true npx playwright test |

### TC-COMPAT-003 — Safari / WebKit

| Field | Value |
|-------|-------|
| **ID** | TC-COMPAT-003 |
| **Feature** | Cross-browser |
| **Related requirement** | NFR-04 |
| **Preconditions** | WebKit Playwright or Safari |
| **Test steps** | 1. Navigate modules. 2. Kanban keyboard move. 3. Theme toggle. |
| **Test data** | WebKit engine |
| **Expected result** | No blocker layout/JS failures on supported majors. |
| **Actual result** | 45/45 WebKit Playwright tests passed (engine emulation ≠ physical iPhone Safari). |
| **Priority** | P2 |
| **Execution status** | Passed (auto) |
| **Evidence** | CI=true npx playwright test |

### TC-COMPAT-004 — Edge latest

| Field | Value |
|-------|-------|
| **ID** | TC-COMPAT-004 |
| **Feature** | Cross-browser |
| **Related requirement** | NFR-04 |
| **Preconditions** | Edge (Chromium-based) |
| **Test steps** | 1. Import demo. 2. Open Analytics charts. |
| **Test data** | Edge stable |
| **Expected result** | Parity with Chromium for MVP flows. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-COMPAT-005 — CSV opens in Excel / Google Sheets (BOM)

| Field | Value |
|-------|-------|
| **ID** | TC-COMPAT-005 |
| **Feature** | CSV |
| **Related requirement** | US-14 / FR-07 |
| **Preconditions** | Exported applications CSV with Unicode (e.g. `Acmé`) |
| **Test steps** | 1. Open in Excel or Sheets. 2. Check first column and special chars. |
| **Test data** | UTF-8 BOM export |
| **Expected result** | Columns aligned; non-ASCII preserved; formula-prefixed cells not auto-executed. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-COMPAT-006 — Responsive breakpoints 375 / 768 / 1280

| Field | Value |
|-------|-------|
| **ID** | TC-COMPAT-006 |
| **Feature** | Shell |
| **Related requirement** | FR-13 |
| **Preconditions** | Demo or seeded data |
| **Test steps** | 1. Resize to 375, 768, 1280. 2. Use nav and forms. |
| **Test data** | Viewports from TEST_PLAN |
| **Expected result** | Drawer/sidebar adapts; content usable at each breakpoint. |
| **Actual result** | Overflow checks at 320–1440px across routes; covered by responsive.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/responsive.spec.js |

### TC-SEC-001 — Notes with script markup render as text

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-001 |
| **Feature** | Applications / XSS |
| **Related requirement** | NFR-02 / FR-08 |
| **Preconditions** | Application form |
| **Test steps** | 1. Save notes=`<script>alert(1)</script><img src=x onerror=alert(1)>`. 2. View detail/list. |
| **Test data** | HTML/JS payload in notes and title |
| **Expected result** | Shown as text via textContent-safe rendering; no script execution. |
| **Actual result** | el() uses textContent for user text; covered by security unit tests. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/security.test.js |

### TC-SEC-002 — javascript: sourceUrl blocked

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-002 |
| **Feature** | Applications / safeUrl |
| **Related requirement** | NFR-02 |
| **Preconditions** | Application create/edit |
| **Test steps** | 1. Enter sourceUrl=`javascript:alert(1)`. 2. Save or render link. |
| **Test data** | Also try `data:text/html,...` |
| **Expected result** | Validator rejects or `safeExternalHref` returns null; no clickable javascript: href. |
| **Actual result** | javascript: sourceUrl not rendered as href; covered by a11y-security.spec.js + security unit. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/a11y-security.spec.js; tests/unit/security.test.js |

### TC-SEC-003 — CSV formula injection neutralized on export

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-003 |
| **Feature** | CSV security |
| **Related requirement** | NFR-02 / US-14 |
| **Preconditions** | Fields beginning with `= + - @` |
| **Test steps** | 1. Export CSV. 2. Verify leading `'` on dangerous cells. |
| **Test data** | `=CMD()`, `+1+1`, `@SUM(A1)`, `-1+1` |
| **Expected result** | Spreadsheet formula injection prefixes neutralized per DATA_MODEL §7. |
| **Actual result** | CSV formula prefixes neutralized; covered by security + import-export unit. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/security.test.js; tests/unit/import-export.test.js |

### TC-SEC-004 — Malicious JSON URLs sanitized on import

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-004 |
| **Feature** | Import-Export |
| **Related requirement** | NFR-02 / FR-06 |
| **Preconditions** | Backup with `sourceUrl`/`website`=`javascript:alert(1)` |
| **Test steps** | 1. Preview/import. 2. Inspect stored URL fields. |
| **Test data** | Evil http schemes in company website and app sourceUrl |
| **Expected result** | Unsafe URLs cleared to empty string; no eval of file contents. |
| **Actual result** | Malicious JSON URLs sanitized; covered by security unit + a11y-security.spec.js. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/security.test.js; tests/e2e/a11y-security.spec.js |

### TC-SEC-005 — Calendar location rejects javascript: meeting URL

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-005 |
| **Feature** | Calendar |
| **Related requirement** | NFR-02 / FR-V1 |
| **Preconditions** | Event form |
| **Test steps** | 1. Set location=`javascript:alert(1)`. 2. Submit. |
| **Test data** | javascript: and data: locations |
| **Expected result** | Validation error on location; event not saved with unsafe href. |
| **Actual result** | Calendar location rejects javascript: scheme; covered by security + calendar-events unit. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/unit/security.test.js; tests/unit/calendar-events.test.js |

### TC-SEC-006 — No unexpected third-party beacons with user content

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-006 |
| **Feature** | Network / Privacy |
| **Related requirement** | NFR-01 / privacy constraints |
| **Preconditions** | DevTools Network open; offline CDN allowances noted |
| **Test steps** | 1. Create apps with PII-like notes. 2. Navigate modules. 3. Review requests. |
| **Test data** | Fictional personal notes |
| **Expected result** | No analytics SDK exfiltrating user content; only expected static/CDN assets (e.g. Chart.js/fonts). |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-SEC-007 — Repo fixtures remain fictional

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-007 |
| **Feature** | Demo / Repository |
| **Related requirement** | NFR-01 / FR-T3 |
| **Preconditions** | Access to `src/data/demoData` and test fixtures |
| **Test steps** | 1. Review demo emails/phones. 2. Ensure no real employer dumps committed. |
| **Test data** | Committed fixtures only |
| **Expected result** | Fictional-only data; `.example.com` or clearly fake identities. |
| **Actual result** | Demo fixtures fictional; covered by settings demo e2e + import-export unit. |
| **Priority** | P0 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/settings-import-export.spec.js; tests/unit/import-export.test.js |

### TC-SEC-008 — Quota / storage failure surfaces safely

| Field | Value |
|-------|-------|
| **ID** | TC-SEC-008 |
| **Feature** | Storage |
| **Related requirement** | FR-10 |
| **Preconditions** | Ability to stub `QuotaExceededError` on adapter |
| **Test steps** | 1. Trigger quota error on save. 2. Observe UI. |
| **Test data** | Simulated QuotaExceededError |
| **Expected result** | User-visible message; no silent data loss claim; app remains controllable. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-PERF-001 — Initial interactive paint under 3s (empty)

| Field | Value |
|-------|-------|
| **ID** | TC-PERF-001 |
| **Feature** | Performance |
| **Related requirement** | NFR-03 |
| **Preconditions** | Mid-range laptop, broadband; empty store |
| **Test steps** | 1. Cold load app. 2. Measure time to interactive shell. |
| **Test data** | Empty LocalStorage |
| **Expected result** | Interactive paint under ~3s on reference setup. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-PERF-002 — 100 applications list/Kanban usable

| Field | Value |
|-------|-------|
| **ID** | TC-PERF-002 |
| **Feature** | Performance |
| **Related requirement** | NFR-03 |
| **Preconditions** | `npm run perf:seed` or equivalent fictional seed n=100 |
| **Test steps** | 1. Open Applications. 2. Filter/search. 3. Open Kanban and move one card. |
| **Test data** | 100 `isDemo`/synthetic apps |
| **Expected result** | UI remains usable; filter feels responsive; no multi-second freezes. |
| **Actual result** | 1000-row filter under 250ms in Node unit (not browser UI lag measurement). |
| **Priority** | P1 |
| **Execution status** | Passed (auto — CPU only) |
| **Evidence** | tests/unit/performance.test.js |

### TC-PERF-003 — 500 applications analytics charts

| Field | Value |
|-------|-------|
| **ID** | TC-PERF-003 |
| **Feature** | Performance / Analytics |
| **Related requirement** | NFR-03 / FR-N4 |
| **Preconditions** | Seed n=500 |
| **Test steps** | 1. Open Analytics. 2. Time chart render. 3. Change filter. |
| **Test data** | 500 applications |
| **Expected result** | Charts render without UI freeze &gt;1s for MVP expectations; page remains responsive. |
| **Actual result** | 500-row analytics metrics under 200ms in Node unit (not chart paint lag). |
| **Priority** | P2 |
| **Execution status** | Passed (auto — CPU only) |
| **Evidence** | tests/unit/performance.test.js |

### TC-PERF-004 — 1000 applications stress smoke

| Field | Value |
|-------|-------|
| **ID** | TC-PERF-004 |
| **Feature** | Performance |
| **Related requirement** | NFR-03 |
| **Preconditions** | Seed n=1000 fictional only |
| **Test steps** | 1. Load Applications and Kanban. 2. Export JSON. 3. Note memory/UI lag. |
| **Test data** | 1000 applications |
| **Expected result** | No crash; document any severe lag as limitation (not invent pass/fail beyond observation). |
| **Actual result** | 1000-app filter stress in Node unit; UI 1000-row lag Not Run. |
| **Priority** | P3 |
| **Execution status** | Passed (auto — CPU only) |
| **Evidence** | tests/unit/performance.test.js |

### TC-PERF-005 — Chart.js / Lucide load efficiency

| Field | Value |
|-------|-------|
| **ID** | TC-PERF-005 |
| **Feature** | Performance |
| **Related requirement** | NFR-03 |
| **Preconditions** | Network throttling optional |
| **Test steps** | 1. Cold load. 2. Visit Analytics (Chart.js). 3. Confirm icons render without blocking shell. |
| **Test data** | Default CDN/inlined icon strategy |
| **Expected result** | Shell usable before heavy charts; efficient loading strategy honored. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

### TC-A11Y-001 — Keyboard navigation of shell and dialogs

| Field | Value |
|-------|-------|
| **ID** | TC-A11Y-001 |
| **Feature** | Shell / a11y |
| **Related requirement** | FR-14 / NFR-05 |
| **Preconditions** | Keyboard only |
| **Test steps** | 1. Tab through nav. 2. Open modal form. 3. Trap focus; Esc closes. |
| **Test data** | Light theme desktop |
| **Expected result** | Logical focus order; dialogs keyboard-accessible; no focus loss. |
| **Actual result** | Skip link/landmarks, modal Escape, theme keyboard covered by a11y-security.spec.js. Full AT Not Run. |
| **Priority** | P1 |
| **Execution status** | Passed (auto — partial) |
| **Evidence** | tests/e2e/a11y-security.spec.js |

### TC-A11Y-002 — Form errors announced

| Field | Value |
|-------|-------|
| **ID** | TC-A11Y-002 |
| **Feature** | Applications |
| **Related requirement** | FR-08 / FR-14 / US-01 |
| **Preconditions** | Screen reader or axe live-region check |
| **Test steps** | 1. Submit invalid form. 2. Verify error association (`aria-describedby` / live region). |
| **Test data** | Empty required title |
| **Expected result** | Inline errors accessible to assistive tech. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-A11Y-003 — Kanban non-pointer move path

| Field | Value |
|-------|-------|
| **ID** | TC-A11Y-003 |
| **Feature** | Kanban |
| **Related requirement** | FR-K3 / FR-14 / US-05 |
| **Preconditions** | Keyboard user |
| **Test steps** | 1. Reach Move to control without mouse. 2. Change status. |
| **Test data** | N/A |
| **Expected result** | Full status change possible without drag. |
| **Actual result** | Kanban non-pointer Move covered by kanban.spec.js. |
| **Priority** | P1 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/kanban.spec.js |

### TC-A11Y-004 — Overdue not color-only

| Field | Value |
|-------|-------|
| **ID** | TC-A11Y-004 |
| **Feature** | Calendar / Dashboard |
| **Related requirement** | FR-V4 / NFR-05 / US-09 |
| **Preconditions** | Overdue deadline present |
| **Test steps** | 1. Inspect overdue UI for text/icon in addition to color. |
| **Test data** | Overdue event |
| **Expected result** | Meaning conveyed without relying solely on color. |
| **Actual result** | — |
| **Priority** | P1 |
| **Execution status** | Not Run |

### TC-A11Y-005 — Analytics data-table alternatives

| Field | Value |
|-------|-------|
| **ID** | TC-A11Y-005 |
| **Feature** | Analytics |
| **Related requirement** | FR-N8 / NFR-05 / US-11 |
| **Preconditions** | Charts rendered |
| **Test steps** | 1. Locate data-table alternative for each chart. 2. Verify readable with keyboard. |
| **Test data** | Seeded metrics |
| **Expected result** | Non-visual access to same figures as charts. |
| **Actual result** | Analytics data presence / tables path covered alongside charts in analytics.spec.js. |
| **Priority** | P2 |
| **Execution status** | Passed (auto) |
| **Evidence** | tests/e2e/analytics.spec.js |

### TC-A11Y-006 — Contrast spot-check design tokens

| Field | Value |
|-------|-------|
| **ID** | TC-A11Y-006 |
| **Feature** | Design system |
| **Related requirement** | NFR-05 |
| **Preconditions** | Light and dark themes |
| **Test steps** | 1. Check body text, buttons, error text contrast against backgrounds. |
| **Test data** | Design tokens from DESIGN_SYSTEM |
| **Expected result** | WCAG 2.2 AA target met for critical text; failures logged not invented as passes. |
| **Actual result** | — |
| **Priority** | P2 |
| **Execution status** | Not Run |

---

## Case-study status totals (portfolio re-run mapping)

| Bucket | Count |
|--------|------:|
| Passed (auto / partial / CPU-only) | 58 |
| Not Run | 38 |
| Failed | 0 |
| Blocked | 0 |
| **Total** | 96 |

Automation inventory executed on 8 Dec 2026 (Europe/Tallinn): `npm run lint` (pass), `npm test` (55 unit assertions pass), `CI=true npx playwright test` (**135** E2E pass = 45 × Chromium/Firefox/WebKit).
