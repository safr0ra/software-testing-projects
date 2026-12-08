# Bug Reports — Digital China

**Site:** https://arina.vt25.ee/  
**Tested:** 8 December 2026 (Europe/Tallinn)  
**Build observed:** WordPress 7.1.5, theme assets `ver=1.8.7`

Only behavior reproduced in this session is listed. Severity is Major, Minor, or Info. Nothing here was fixed, because this package does not change the live site.

---

## DC-001 — Sitemap URLs return the Hello World post with HTTP 404

| Field | Value |
|-------|-------|
| **Bug ID** | DC-001 |
| **Title** | `/sitemap.xml` and `/wp-sitemap.xml` are not sitemaps |
| **Severity** | Major |
| **Priority** | P1 |
| **Status** | Open |
| **Environment** | Chromium 131.0.6778.33 and direct HTTP, 8 December 2026 |

**Description**

WordPress redirects `/sitemap.xml` to `/wp-sitemap.xml`. Both URLs respond with HTTP 404 and `text/html`. The main region is the default post “Hello world!”, not the themed “Nothing found” state used for an ordinary unknown URL.

**Steps to reproduce**

1. Open https://arina.vt25.ee/this-page-does-not-exist-qa/ and note HTTP 404 with the text “Nothing found.”
2. Open https://arina.vt25.ee/wp-sitemap.xml
3. Open https://arina.vt25.ee/sitemap.xml
4. Compare the status code, content type, and main text.

**Expected behavior**

`/wp-sitemap.xml` returns HTTP 200 and an XML sitemap. An unknown URL does not render a published post inside a 404 response.

**Actual behavior**

Both sitemap URLs return HTTP 404, `content-type: text/html; charset=UTF-8`, an `h1` of “Hello world!”, and the sentence “Welcome to WordPress. This is your first post. Edit or delete it, then start writing!”

**Evidence**

[evidence/screenshots/wp-sitemap.png](./evidence/screenshots/wp-sitemap.png), [evidence/screenshots/not-found.png](./evidence/screenshots/not-found.png)

**Related cases**

TC-NAV-004, TC-NAV-005, TC-NAV-006

---

## DC-002 — Default WordPress sample content is still public

| Field | Value |
|-------|-------|
| **Bug ID** | DC-002 |
| **Title** | Sample Page and Hello World remain published |
| **Severity** | Minor |
| **Priority** | P2 |
| **Status** | Open |

**Description**

The stock WordPress page and post are published and reachable by URL and by the public REST API.

**Steps to reproduce**

1. Open https://arina.vt25.ee/sample-page/
2. Open https://arina.vt25.ee/2026/08/30/hello-world/
3. Optionally GET `/wp-json/wp/v2/posts?_fields=id,slug,link,title` and `/wp-json/wp/v2/pages?slug=sample-page`

**Expected behavior**

Placeholder content is unpublished or removed on a public editorial site.

**Actual behavior**

Both URLs return HTTP 200. The sample page still says it is an example page. The post is “Hello world!” dated 2026-08-30. Neither URL is in the primary navigation.

**Evidence**

[evidence/screenshots/sample-page.png](./evidence/screenshots/sample-page.png), [evidence/screenshots/hello-world.png](./evidence/screenshots/hello-world.png), [evidence/api/posts.json](./evidence/api/posts.json)

**Related cases**

TC-PAGE-003, TC-PAGE-004

---

## DC-003 — Load more stays on “LOADING…” after the archive ends

| Field | Value |
|-------|-------|
| **Bug ID** | DC-003 |
| **Title** | The final Load more control is not actually hidden |
| **Severity** | Major |
| **Priority** | P1 |
| **Status** | Open |
| **Environment** | Chromium 131, Culture page, 8 December 2026 |

**Description**

The culture archive has four pages of three notes. After the fourth page, the status text is correct, but the button remains on screen, disabled, busy, and labelled “LOADING…”.

**Steps to reproduce**

1. Open https://arina.vt25.ee/culture/
2. Scroll to “Further notes”.
3. Click **Load more** three times, waiting for new notes after each click.
4. Look at the control under “No further notes in this archive.”
5. In the console, inspect `[data-ajax-facts-button]`: `hidden`, `disabled`, `aria-busy`, and `getComputedStyle(el).display`.

**Expected behavior**

The button is removed from view and is not announced as busy. The status says there are no further notes.

**Actual behavior**

