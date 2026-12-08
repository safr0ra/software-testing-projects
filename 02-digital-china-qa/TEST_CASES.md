# Test Cases — Digital China

**Site:** https://arina.vt25.ee/  
**Author:** Arina Safronova  
**Execution date:** 8 December 2026 (Europe/Tallinn)  
**Engines:** Playwright Chromium 131.0.6778.33, Firefox 132.0, WebKit 18.2. Not physical devices.

## Summary

| Status | Cases |
|--------|------:|
| Passed | 68 |
| Failed | 13 |
| Blocked | 2 |
| Not Run | 3 |
| **Total** | **86** |

Attempted cases are Passed, Failed, and Blocked. Not Run was not executed. A Passed API or UI check does not cover a related Not Run check.

Requirements were inferred from the live site. See [REQUIREMENTS_TRACEABILITY_MATRIX.md](./REQUIREMENTS_TRACEABILITY_MATRIX.md).

### TC-PAGE-001 — Pages

| Field | Value |
|-------|-------|
| **ID** | TC-PAGE-001 |
| **Feature** | Pages |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | Network access to the live origin. |
| **Test steps** | 1. Open `/`. 2. Read the status, title, landmarks, and `h1` count. |
| **Test data** | URL `https://arina.vt25.ee/`. |
| **Expected result** | HTTP 200, one `h1`, `header`, `main`, and `footer`, `lang` set. |
| **Actual result** | HTTP 200. Title starts with Digital China. One `h1`. `lang=en-US`. Header, main, and footer present. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/home-1440.png |

### TC-PAGE-002 — Pages

| Field | Value |
|-------|-------|
| **ID** | TC-PAGE-002 |
| **Feature** | Pages |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | The eleven primary URLs are published. |
| **Test steps** | 1. Open each primary URL. 2. Record status and `h1` count. |
| **Test data** | `/`, `/language/`, `/mythology/`, `/history/`, `/culture/`, `/clothing/`, `/beliefs/`, `/landmarks/`, `/nature/`, `/modern/`, `/contact/`. |
| **Expected result** | Each URL returns 200 and exactly one `h1`. |
| **Actual result** | All eleven returned 200 with one `h1`. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/logs/page inventory collected during the Chromium session |

### TC-PAGE-003 — Content

| Field | Value |
|-------|-------|
| **ID** | TC-PAGE-003 |
| **Feature** | Content |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | Anonymous visitor. |
| **Test steps** | 1. Open `/sample-page/`. |
| **Test data** | Default WordPress sample page. |
| **Expected result** | The placeholder is not publicly available. |
| **Actual result** | HTTP 200. Title “Sample Page – Digital China”. Body still describes an example page. DC-002. |
| **Priority** | P2 |
| **Execution status** | Failed |
| **Evidence** | evidence/screenshots/sample-page.png |

### TC-PAGE-004 — Content

| Field | Value |
|-------|-------|
| **ID** | TC-PAGE-004 |
| **Feature** | Content |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | Anonymous visitor. |
| **Test steps** | 1. Open `/2026/08/30/hello-world/`. |
| **Test data** | Default post id 1. |
| **Expected result** | The placeholder post is not publicly available. |
| **Actual result** | HTTP 200. `h1` “Hello world!” and the stock welcome sentence. REST lists the same post. DC-002. |
| **Priority** | P2 |
| **Execution status** | Failed |
| **Evidence** | evidence/screenshots/hello-world.png |

### TC-NAV-001 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-001 |
| **Feature** | Navigation |
| **Related requirement** | REQ-NAV-01 |
| **Preconditions** | Homepage is open. |
| **Test steps** | 1. Read `.main-nav a` in order. |
| **Test data** | Nine chapter paths. |
| **Expected result** | Language through Modern China, in that order. |
| **Actual result** | The nine hrefs matched `/language/` through `/modern/` in journey order. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | TC-NAV-001 in the Chromium session |

### TC-NAV-002 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-002 |
| **Feature** | Navigation |
| **Related requirement** | REQ-NAV-02 |
| **Preconditions** | Each chapter page is open. |
| **Test steps** | 1. On each chapter, count links with `is-current`. |
| **Test data** | Nine chapter URLs. |
| **Expected result** | Exactly one current link, matching the open chapter. |
| **Actual result** | Each of the nine chapter pages had one matching current link. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Chromium page inventory |

### TC-NAV-003 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-003 |
| **Feature** | Navigation |
| **Related requirement** | REQ-NAV-03 |
| **Preconditions** | Homepage is open. |
| **Test steps** | 1. Read the continue-journey href. |
| **Test data** | `.next-chapter a`. |
| **Expected result** | The link target is `/language/`. |
| **Actual result** | The homepage next-chapter href is `https://arina.vt25.ee/language/`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Homepage DOM |

### TC-NAV-004 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-004 |
| **Feature** | Navigation |
| **Related requirement** | REQ-404-01 |
| **Preconditions** | The path is not a published slug. |
| **Test steps** | 1. Open `/this-page-does-not-exist-qa/`. |
| **Test data** | Unpublished path. |
| **Expected result** | HTTP 404 and a not-found message, without the Hello World post. |
| **Actual result** | HTTP 404. Main text “Nothing found.” No Hello World paragraph. No `h1` (see DC-009). |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/not-found.png |

### TC-NAV-005 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-005 |
| **Feature** | Navigation |
| **Related requirement** | REQ-404-01 |
| **Preconditions** | Anonymous visitor. |
| **Test steps** | 1. Open `/wp-sitemap.xml`. 2. Read status, content type, and main text. |
| **Test data** | WordPress core sitemap path. |
| **Expected result** | HTTP 200 and an XML sitemap. |
| **Actual result** | HTTP 404, `text/html`. Main text is the Hello World post. DC-001. |
| **Priority** | P1 |
| **Execution status** | Failed |
| **Evidence** | evidence/screenshots/wp-sitemap.png |

### TC-NAV-006 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-006 |
| **Feature** | Navigation |
| **Related requirement** | REQ-404-01 |
| **Preconditions** | Anonymous visitor. |
| **Test steps** | 1. Open `/sitemap.xml`. |
| **Test data** | Common sitemap alias. |
| **Expected result** | HTTP 200 and XML, following the redirect if one is used. |
| **Actual result** | Redirects to `/wp-sitemap.xml`, which is the same HTML 404 as TC-NAV-005. DC-001. |
| **Priority** | P2 |
| **Execution status** | Failed |
| **Evidence** | evidence/screenshots/wp-sitemap.png |

