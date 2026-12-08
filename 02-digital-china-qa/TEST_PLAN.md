# Test Plan — Digital China

**Product:** Digital China (live WordPress site)  
**URL:** https://arina.vt25.ee/  
**Author:** Arina Safronova  
**Plan date:** 8 December 2026 (Europe/Tallinn)  
**Execution window:** 15:24–15:45 Europe/Tallinn, 8 December 2026, plus the Playwright spec rerun recorded in [TEST_EXECUTION_REPORT.md](./TEST_EXECUTION_REPORT.md)

Requirements in this package were inferred from the published site. There was no separate signed specification. A case mapped to an inferred requirement is not a claim that a formal requirement was fully verified beyond the steps that were run.

---

## 1. Scope

### In scope

- Functional behavior of the home page, nine chapters, contact page, and a sample singular URL for each custom post type
- Positive and negative checks for contact validation, weather parameters, the facts archive, and the character feed
- Navigation, including the menu button, current-chapter state, and the continue-journey links
- Responsive layout at 320, 375, 390, 430, 768, 1024, and 1440 pixels, plus one supplemental width of 1600 pixels
- Chromium, Firefox, and WebKit through Playwright
- WordPress custom post types exposed on the REST API and as public singular pages
- REST and AJAX endpoints the theme documents in the page
- Loading and error states that can be provoked in the browser without damaging the server
- Broken links and images among same-host URLs found on the primary pages
- HTML validation of selected pages
- Console errors on settled pages, and failed network requests seen during the sessions
- One desktop and one mobile Lighthouse run of the homepage
- axe-core on seven URLs, plus a short keyboard pass

### Out of scope

- Changes to WordPress, the theme, plugins, or the database
- Intrusive security testing, authentication testing, or fuzzing
- A successful contact submission, which would create a live message
- Physical iPhone, iPad, or Android devices
- A full screen-reader pass with NVDA, VoiceOver, or TalkBack
- A WCAG conformance statement
- Load, stress, or high-volume traffic
- LiteSpeed admin routes and any authenticated REST method
- Re-testing every viewport in every browser for every URL. Firefox and WebKit used a representative set, which is stated in [RESPONSIVE_TESTING.md](./RESPONSIVE_TESTING.md)

## 2. Test strategy

| Type | Approach |
|------|----------|
| Exploration | Read the rendered HTML, `main.js` 1.8.7, the REST index, and the custom post type list before writing cases |
| Functional | Playwright against the live origin, plus direct HTTP checks |
| Negative | Empty, invalid, and short contact input; missing and unknown weather parameters; a bad AJAX nonce; an aborted browser request |
| Responsive | Measure `scrollWidth` against `clientWidth`, menu display, type size, and image boxes |
| API | One call, or a small fixed set, per public read behavior. No write except the contact and facts actions the theme already uses, and no valid contact message |
| Accessibility | axe-core plus keyboard checks. Results are findings, not a conformance certificate |
| Performance | Navigation Timing on four URLs, then Lighthouse |
| Regression script | [tests/digital-china.spec.js](./tests/digital-china.spec.js) |

Priority: P1 for the journey, data shown to visitors, and broken error handling. P2 for structure and secondary pages. P3 for unused script paths and informational SEO settings.

## 3. Environments

| Attribute | Value |
|-----------|-------|
| Execution host | Linux cloud VM, not a visitor machine in Tallinn |
| Node.js | 22.23.4 |
| Playwright | 1.49.1 |
| Chromium | 131.0.6778.33, headless |
| Firefox | 132.0, headless |
| WebKit | 18.2, headless |
| Page timezone in Playwright | `Europe/Tallinn` |
| axe-core | 4.10.3 |
| Lighthouse | 12.6.0, simulated throttling |
| HTML validator | W3C Nu HTML Checker, `out=json` |
| Site | https://arina.vt25.ee/ |
| Observed stack | WordPress 7.1.5, theme `digital-china` 1.8.7, Apache / ZoneOS, LiteSpeed Cache 7.9.1 |

Browser engines are not substitutes for Safari on iOS or Chrome on a physical Android phone.

## 4. Entry criteria

- The homepage returned HTTP 200 before test design started.
- The REST index and theme script identified the endpoints the page actually calls.
- Testing stayed on public GET requests and the two AJAX actions shipped in the theme.
- No credentials were used.

## 5. Exit criteria

- Every in-scope case in [TEST_CASES.md](./TEST_CASES.md) has a status of Passed, Failed, Blocked, or Not Run.
- Failed cases that show a product defect have a report in [BUG_REPORTS.md](./BUG_REPORTS.md) with steps that another person can follow.
- Evidence files do not contain the AJAX nonces from the page source.
- Internal links between these documents resolve.
- Cases that were only partly exercised are not marked Passed for the untested part.

## 6. Risks and constraints

| Risk | Handling |
|------|----------|
| Weather and the daily character change over time | Assertions check structure and the calendar rule, and the report stores the values seen on 8 December 2026 |
| A valid contact post would email or store a message | Delivery was Not Run. Invalid posts were used for validation |
| One honeypot probe returned the success sentence | Storage could not be confirmed. That check is Blocked and was not repeated |
| Lighthouse and Playwright share a lab network | Scores are single runs from this VM. They are not a field sample from Estonia |
| Firefox cancelled font downloads when pages were left quickly | Settled-page console checks are recorded separately from navigation noise |
| The W3C validator returned HTTP 429 for the not-found URL | That page’s HTML validation is Blocked |
| `noindex, nofollow` may be intentional on a course host | Recorded as information, not assumed to be a mistake |

## 7. Defect severity

| Severity | Meaning in this package |
|----------|-------------------------|
| Major | Visitors receive the wrong document, or a primary control is left in a false state, or contrast is far enough below the usual threshold that axe-core rates it serious |
| Minor | The page still completes the task, but content, markup, or an edge input is wrong |
| Info | Observed gap or configuration with low or unknown user impact |

## 8. Deliverables

The files listed in [README.md](./README.md), the `evidence/` directory, and the Playwright project under `tests/`.