The list grows to 12 notes and the status reads “No further notes in this archive.” The button has the `hidden` attribute, but computed `display` stays `flex` because `.button { display: inline-flex; }` overrides the user-agent rule for `[hidden]`. The button is also `disabled`, `aria-busy="true"`, and its label is left as “LOADING…”. It is still clickable in the sense that it is visible; Playwright reported it visible, with a box about 152 by 56 pixels.

**Evidence**

[evidence/screenshots/load-more-stuck-button.png](./evidence/screenshots/load-more-stuck-button.png)

**Related cases**

TC-AJAX-002, TC-AJAX-004

---

## DC-004 — A network failure shows “Failed to fetch”

| Field | Value |
|-------|-------|
| **Bug ID** | DC-004 |
| **Title** | Load more prints the browser exception instead of the theme’s error sentence |
| **Severity** | Minor |
| **Priority** | P2 |
| **Status** | Open |

**Description**

The theme defines the visitor-facing sentence “The notes could not be loaded. Please try again.” The catch path uses that sentence only when `error.message` is `"http"`. A failed `fetch` has the message `"Failed to fetch"`, so that raw string is shown.

**Steps to reproduce**

1. Open https://arina.vt25.ee/culture/
2. In developer tools, block `admin-ajax.php`, or abort that request.
3. Click **Load more**.

This session aborted the request inside Playwright. The server was not modified.

**Expected behavior**

The status uses the theme’s error sentence, and the button returns to “Load more” so the visitor can retry.

**Actual behavior**

The status shows “Failed to fetch” and has the error class. The button is enabled again and its label is “Load more”. HTTP error handling was not the path under test; this result is specifically a network-level failure.

**Evidence**

[evidence/screenshots/load-more-error.png](./evidence/screenshots/load-more-error.png)

**Related cases**

TC-AJAX-003

---

## DC-005 — Text contrast is below the thresholds axe-core applies

| Field | Value |
|-------|-------|
| **Bug ID** | DC-005 |
| **Title** | Footer meta text and journey labels fail color contrast |
| **Severity** | Major |
| **Priority** | P1 |
| **Status** | Open |
| **Tool** | axe-core 4.10.3, impact `serious` |

**Description**

axe-core reported serious `color-contrast` violations on every sampled page. This is not a statement that the whole site fails WCAG. It is the measured ratio on the nodes axe listed.

**Steps to reproduce**

1. Open https://arina.vt25.ee/ and https://arina.vt25.ee/modern/
2. Run axe-core with the `color-contrast` rule, or inspect the footer and the “continue the journey” row.

**Expected behavior**

Body text of about 10px meets 4.5:1. Large text meets 3:1. These are the thresholds axe-core applied. This package does not certify the rest of WCAG.

**Actual behavior**

| Location | Foreground | Background | Size | Ratio | Threshold used by axe |
|----------|------------|------------|------|-------|------------------------|
| `.site-footer__bottom p` and “Back to top” | `#737373` | `#0d0d0d` | 10px | 4.09:1 | 4.5:1 |
| Journey Chinese labels `.next-chapter__cn` on Modern China | `#9d1c20` | `#0b0c10` | 28px | 2.43:1 | 3:1 |
| Three small spans on Modern China | `#89857f` | `#fcfbf9` | 11px | 3.54:1 | 4.5:1 |

The footer size is also 10px at every measured viewport, including 320px.

**Evidence**

[evidence/logs/axe.json](./evidence/logs/axe.json)

**Related cases**

TC-A11Y-001, TC-RSP-003

---

## DC-006 — Topic cards use a role the HTML checker rejects

| Field | Value |
|-------|-------|
| **Bug ID** | DC-006 |
| **Title** | `role="button"` on `article` fails Nu validation, and weather tabs have no tab panel |
| **Severity** | Minor |
| **Priority** | P2 |
| **Status** | Open |

**Description**

Topic cards are `<article role="button" tabindex="0">` and contain `h3` elements. The W3C Nu checker reports that `button` is a bad role on `article`, and that an `h3` must not appear inside `role="button"`. Cards also skip from `h1` to `h3`. On Modern China the city controls are `role="tab"` inside `role="tablist"`, and the checker reports that no `role="tabpanel"` exists. Keyboard activation of the cards still works.

**Steps to reproduce**

1. Submit https://arina.vt25.ee/landmarks/ and https://arina.vt25.ee/modern/ to https://validator.w3.org/nu/?out=json
2. Or open a card’s source and read `role="button"` on the `article`.