### TC-NAV-007 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-007 |
| **Feature** | Navigation |
| **Related requirement** | REQ-NAV-04 |
| **Preconditions** | Viewport 1440×900. |
| **Test steps** | 1. Open `/`. 2. Activate the menu button. 3. Activate the first chapter. |
| **Test data** | 1440px width. |
| **Expected result** | The button is shown, `aria-expanded` becomes true, and a chapter link closes the overlay. |
| **Actual result** | Menu display was `block` on all primary pages at 1440. After open, `aria-expanded=true`. After Language, expanded was false, the overlay class was gone, and the path was `/language/`. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/nav-1440-open.png |

### TC-NAV-008 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-008 |
| **Feature** | Navigation |
| **Related requirement** | REQ-NAV-04 |
| **Preconditions** | Viewport 390×844. |
| **Test steps** | 1. Open `/`. 2. Activate the menu button. |
| **Test data** | 390px width. |
| **Expected result** | `aria-expanded` is true and the overlay is visible. |
| **Actual result** | `aria-expanded=true` and navigation visibility `visible`. Repeated in Firefox and WebKit. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/nav-390-open.png |

### TC-NAV-009 — Navigation

| Field | Value |
|-------|-------|
| **ID** | TC-NAV-009 |
| **Feature** | Navigation |
| **Related requirement** | REQ-NAV-04 |
| **Preconditions** | Chromium, widths 1440 and 1600. |
| **Test steps** | 1. Measure `.menu-toggle` display and `.main-nav` visibility at both widths. |
| **Test data** | All 11 primary pages. |
| **Expected result** | At 1440px the chapter list is visible without using the menu button. |
| **Actual result** | At 1440 the button is displayed and the nav visibility is `hidden` until opened. At 1600 the button display is `none` and the nav is `visible`. DC-008. |
| **Priority** | P2 |
| **Execution status** | Failed |
| **Evidence** | evidence/logs/responsive-matrix.json |

### TC-CPT-001 — Custom post types

| Field | Value |
|-------|-------|
| **ID** | TC-CPT-001 |
| **Feature** | Custom post types |
| **Related requirement** | REQ-CPT-01 |
| **Preconditions** | Items are published. |
| **Test steps** | 1. Open one singular URL for era, figure, landmark, nature place, and clothing. |
| **Test data** | `/era/qing/`, `/figure/confucius/`, `/landmark/forbidden-city/`, `/nature_place/huangshan/`, `/garment/qipao/`. |
| **Expected result** | HTTP 200 and a non-empty main region. |
| **Actual result** | All five returned 200 with a title `h1` and a main region longer than 40 characters. The other items in each type were not opened in the browser; their REST records were listed. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/cpt-qipao.png |

### TC-CHAR-001 — Character of the day

| Field | Value |
|-------|-------|
| **ID** | TC-CHAR-001 |
| **Feature** | Character of the day |
| **Related requirement** | REQ-CHAR-01 |
| **Preconditions** | Timezone Europe/Tallinn. `characters.json` is reachable. |
| **Test steps** | 1. Open `/language/#character-of-the-day`. 2. Compare the card with the calendar index. |
| **Test data** | 8 December 2026. List length 70. |
| **Expected result** | Hanzi, pinyin, and meaning match index `floor(UTC calendar day) mod length`. Kicker is Today. The back-to-today control is hidden. |
| **Actual result** | Index 5. Shown 日, rì, sun / day, example 日出 / sunrise. Kicker Today. Today control hidden. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/character-today.png |

### TC-CHAR-002 — Character of the day

| Field | Value |
|-------|-------|
| **ID** | TC-CHAR-002 |
| **Feature** | Character of the day |
| **Related requirement** | REQ-CHAR-01 |
| **Preconditions** | TC-CHAR-001 is showing the daily character. |
| **Test steps** | 1. Activate Another character. |
| **Test data** | The 70-character list. |
| **Expected result** | A different hanzi is shown and the today control becomes visible. |
| **Actual result** | The hanzi changed and the today control was visible. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/character-another.png |

### TC-CHAR-003 — Character of the day

| Field | Value |
|-------|-------|
| **ID** | TC-CHAR-003 |
| **Feature** | Character of the day |
| **Related requirement** | REQ-CHAR-01 |
| **Preconditions** | Another character is showing. |
| **Test steps** | 1. Activate Back to today’s character. |
| **Test data** | Daily character 日. |
| **Expected result** | The card returns to 日, kicker Today, today control hidden. |
| **Actual result** | The card returned to 日 with kicker Today and the today control hidden. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Character widget, Chromium |

### TC-CHAR-004 — Character of the day

| Field | Value |
|-------|-------|
| **ID** | TC-CHAR-004 |
| **Feature** | Character of the day |
| **Related requirement** | REQ-CHAR-03 |
| **Preconditions** | Headless Chromium with no installed voices. |
| **Test steps** | 1. Activate Hear pronunciation. |
| **Test data** | Hanzi 日, lang `zh-CN`. |
| **Expected result** | If no Chinese voice exists, the page says so instead of failing silently. |
| **Actual result** | `speechSynthesis` exists, voice count 0, no `zh` voice. Status text: “A Chinese voice (zh-CN) is not installed. The browser may stay silent or use a fallback.” |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Chromium character widget |

### TC-CHAR-005 — Character of the day

| Field | Value |
|-------|-------|
| **ID** | TC-CHAR-005 |
| **Feature** | Character of the day |
| **Related requirement** | REQ-CHAR-02 |
| **Preconditions** | The browser aborts `characters.json` before it leaves the test. The server is unchanged. |
| **Test steps** | 1. Abort `characters.json`. 2. Reload `/language/`. |
| **Test data** | Aborted request. |
| **Expected result** | The status says the character list could not be loaded. |
| **Actual result** | Status text matched that sentence and the error class was set. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/character-error.png |

### TC-LANG-001 — Language

| Field | Value |
|-------|-------|
| **ID** | TC-LANG-001 |
| **Feature** | Language |
| **Related requirement** | REQ-LANG-01 |
| **Preconditions** | Language page is open. |
| **Test steps** | 1. Activate the first pronunciation button. |
| **Test data** | `shan.mp3`, aria-label “Play pronunciation of 山”. |
| **Expected result** | The matching audio is requested and playback starts without an error status. |
| **Actual result** | HTTP 206 `audio/mpeg` for `shan.mp3`. The button received `is-playing`. No speak-status error. The player is `new Audio()` and is not a DOM element. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Chromium network log for the audio response |

### TC-WTH-001 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-WTH-001 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-01 |
| **Preconditions** | Modern China is open. The weather route is allowed. |
| **Test steps** | 1. Wait for Shanghai. 2. Select each city. |
| **Test data** | Shanghai, Beijing, Guangzhou, Chengdu, Shenzhen, Hong Kong. |
| **Expected result** | Each city shows its name and an integer temperature without a full reload. |
| **Actual result** | All six updated. Examples: Shanghai 9°C Drizzle, Beijing -5°C Overcast, Hong Kong 24°C Mainly clear. Full row is in API_TESTING.md. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/weather-loaded.png |

### TC-WTH-002 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-WTH-002 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-02 |
| **Preconditions** | The browser aborts the weather URL. The server is unchanged. |
| **Test steps** | 1. Abort `/wp-json/digital-china/v1/weather`. 2. Select a city. |
| **Test data** | Aborted request. |
| **Expected result** | The error sentence is shown and the observation body is hidden. |
| **Actual result** | Status “Weather could not be loaded. Check the connection and try again.” Error class set. Body hidden. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/weather-error.png |

### TC-AJAX-001 — Load more

| Field | Value |
|-------|-------|
| **ID** | TC-AJAX-001 |
| **Feature** | Load more |
| **Related requirement** | REQ-AJAX-01 |
| **Preconditions** | Culture page, initial three notes. |
| **Test steps** | 1. Click Load more while the request is delayed about 600 ms in the browser. 2. Count the notes. |
| **Test data** | Next page starts at 2. |
| **Expected result** | The button is `aria-busy` while waiting, then the list grows. |
| **Actual result** | Initial 3, then 6. `aria-busy` was true during the wait. Label read “Loading…”. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/load-more-page2.png |

### TC-AJAX-002 — Load more

| Field | Value |
|-------|-------|
| **ID** | TC-AJAX-002 |
| **Feature** | Load more |
| **Related requirement** | REQ-AJAX-01 |
| **Preconditions** | Culture page. |
| **Test steps** | 1. Click Load more until the API reports `has_more` false. |
| **Test data** | Pages 2, 3, and 4. |
| **Expected result** | Twelve notes are listed and the status says there are no further notes. |
| **Actual result** | Counts 3, 6, 9, 12. Page 4 returned `has_more` false and the status “No further notes in this archive.” The button state is TC-AJAX-004, not this case. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/load-more-stuck-button.png |

### TC-AJAX-003 — Load more

| Field | Value |
|-------|-------|
| **ID** | TC-AJAX-003 |
| **Feature** | Load more |
| **Related requirement** | REQ-AJAX-02 |
| **Preconditions** | The browser aborts `admin-ajax.php`. The server is unchanged. |
| **Test steps** | 1. Open `/culture/`. 2. Click Load more. |
| **Test data** | Aborted request. |
| **Expected result** | The theme sentence “The notes could not be loaded. Please try again.” is shown and the button is enabled with the Load more label. |
| **Actual result** | The button was enabled and labelled Load more. The status was the raw string “Failed to fetch”. DC-004. |
| **Priority** | P1 |
| **Execution status** | Failed |
| **Evidence** | evidence/screenshots/load-more-error.png |

### TC-AJAX-004 — Load more

| Field | Value |
|-------|-------|
| **ID** | TC-AJAX-004 |
| **Feature** | Load more |
| **Related requirement** | REQ-AJAX-01 |
| **Preconditions** | The archive has reached page 4. |
| **Test steps** | 1. Inspect the Load more button after the end message. |
| **Test data** | `hidden`, `disabled`, `aria-busy`, computed display, label. |
| **Expected result** | The button is not visible and is not left in a busy state. |
| **Actual result** | `hidden` is true, but computed display stays `flex`, the box is about 152×56, `disabled` is true, `aria-busy` is true, and the label is “LOADING…”. DC-003. |
| **Priority** | P1 |
| **Execution status** | Failed |
| **Evidence** | evidence/screenshots/load-more-stuck-button.png |

### TC-DLG-001 — Dialogs

| Field | Value |
|-------|-------|
| **ID** | TC-DLG-001 |
| **Feature** | Dialogs |
| **Related requirement** | REQ-DLG-01 |
| **Preconditions** | Mythology page. |
| **Test steps** | 1. Activate the first card. 2. Press Escape. |
| **Test data** | First mythology card. |
| **Expected result** | The dialog opens with card text and closes on Escape. |
| **Actual result** | `dialog.open` was true with card text, then false after Escape. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/dialog-mythology.png |

### TC-DLG-002 — Dialogs

| Field | Value |
|-------|-------|
| **ID** | TC-DLG-002 |
| **Feature** | Dialogs |
| **Related requirement** | REQ-DLG-01 |
| **Preconditions** | Clothing page. Focus is on the first card. |
| **Test steps** | 1. Press Enter. |
| **Test data** | First clothing card, Shenyi. |
| **Expected result** | The dialog opens and includes the garment title. |
| **Actual result** | The dialog opened and the text included Shenyi / 深衣. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/dialog-clothing.png |

### TC-DLG-003 — Dialogs

| Field | Value |
|-------|-------|
| **ID** | TC-DLG-003 |
| **Feature** | Dialogs |
| **Related requirement** | REQ-DLG-01 |
| **Preconditions** | The clothing dialog is open. |
| **Test steps** | 1. Activate the close button. |
| **Test data** | `[data-dialog-close]`. |
| **Expected result** | `dialog.open` is false. |
| **Actual result** | `open` was false after the click. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Chromium clothing dialog |

### TC-MAP-001 — Map

| Field | Value |
|-------|-------|
| **ID** | TC-MAP-001 |
| **Feature** | Map |
| **Related requirement** | REQ-MAP-01 |
| **Preconditions** | Places page. Leaflet and the geo JSON are reachable. |
| **Test steps** | 1. Scroll to the map. 2. Count Leaflet markers and read the box size. |
| **Test data** | Six landmark coordinates in the page script. |
| **Expected result** | A Leaflet map taller than 80px with at least six markers. |
| **Actual result** | Map height 612px, width 1344px at 1440px viewport, 28 tiles, 7 interactive layers (six markers plus the border). GeoJSON request is part of the theme script. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/landmarks-map.png |