**Expected behavior**

The markup is valid HTML, heading levels step by one, and tabs point at a tab panel.

**Actual behavior**

On 8 December 2026 the Nu checker returned 19 errors for Places and 14 errors for Modern China. The repeated messages are the bad `article` role, headings inside that role, a skipped heading level, and, on Modern China, tabs without a tab panel. Home, Language, and Contact returned 0 errors. axe-core also reported `aria-allowed-role` (minor) and `heading-order` (moderate) on the card pages.

**Evidence**

[evidence/html-validation/landmarks.json](./evidence/html-validation/landmarks.json), [evidence/html-validation/modern.json](./evidence/html-validation/modern.json)

**Related cases**

TC-HTML-003, TC-HTML-004, TC-DLG-002

---

## DC-007 — A negative facts page is treated as page 1

| Field | Value |
|-------|-------|
| **Bug ID** | DC-007 |
| **Title** | `page=-1` on `digital_china_load_facts` returns the first page |
| **Severity** | Minor |
| **Priority** | P3 |
| **Status** | Open |

**Description**

Page `0` is rejected. Page `-1` is accepted and returns the same three notes as page 1, with `page` in the JSON set to 1 and `has_more` true.

**Steps to reproduce**

1. Open https://arina.vt25.ee/culture/ and read `digitalChina.ajaxNonce` from the page. Do not publish the nonce.
2. POST `action=digital_china_load_facts`, that nonce, and `page=0` to `/wp-admin/admin-ajax.php`.
3. Repeat with `page=-1`.

**Expected behavior**

A page number below 1 is rejected the same way as page 0.

**Actual behavior**

`page=0` returns HTTP 400 and `{ "success": false, "data": { "message": "The requested page is not valid." } }`. `page=-1` returns HTTP 200, `success: true`, `data.page: 1`, and the notes “The magnetic compass”, “Paper as a writing surface”, and “Gunpowder”. A bad or missing nonce returns HTTP 403 and the body `-1`, which is the usual WordPress nonce failure and is not this defect.

**Evidence**

[evidence/api/ajax-pages.json](./evidence/api/ajax-pages.json)

**Related cases**

TC-API-017

---

## DC-008 — Chapter navigation stays behind a button through 1440px

| Field | Value |
|-------|-------|
| **Bug ID** | DC-008 |
| **Title** | The primary navigation is an overlay until the viewport is wider than 1540px |
| **Severity** | Minor |
| **Priority** | P2 |
| **Status** | Open |

**Description**

`.menu-toggle` is `display: none` by default and `display: block` inside `@media (max-width: 1540px)`. At every required width, including 1440px, the nine chapters are hidden until the menu button is used. At 1600px the button is hidden and the bar is visible. The button itself works: `aria-expanded` toggles, and choosing a chapter closes the overlay.

**Steps to reproduce**

1. Open https://arina.vt25.ee/ at 1440×900.
2. Observe that the chapter list is not in the header until the menu button is pressed.
3. Repeat at 1600px wide.

**Expected behavior**

A desktop width of 1440px shows the chapter list without an extra click. This is a usability judgment against a very high breakpoint, not a failure of the menu control.

**Actual behavior**

At 320, 375, 390, 430, 768, 1024, and 1440 the menu button is displayed and `.main-nav` visibility is `hidden` until opened. At 1600px the button’s display is `none` and the navigation visibility is `visible`. Confirmed on all 11 primary pages in Chromium.

**Evidence**

[evidence/screenshots/nav-1440-closed.png](./evidence/screenshots/nav-1440-closed.png), [evidence/screenshots/nav-1440-open.png](./evidence/screenshots/nav-1440-open.png), [evidence/logs/responsive-matrix.json](./evidence/logs/responsive-matrix.json)

**Related cases**

TC-NAV-007, TC-NAV-009

---

## DC-009 — The not-found page has no level-one heading

| Field | Value |
|-------|-------|
| **Bug ID** | DC-009 |
| **Title** | Unknown URLs render “Nothing found” without an `h1` |
| **Severity** | Minor |
| **Priority** | P2 |
| **Status** | Open |

**Description**

An ordinary 404 uses the theme and the words “Nothing found.” There is no `h1`. axe-core reports `page-has-heading-one` as moderate. The document title is “Page not found – Digital China”, so the window title still names the state.

**Steps to reproduce**