### TC-CON-001 — Contact

| Field | Value |
|-------|-------|
| **ID** | TC-CON-001 |
| **Feature** | Contact |
| **Related requirement** | REQ-CON-01 |
| **Preconditions** | Contact page. Form has `novalidate`. |
| **Test steps** | 1. Submit with every field empty. |
| **Test data** | Empty name, email, message, and honeypot. |
| **Expected result** | An error asks for a name. Success is not shown. |
| **Actual result** | Status “Please enter your name.” with `is-error`. `is-ok` was false. API HTTP 400 with the same sentence. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/contact-empty.png |

### TC-CON-002 — Contact

| Field | Value |
|-------|-------|
| **ID** | TC-CON-002 |
| **Feature** | Contact |
| **Related requirement** | REQ-CON-01 |
| **Preconditions** | Contact page. |
| **Test steps** | 1. Submit a name, an invalid email, and a long message. |
| **Test data** | Name `QA Probe`, email `not-an-email`, message longer than 10 characters. |
| **Expected result** | The status reports an invalid email. |
| **Actual result** | Status “Please enter a valid email address.” Error class set. API HTTP 400. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Contact form, Chromium |

### TC-CON-003 — Contact

| Field | Value |
|-------|-------|
| **ID** | TC-CON-003 |
| **Feature** | Contact |
| **Related requirement** | REQ-CON-01 |
| **Preconditions** | Contact page. |
| **Test steps** | 1. Submit a name, a syntactically valid email, and a 9-character message. |
| **Test data** | Email `qa.invalid@example.com`, message `too short`. |
| **Expected result** | The status asks for a longer message. |
| **Actual result** | Status “Please write a slightly longer message.” API HTTP 400. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Contact form, Chromium |

### TC-CON-004 — Contact

| Field | Value |
|-------|-------|
| **ID** | TC-CON-004 |
| **Feature** | Contact |
| **Related requirement** | REQ-CON-02 |
| **Preconditions** | A mailbox or database the tester can read. |
| **Test steps** | Not performed. |
| **Test data** | A valid name, email, and message of at least 10 characters. |
| **Expected result** | The message is accepted and stored or emailed. |
| **Actual result** | Not submitted. A successful post would create a live message. |
| **Priority** | P1 |
| **Execution status** | Not Run |
| **Evidence** | — |

### TC-CON-005 — Contact

| Field | Value |
|-------|-------|
| **ID** | TC-CON-005 |
| **Feature** | Contact |
| **Related requirement** | REQ-CON-03 |
| **Preconditions** | Access to the stored messages. |
| **Test steps** | 1. One POST was sent with the honeypot filled and an example.com address. 2. Storage was not inspected. |
| **Test data** | Name QA, email `qa.invalid@example.com`, message “This is a validation probe only.”, website `http://honeypot.example`. |
| **Expected result** | The submission is not stored. |
| **Actual result** | HTTP 200 and “Thank you. The message has been sent.” Storage could not be confirmed. The probe was not repeated. |
| **Priority** | P2 |
| **Execution status** | Blocked |
| **Evidence** | API session, not repeated |

### TC-CLO-001 — Clothing

| Field | Value |
|-------|-------|
| **ID** | TC-CLO-001 |
| **Feature** | Clothing |
| **Related requirement** | REQ-CLO-01 |
| **Preconditions** | Clothing page. |
| **Test steps** | 1. Count `[data-filter]` and `[data-clothing-item]`. |
| **Test data** | Five garment cards. REST taxonomies dynasty, gender, and status. |
| **Expected result** | If the scripted filter is part of the page, the controls are present. |
| **Actual result** | Zero filter controls and zero `data-clothing-item` nodes. Five dialog cards are present. DC-010. |
| **Priority** | P3 |
| **Execution status** | Failed |
| **Evidence** | Clothing DOM and evidence/api/cpt-summary.json |

### TC-RSP-001 — Responsive

| Field | Value |
|-------|-------|
| **ID** | TC-RSP-001 |
| **Feature** | Responsive |
| **Related requirement** | REQ-RSP-01 |
| **Preconditions** | Chromium. Eleven primary pages. |
| **Test steps** | 1. At each required width, measure document scroll width against client width. |
| **Test data** | 320, 375, 390, 430, 768, 1024, 1440. |
| **Expected result** | Delta is at most 1px on every combination. |
| **Actual result** | 77 combinations, every delta 0. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/logs/responsive-matrix.json |

### TC-RSP-002 — Responsive

| Field | Value |
|-------|-------|
| **ID** | TC-RSP-002 |
| **Feature** | Responsive |
| **Related requirement** | REQ-RSP-02 |
| **Preconditions** | Chromium matrix. |
| **Test steps** | 1. Read the computed font size of the first lead or paragraph. |
| **Test data** | Required widths. |
| **Expected result** | At least 14px. |
| **Actual result** | No row was below 14px. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/logs/responsive-matrix.json |

### TC-RSP-003 — Responsive

| Field | Value |
|-------|-------|
| **ID** | TC-RSP-003 |
| **Feature** | Responsive |
| **Related requirement** | REQ-RSP-02 |
| **Preconditions** | Chromium matrix. |
| **Test steps** | 1. Read `.site-footer__bottom` font size. |
| **Test data** | Required widths. |
| **Expected result** | At least 12px. |
| **Actual result** | 10px on every row. Contrast 4.09:1. DC-005. |
| **Priority** | P3 |
| **Execution status** | Failed |
| **Evidence** | evidence/logs/axe.json |

### TC-RSP-004 — Responsive

| Field | Value |
|-------|-------|
| **ID** | TC-RSP-004 |
| **Feature** | Responsive |
| **Related requirement** | REQ-RSP-01 |
| **Preconditions** | Places page, map tiles loaded. |
| **Test steps** | 1. Compare tile boxes with the viewport. 2. Read document delta and overflow. |
| **Test data** | Leaflet tiles on `/landmarks/`. |
| **Expected result** | Tiles may extend inside a clipping container. The page does not gain a horizontal scrollbar. |
| **Actual result** | Some tile boxes cross the viewport edge. Map overflow is `hidden`. Document delta stayed 0. Not filed as a scrollbar defect. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/landmarks-map.png |

### TC-RSP-005 — Responsive

| Field | Value |
|-------|-------|
| **ID** | TC-RSP-005 |
| **Feature** | Responsive |
| **Related requirement** | REQ-RSP-01 |
| **Preconditions** | Firefox 132. Six representative pages. |
| **Test steps** | 1. Repeat the overflow measurement at the seven widths. |
| **Test data** | Home, Language, Culture, Places, Modern, Contact. |
| **Expected result** | No horizontal overflow. |
| **Actual result** | 42 combinations, every delta 0. Mythology, history, clothing, beliefs, and nature were not repeated in Firefox. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/logs/responsive-matrix.json |

### TC-RSP-006 — Responsive

| Field | Value |
|-------|-------|
| **ID** | TC-RSP-006 |
| **Feature** | Responsive |
| **Related requirement** | REQ-RSP-01 |
| **Preconditions** | WebKit 18.2. Same six pages. |
| **Test steps** | 1. Repeat the overflow measurement at the seven widths. |
| **Test data** | Same representative set as Firefox. |
| **Expected result** | No horizontal overflow. |
| **Actual result** | 42 combinations, every delta 0. The five pages named in TC-RSP-005 were not repeated in WebKit. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/logs/responsive-matrix.json |

### TC-XBR-001 — Cross-browser

| Field | Value |
|-------|-------|
| **ID** | TC-XBR-001 |
| **Feature** | Cross-browser |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | Chromium 131. |
| **Test steps** | 1. Run the deep functional session. |
| **Test data** | Primary journeys. |
| **Expected result** | The Chromium session completes the journeys recorded in the individual cases. |
| **Actual result** | Completed across the deep session and a follow-up session after a harness timeout on the stuck Load more button (DC-003). The timeout was a test-script wait, not a separate product failure. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Chromium screenshots in evidence/screenshots/ |

### TC-XBR-002 — Cross-browser

| Field | Value |
|-------|-------|
| **ID** | TC-XBR-002 |
| **Feature** | Cross-browser |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | Firefox 132, headless. |
| **Test steps** | 1. Open the homepage. 2. Read the character. 3. Read Shanghai weather. 4. Click Load more once. 5. Open a mythology dialog. 6. Open the 390px menu. |
| **Test data** | Live site, 8 December 2026. |
| **Expected result** | Each journey returns the same kind of result as Chromium. |
| **Actual result** | Homepage 200. Character 日 / rì / sun / day. Shanghai 9°C Drizzle. Notes 3 then 6. Dialog open. Menu `aria-expanded=true`. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/home-1440-firefox.png |

### TC-XBR-003 — Cross-browser

| Field | Value |
|-------|-------|
| **ID** | TC-XBR-003 |
| **Feature** | Cross-browser |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | WebKit 18.2, headless. |
| **Test steps** | Same six checks as TC-XBR-002. |
| **Test data** | Live site, 8 December 2026. |
| **Expected result** | Each journey returns the same kind of result as Chromium. |
| **Actual result** | Same outcomes as Firefox: 日, Shanghai 9°C Drizzle, notes 3 then 6, dialog open, menu expanded. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/home-1440-webkit.png |

### TC-A11Y-001 — Accessibility

| Field | Value |
|-------|-------|
| **ID** | TC-A11Y-001 |
| **Feature** | Accessibility |
| **Related requirement** | REQ-A11Y-01 |
| **Preconditions** | axe-core 4.10.3 in Chromium. Seven URLs. |
| **Test steps** | 1. Scroll the page. 2. Run axe with the WCAG 2.x A/AA and best-practice tags. |
| **Test data** | Home, Language, Clothing, Places, Modern, Contact, and one unknown URL. |
| **Expected result** | No critical or serious violations in that sample. This is not a WCAG conformance claim. |
| **Actual result** | No critical violations. Serious `color-contrast` on every URL. DC-005. |
| **Priority** | P1 |
| **Execution status** | Failed |
| **Evidence** | evidence/logs/axe.json |

### TC-KEY-001 — Keyboard

| Field | Value |
|-------|-------|
| **ID** | TC-KEY-001 |
| **Feature** | Keyboard |
| **Related requirement** | REQ-KEY-01 |
| **Preconditions** | Homepage, 1440px. |
| **Test steps** | 1. Press Tab once. |
| **Test data** | Focus starts at the document. |
| **Expected result** | Focus lands on the logo link. |
| **Actual result** | Active element was an anchor to `https://arina.vt25.ee/`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/screenshots/focus-logo.png |

### TC-KEY-002 — Keyboard

| Field | Value |
|-------|-------|
| **ID** | TC-KEY-002 |
| **Feature** | Keyboard |
| **Related requirement** | REQ-KEY-01 |
| **Preconditions** | A person walking the full tab order, including the dialog focus return. |
| **Test steps** | Not performed beyond TC-KEY-001 and the dialog keys in TC-DLG-002. |
| **Test data** | All interactive controls. |
| **Expected result** | Every control is reachable and focus returns to the card that opened the dialog. |
| **Actual result** | Not run as a complete pass. |
| **Priority** | P2 |
| **Execution status** | Not Run |
| **Evidence** | — |

### TC-MOT-001 — Motion

| Field | Value |
|-------|-------|
| **ID** | TC-MOT-001 |
| **Feature** | Motion |
| **Related requirement** | REQ-A11Y-01 |
| **Preconditions** | Playwright `reducedMotion: reduce`. |
| **Test steps** | 1. Open `/`. 2. Count `data-reveal` elements with `is-visible` before scrolling. |
| **Test data** | Homepage reveal nodes. |
| **Expected result** | Every reveal node is visible immediately. |
| **Actual result** | Every `data-reveal` node had `is-visible`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Chromium reduced-motion context |

### TC-IMG-001 — Images

| Field | Value |
|-------|-------|
| **ID** | TC-IMG-001 |
| **Feature** | Images |
| **Related requirement** | REQ-IMG-01 |
| **Preconditions** | Primary pages scrolled in Chromium. |
| **Test steps** | 1. Collect `img` elements that have finished loading. 2. Read `naturalWidth`. |
| **Test data** | Images in the eleven primary pages. |
| **Expected result** | No complete image has natural width 0. |
| **Actual result** | None did. Separate HEAD checks are TC-LINK-002. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Chromium DOM sample |