1. Open https://arina.vt25.ee/this-page-does-not-exist-qa/
2. Confirm HTTP 404.
3. Search the document for `h1`.

**Expected behavior**

The not-found state has one level-one heading.

**Actual behavior**

HTTP 404, main text “Nothing found.”, and no `h1`. This is distinct from DC-001, where the sitemap URLs do have an `h1` because they render the Hello World post.

**Evidence**

[evidence/screenshots/not-found.png](./evidence/screenshots/not-found.png), [evidence/logs/axe.json](./evidence/logs/axe.json)

**Related cases**

TC-NAV-004, TC-A11Y-001

---

## DC-010 — Clothing filters exist in script and data, not in the page

| Field | Value |
|-------|-------|
| **Bug ID** | DC-010 |
| **Title** | The clothing page does not render the filter bar the theme script supports |
| **Severity** | Info |
| **Priority** | P3 |
| **Status** | Open |

**Description**

`main.js` listens for `[data-clothing-filters]` and hides `[data-clothing-item]` cards. The clothing REST type has `dynasty`, `garment_gender`, and `garment_status` terms. The Clothing page rendered on 8 December 2026 has five dialog cards and zero filter controls or `data-clothing-item` nodes. Visitors can still open every garment. There is no on-page label promising a filter, so this is unused capability rather than a broken button.

**Steps to reproduce**

1. Open https://arina.vt25.ee/clothing/ and search the HTML for `data-filter` and `data-clothing-item`.
2. GET `/wp-json/wp/v2/dynasty` and `/wp-json/wp/v2/clothing?_fields=id,slug,title`.

**Expected behavior**

If filtering is a shipped feature, the controls are in the page. If it is not, the dead handler is an implementation note.

**Actual behavior**

No filter UI. Five clothing cards open in the dialog. Taxonomy terms Han, Tang, Ming, Qing, and Republic exist, as do gender and status terms.

**Evidence**

[evidence/api/cpt-summary.json](./evidence/api/cpt-summary.json)

**Related cases**

TC-CLO-001

---

## DC-011 — Pages send noindex and have no meta description

| Field | Value |
|-------|-------|
| **Bug ID** | DC-011 |
| **Title** | Homepage, Language, and Contact ask crawlers not to index them |
| **Severity** | Info |
| **Priority** | P3 |
| **Status** | Open |

**Description**

Lighthouse SEO scored 61 on the homepage in both the desktop and mobile runs. The failing SEO audits were `is-crawlable` and `meta-description`. The homepage source contains `<meta name="robots" content="noindex, nofollow">` and no meta description. The same robots tag is on Language and Contact. On a course host this may be intentional. It is recorded so the SEO score is explained rather than treated as a mystery.

**Steps to reproduce**

1. View source on https://arina.vt25.ee/
2. Find the robots meta element.
3. Or read the `is-crawlable` audit in [evidence/lighthouse/home-desktop.report.html](./evidence/lighthouse/home-desktop.report.html)

**Expected behavior**

If the site is meant to be searchable, robots allows indexing and a meta description is present. If the course host must stay out of search engines, the current tag is the intended configuration.

**Actual behavior**

`noindex, nofollow` is present. There is no meta description. `robots.txt` itself passed Lighthouse’s robots-txt audit. Canonical and title audits passed.

**Evidence**

[evidence/lighthouse/scores.json](./evidence/lighthouse/scores.json)

**Related cases**

TC-PERF-002

---

## Investigated and not filed as defects

| Observation | Why it is not a defect report |
|-------------|-------------------------------|
| Leaflet tile images extend outside the map box | The map and body use `overflow: hidden`. Document `scrollWidth` stayed within 1px of `clientWidth`. |
| Audio responses use HTTP 206 | Partial content is normal for media. The vocabulary button entered the playing state and showed no error. |
| Honeypot field returned “Thank you. The message has been sent.” | One probe only. The mailbox and database were not visible, so storage is unconfirmed. Not repeated. |
| Firefox font errors during rapid navigation | A settled Language page in Firefox produced no console error. |
| Empty `alt` on many photographs | Every sampled `img` has an `alt` attribute. axe-core did not raise `image-alt`. Which photographs are decorative was not fully judged. |
| Invalid `timezone` on the weather endpoint | The parameter is optional. `timezone=Not/AZone` still returned HTTP 200 with `Asia/Shanghai`. Noted in the API report, not treated as a failure of a required parameter. |