### TC-LINK-001 — Links

| Field | Value |
|-------|-------|
| **ID** | TC-LINK-001 |
| **Feature** | Links |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | Links collected from the twelve saved primary HTML documents, including the sample page. |
| **Test steps** | 1. HEAD each same-host href that is not a fragment. |
| **Test data** | 27 URLs. |
| **Expected result** | HTTP 200. |
| **Actual result** | 27 of 27 returned 200. Sitemap URLs were tested separately and are not in this set. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Link HEAD log from 8 December 2026 |

### TC-LINK-002 — Images

| Field | Value |
|-------|-------|
| **ID** | TC-LINK-002 |
| **Feature** | Images |
| **Related requirement** | REQ-IMG-01 |
| **Preconditions** | Image URLs extracted from the primary pages, including CSS `url()` values. |
| **Test steps** | 1. HEAD each same-host image. |
| **Test data** | 108 unique image URLs. |
| **Expected result** | HTTP 200. |
| **Actual result** | 108 of 108 returned 200, including names with spaces and emoji. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Image HEAD log from 8 December 2026 |

### TC-LINK-003 — Audio

| Field | Value |
|-------|-------|
| **ID** | TC-LINK-003 |
| **Feature** | Audio |
| **Related requirement** | REQ-LANG-01 |
| **Preconditions** | `data-audio` URLs on the Language page. |
| **Test steps** | 1. HEAD each MP3. |
| **Test data** | 21 files under `/assets/audio/mandarin/`. |
| **Expected result** | HTTP 200 and an audio content type. |
| **Actual result** | 21 of 21 returned 200 `audio/mpeg`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Audio HEAD log from 8 December 2026 |

### TC-HTML-001 — HTML

| Field | Value |
|-------|-------|
| **ID** | TC-HTML-001 |
| **Feature** | HTML |
| **Related requirement** | REQ-HTML-01 |
| **Preconditions** | W3C Nu checker reachable. |
| **Test steps** | 1. Validate the homepage with `out=json`. |
| **Test data** | `https://arina.vt25.ee/`. |
| **Expected result** | No errors. |
| **Actual result** | 0 errors, 2 warnings that a section lacks a heading. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/html-validation/home.json |

### TC-HTML-002 — HTML

| Field | Value |
|-------|-------|
| **ID** | TC-HTML-002 |
| **Feature** | HTML |
| **Related requirement** | REQ-HTML-01 |
| **Preconditions** | W3C Nu checker reachable. |
| **Test steps** | 1. Validate `/language/`. |
| **Test data** | Language page. |
| **Expected result** | No errors. |
| **Actual result** | 0 errors, 27 warnings, mostly articles or sections without headings. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/html-validation/language.json |

### TC-HTML-003 — HTML

| Field | Value |
|-------|-------|
| **ID** | TC-HTML-003 |
| **Feature** | HTML |
| **Related requirement** | REQ-HTML-01 |
| **Preconditions** | W3C Nu checker reachable. |
| **Test steps** | 1. Validate `/modern/`. |
| **Test data** | Modern China. |
| **Expected result** | No errors. |
| **Actual result** | 14 errors: `role=button` on `article`, headings inside that role, a skipped heading level, and tabs without a tab panel. DC-006. |
| **Priority** | P2 |
| **Execution status** | Failed |
| **Evidence** | evidence/html-validation/modern.json |

### TC-HTML-004 — HTML

| Field | Value |
|-------|-------|
| **ID** | TC-HTML-004 |
| **Feature** | HTML |
| **Related requirement** | REQ-HTML-01 |
| **Preconditions** | W3C Nu checker reachable. |
| **Test steps** | 1. Validate `/landmarks/`. |
| **Test data** | Places page. |
| **Expected result** | No errors. |
| **Actual result** | 19 errors of the same article-role and heading pattern. DC-006. |
| **Priority** | P2 |
| **Execution status** | Failed |
| **Evidence** | evidence/html-validation/landmarks.json |

### TC-HTML-005 — HTML

| Field | Value |
|-------|-------|
| **ID** | TC-HTML-005 |
| **Feature** | HTML |
| **Related requirement** | REQ-HTML-01 |
| **Preconditions** | W3C Nu checker reachable. |
| **Test steps** | 1. Validate `/contact/`. |
| **Test data** | Contact page. |
| **Expected result** | No errors. |
| **Actual result** | 0 errors and 0 warnings. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/html-validation/contact.json |

### TC-HTML-006 — HTML

| Field | Value |
|-------|-------|
| **ID** | TC-HTML-006 |
| **Feature** | HTML |
| **Related requirement** | REQ-HTML-01 |
| **Preconditions** | W3C Nu checker accepts another document URL. |
| **Test steps** | 1. Submit the not-found URL. |
| **Test data** | `/this-page-does-not-exist/`. |
| **Expected result** | A validator report. |
| **Actual result** | The checker returned HTTP 429. No error count was produced. |
| **Priority** | P3 |
| **Execution status** | Blocked |
| **Evidence** | Validator response on 8 December 2026 |

### TC-LOG-001 — Console

| Field | Value |
|-------|-------|
| **ID** | TC-LOG-001 |
| **Feature** | Console |
| **Related requirement** | REQ-LOG-01 |
| **Preconditions** | Chromium, homepage left open after load. |
| **Test steps** | 1. Open `/`. 2. Wait for the load event and 1.5 seconds. 3. Read console errors. |
| **Test data** | Settled homepage. |
| **Expected result** | No console error. |
| **Actual result** | No console error in that window. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Chromium console listener |

### TC-LOG-002 — Console

| Field | Value |
|-------|-------|
| **ID** | TC-LOG-002 |
| **Feature** | Console |
| **Related requirement** | REQ-LOG-01 |
| **Preconditions** | Firefox, Language page left open after load. |
| **Test steps** | 1. Open `/language/`. 2. Wait 2 seconds. 3. Read console errors. |
| **Test data** | Settled Language page. |
| **Expected result** | No console error. |
| **Actual result** | No console error. Earlier rapid navigation had cancelled font downloads; those were not repeated on this settled page. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | Firefox console listener |

### TC-LOG-003 — Console

| Field | Value |
|-------|-------|
| **ID** | TC-LOG-003 |
| **Feature** | Console |
| **Related requirement** | REQ-LOG-01 |
| **Preconditions** | Every primary page, held open, in all three engines. |
| **Test steps** | Not performed as a complete matrix. |
| **Test data** | All pages and engines. |
| **Expected result** | No console error on any settled page. |
| **Actual result** | Not run beyond TC-LOG-001 and TC-LOG-002. |
| **Priority** | P3 |
| **Execution status** | Not Run |
| **Evidence** | — |

### TC-PERF-001 — Performance

| Field | Value |
|-------|-------|
| **ID** | TC-PERF-001 |
| **Feature** | Performance |
| **Related requirement** | REQ-PERF-01 |
| **Preconditions** | Playwright Chromium, load event reached. |
| **Test steps** | 1. Open four URLs. 2. Read Navigation Timing. |
| **Test data** | `/`, `/language/`, `/modern/`, `/landmarks/`. |
| **Expected result** | HTTP 200 and a load-event timestamp. No performance budget. |
| **Actual result** | All four returned 200. Load events were 210 ms, 221 ms, 284 ms, and 221 ms. These are single runs from this VM. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/logs/navigation-timing.json |

### TC-PERF-002 — Performance

| Field | Value |
|-------|-------|
| **ID** | TC-PERF-002 |
| **Feature** | Performance |
| **Related requirement** | REQ-PERF-01 |
| **Preconditions** | Lighthouse 12.6.0 and a Chromium binary. |
| **Test steps** | 1. Run desktop simulated throttling. 2. Run mobile simulated throttling. |
| **Test data** | Homepage only. One run each. |
| **Expected result** | Reports are produced. Scores are measurements, not a pass against a budget. |
| **Actual result** | Desktop performance 86, accessibility 95, best practices 100, SEO 61. Mobile performance 78, accessibility 95, best practices 100, SEO 61. SEO is explained by DC-011. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/lighthouse/scores.json |

### TC-API-001 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-API-001 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-01 |
| **Preconditions** | The six city coordinates from the Modern China buttons. |
| **Test steps** | 1. GET each city URL. |
| **Test data** | Latitude, longitude, and timezone from the page. |
| **Expected result** | HTTP 200 and a numeric `current.temperature_2m`. |
| **Actual result** | All six returned 200 with the temperatures in API_TESTING.md. UI rounding matched `Math.round`. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/api/weather-cities.json |

### TC-API-002 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-API-002 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-03 |
| **Preconditions** | No query string. |
| **Test steps** | 1. GET `/wp-json/digital-china/v1/weather`. |
| **Test data** | Missing latitude and longitude. |
| **Expected result** | HTTP 400 naming both parameters. |
| **Actual result** | HTTP 400, `rest_missing_callback_param`, params latitude and longitude. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-003 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-API-003 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-03 |
| **Preconditions** | Latitude 999, longitude 10. |
| **Test steps** | 1. GET the weather route with those values. |
| **Test data** | Out-of-range coordinates. |
| **Expected result** | HTTP 400 and an unknown-city error. |
| **Actual result** | HTTP 400, `digital_china_weather_city`, “Unknown city.” |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-004 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-API-004 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-03 |
| **Preconditions** | Non-numeric coordinates. |
| **Test steps** | 1. GET with `latitude=abc&longitude=def`. |
| **Test data** | Non-numeric strings. |
| **Expected result** | A client error, not HTTP 500. |
| **Actual result** | HTTP 400, `digital_china_weather_city`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-005 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-API-005 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-03 |
| **Preconditions** | POST is not a published method. |
| **Test steps** | 1. POST the weather route. |
| **Test data** | Form body with coordinates. |
| **Expected result** | The route does not accept POST. |
| **Actual result** | HTTP 404, `rest_no_route`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-006 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-API-006 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-03 |
| **Preconditions** | Coordinates near Shanghai but not the button values. |
| **Test steps** | 1. GET latitude 31.24 and longitude 121.50. |
| **Test data** | Near-miss point. |
| **Expected result** | Unknown city, because the route is a city allow-list. |
| **Actual result** | HTTP 400, `digital_china_weather_city`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-007 — Weather

| Field | Value |
|-------|-------|
| **ID** | TC-API-007 |
| **Feature** | Weather |
| **Related requirement** | REQ-WTH-03 |
| **Preconditions** | Shanghai coordinates and `timezone=Not/AZone`. |
| **Test steps** | 1. GET that URL. |
| **Test data** | Optional timezone. |
| **Expected result** | The call does not return HTTP 500. A required timezone was not specified by the route schema. |
| **Actual result** | HTTP 200 and timezone `Asia/Shanghai`. Invalid timezone was ignored. Not filed as a defect. |
| **Priority** | P3 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-008 — Fact

| Field | Value |
|-------|-------|
| **ID** | TC-API-008 |
| **Feature** | Fact |
| **Related requirement** | REQ-FACT-01 |
| **Preconditions** | Two GETs on the same date. |
| **Test steps** | 1. GET `/wp-json/digital-china/v1/fact` twice. |
| **Test data** | 8 December 2026. |
| **Expected result** | A stable JSON fact with date, index, total, and text fields. |
| **Actual result** | Both calls returned index 11 of 12, title “Confucius and the exams”. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-009 — Fact

| Field | Value |
|-------|-------|
| **ID** | TC-API-009 |
| **Feature** | Fact |
| **Related requirement** | REQ-FACT-01 |
| **Preconditions** | POST is not published. |
| **Test steps** | 1. POST `/wp-json/digital-china/v1/fact`. |
| **Test data** | Empty form body. |
| **Expected result** | No POST route. |
| **Actual result** | HTTP 404, `rest_no_route`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-010 — Characters

| Field | Value |
|-------|-------|
| **ID** | TC-API-010 |
| **Feature** | Characters |
| **Related requirement** | REQ-CHAR-01 |
| **Preconditions** | `characters.json` is public. |
| **Test steps** | 1. GET the file. 2. Check fields and duplicates. |
| **Test data** | 70 records. |
| **Expected result** | Every record has the six text fields and hanzi values are unique. |
| **Actual result** | 70 records, no empty required fields, no duplicate hanzi. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/api/characters-slim.json |

### TC-API-011 — Map data

| Field | Value |
|-------|-------|
| **ID** | TC-API-011 |
| **Feature** | Map data |
| **Related requirement** | REQ-MAP-01 |
| **Preconditions** | `china.geo.json` is public. |
| **Test steps** | 1. GET the file. 2. Read the GeoJSON type. |
| **Test data** | Theme data URL. |
| **Expected result** | A FeatureCollection. |
| **Actual result** | HTTP 200, one MultiPolygon feature, 5543 bytes. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/api/geo-summary.json |

### TC-API-012 — Custom post types

| Field | Value |
|-------|-------|
| **ID** | TC-API-012 |
| **Feature** | Custom post types |
| **Related requirement** | REQ-CPT-01 |
| **Preconditions** | Collections are public. |
| **Test steps** | 1. GET each custom collection with `_fields` limited to identity. |
| **Test data** | era, figure, landmark, nature_place, clothing. |
| **Expected result** | HTTP 200 and totals 8, 8, 6, 4, and 5. |
| **Actual result** | Those totals matched `X-WP-Total`. Singular HTML samples are TC-CPT-001. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/api/cpt-summary.json |

### TC-API-013 — Taxonomies

| Field | Value |
|-------|-------|
| **ID** | TC-API-013 |
| **Feature** | Taxonomies |
| **Related requirement** | REQ-CLO-01 |
| **Preconditions** | Taxonomy routes are public. |
| **Test steps** | 1. GET dynasty, garment_gender, garment_status, figure_type, and region. |
| **Test data** | `per_page=100`. |
| **Expected result** | HTTP 200 and a list of terms. |
| **Actual result** | Terms listed in API_TESTING.md. Beast has count 0. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-014 — Load more API

| Field | Value |
|-------|-------|
| **ID** | TC-API-014 |
| **Feature** | Load more API |
| **Related requirement** | REQ-AJAX-01 |
| **Preconditions** | A fresh nonce from the Culture page. The nonce is not published. |
| **Test steps** | 1. POST pages 2, 3, and 4. |
| **Test data** | `digital_china_load_facts`. |
| **Expected result** | Page 4 is the last page and items have title and text. |
| **Actual result** | Pages 2 and 3 had `has_more` true and 3 items. Page 4 had 3 items, `has_more` false, and the end message. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | evidence/api/ajax-pages.json |

### TC-API-015 — Load more API

| Field | Value |
|-------|-------|
| **ID** | TC-API-015 |
| **Feature** | Load more API |
| **Related requirement** | REQ-AJAX-03 |
| **Preconditions** | Same nonce. |
| **Test steps** | 1. POST `page=0`. |
| **Test data** | Page 0. |
| **Expected result** | The page is rejected. |
| **Actual result** | HTTP 400, success false, “The requested page is not valid.” |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | evidence/api/ajax-pages.json |

### TC-API-016 — Load more API

| Field | Value |
|-------|-------|
| **ID** | TC-API-016 |
| **Feature** | Load more API |
| **Related requirement** | REQ-AJAX-03 |
| **Preconditions** | Same nonce. |
| **Test steps** | 1. POST `page=99`. |
| **Test data** | Page past the end. |
| **Expected result** | An empty list and the end message, not an HTTP 500. |
| **Actual result** | HTTP 200, success true, 0 items, `has_more` false, `pages` 4. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-017 — Load more API

| Field | Value |
|-------|-------|
| **ID** | TC-API-017 |
| **Feature** | Load more API |
| **Related requirement** | REQ-AJAX-03 |
| **Preconditions** | Same nonce. |
| **Test steps** | 1. POST `page=-1`. |
| **Test data** | Negative page. |
| **Expected result** | The same rejection as page 0. |
| **Actual result** | HTTP 200, success true, returned page 1, and the first three notes. DC-007. |
| **Priority** | P3 |
| **Execution status** | Failed |
| **Evidence** | evidence/api/ajax-pages.json |

### TC-API-018 — Load more API

| Field | Value |
|-------|-------|
| **ID** | TC-API-018 |
| **Feature** | Load more API |
| **Related requirement** | REQ-AJAX-03 |
| **Preconditions** | No valid nonce. |
| **Test steps** | 1. POST page 2 with a bad nonce. 2. POST page 2 with no nonce. |
| **Test data** | Bad nonce and missing nonce. |
| **Expected result** | Both are rejected. |
| **Actual result** | Both returned HTTP 403 and the body `-1`. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-019 — Contact API

| Field | Value |
|-------|-------|
| **ID** | TC-API-019 |
| **Feature** | Contact API |
| **Related requirement** | REQ-CON-01 |
| **Preconditions** | Invalid bodies only. |
| **Test steps** | 1. POST an empty body, a bad email, and a short message. |
| **Test data** | See TC-CON-001 to TC-CON-003. |
| **Expected result** | Each is rejected with a specific sentence. |
| **Actual result** | HTTP 400 for all three, with the sentences recorded in those UI cases. |
| **Priority** | P1 |
| **Execution status** | Passed |
| **Evidence** | Contact API session |

### TC-API-020 — Contact API

| Field | Value |
|-------|-------|
| **ID** | TC-API-020 |
| **Feature** | Contact API |
| **Related requirement** | REQ-CON-01 |
| **Preconditions** | A bad contact nonce. |
| **Test steps** | 1. POST the contact action with a bad nonce. |
| **Test data** | Invalid nonce. |
| **Expected result** | Rejected before a message is accepted. |
| **Actual result** | HTTP 403, body `-1`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-021 — REST

| Field | Value |
|-------|-------|
| **ID** | TC-API-021 |
| **Feature** | REST |
| **Related requirement** | REQ-CPT-01 |
| **Preconditions** | Unknown type name. |
| **Test steps** | 1. GET `/wp-json/wp/v2/not_a_type`. |
| **Test data** | Unknown collection. |
| **Expected result** | HTTP 404. |
| **Actual result** | HTTP 404, `rest_no_route`. |
| **Priority** | P2 |
| **Execution status** | Passed |
| **Evidence** | API session |

### TC-API-022 — oEmbed

| Field | Value |
|-------|-------|
| **ID** | TC-API-022 |
| **Feature** | oEmbed |
| **Related requirement** | REQ-PAGE-01 |
| **Preconditions** | Homepage URL. |
| **Test steps** | 1. GET the oEmbed endpoint for the homepage. |
| **Test data** | `/wp-json/oembed/1.0/embed`. |
| **Expected result** | HTTP 200 and a title. |
| **Actual result** | HTTP 200, provider Digital China, title Home. The embed secret was not stored. |
| **Priority** | P3 |
| **Execution status** | Passed |
| **Evidence** | API session |
