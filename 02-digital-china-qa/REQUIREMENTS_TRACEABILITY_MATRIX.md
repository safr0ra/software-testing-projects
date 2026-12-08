# Requirements Traceability Matrix — Digital China

**Date:** 8 December 2026 (Europe/Tallinn)

The IDs below were inferred from the live site. They are not a signed specification. “Covered” means at least one executed case touches the behavior. A Passed case does not extend to a part of the requirement that was Not Run or Blocked.

| ID | Inferred behavior | Cases | Execution note |
|----|-------------------|-------|----------------|
| REQ-PAGE-01 | Home, nine chapters, and Contact return 200 and one `h1` | TC-PAGE-001, TC-PAGE-002 | Passed |
| REQ-NAV-01 | Primary navigation lists the nine chapters in order | TC-NAV-001 | Passed |
| REQ-NAV-02 | The open chapter is marked current | TC-NAV-002 | Passed |
| REQ-NAV-03 | Home continues to Language | TC-NAV-003 | Passed |
| REQ-NAV-04 | The menu button opens and closes the overlay | TC-NAV-007, TC-NAV-008 | Passed. The 1540px breakpoint is a separate usability defect, DC-008, case TC-NAV-009 |
| REQ-404-01 | Unknown URLs show a not-found state | TC-NAV-004 | Passed for an ordinary unknown URL. Sitemap URLs fail this expectation: TC-NAV-005, TC-NAV-006, DC-001 |
| REQ-CPT-01 | Era, figure, landmark, nature place, and clothing singular URLs render | TC-CPT-001 | Passed for one URL of each type, not for every item |
| REQ-CHAR-01 | Character of the day loads from `characters.json` using the calendar index | TC-CHAR-001, TC-CHAR-002, TC-CHAR-003 | Passed on 8 December 2026, timezone Europe/Tallinn |
| REQ-FACT-01 | The public fact endpoint returns one stable fact for the date | TC-API-008, TC-API-009 | Passed. Two GETs matched. POST is not a route |
| REQ-CHAR-02 | A missing character file shows an error | TC-CHAR-005 | Passed by aborting the request in the browser |
| REQ-CHAR-03 | Pronunciation handles a missing Chinese voice | TC-CHAR-004 | Passed in this headless Chromium, which has no voices. A device with a `zh-CN` voice was Not Run |
| REQ-LANG-01 | Vocabulary audio plays | TC-LANG-001 | Passed for `shan.mp3` (HTTP 206, playing state). The other 20 files were checked with HTTP HEAD only (TC-LINK-003) |
| REQ-WTH-01 | Six cities show a numeric observation | TC-WTH-001, TC-API-001 | Passed for the values recorded on 8 December 2026 |
| REQ-WTH-02 | A failed weather request shows the error state | TC-WTH-002 | Passed by aborting the request in the browser |
| REQ-WTH-03 | The weather API rejects missing or unknown coordinates | TC-API-002, TC-API-003, TC-API-004, TC-API-006 | Passed |
| REQ-AJAX-01 | Load more appends notes and reaches the end message | TC-AJAX-001, TC-AJAX-002, TC-API-014 | Passed for the notes and the end message. The button state fails: TC-AJAX-004, DC-003 |
| REQ-AJAX-02 | A failed load shows the theme’s error sentence and restores the button | TC-AJAX-003 | Failed. The button is restored, but the text is “Failed to fetch” (DC-004) |
| REQ-AJAX-03 | Invalid pages and bad nonces are rejected | TC-API-015, TC-API-016, TC-API-017, TC-API-018 | Page 0, page 99, and a bad nonce behaved as stated. Page `-1` did not (DC-007) |
| REQ-DLG-01 | Topic cards open a dialog that Escape and the close button dismiss | TC-DLG-001, TC-DLG-002, TC-DLG-003 | Passed for mythology click, clothing keyboard, and the close button |
| REQ-MAP-01 | Places shows a Leaflet map and markers | TC-MAP-001 | Passed. Marker keyboard access was Not Run |
| REQ-CON-01 | Contact rejects an empty name, a bad email, and a short message | TC-CON-001, TC-CON-002, TC-CON-003, TC-API-019 | Passed |
| REQ-CON-02 | A valid message is delivered | TC-CON-004 | Not Run |
| REQ-CON-03 | A honeypot submission is not stored | TC-CON-005 | Blocked. The HTTP success sentence was observed once; storage was not visible |
| REQ-CLO-01 | Clothing filters are available if the script’s filter feature is in the product | TC-CLO-001 | Failed as absent UI (DC-010, Info). No on-page promise of a filter was found |
| REQ-RSP-01 | No horizontal page scroll at the seven widths | TC-RSP-001, TC-RSP-005, TC-RSP-006 | Passed for the page/engine combinations in the matrix. Five chapter pages were Chromium-only |
| REQ-RSP-02 | Body text stays readable on small screens | TC-RSP-002, TC-RSP-003 | Body copy passed at 14px or more. Footer meta text is 10px and fails contrast |
| REQ-A11Y-01 | Serious axe-core issues are absent on the sample | TC-A11Y-001 | Failed on color contrast. Not a WCAG certificate |
| REQ-KEY-01 | The first keyboard stop and dialog keys work | TC-KEY-001, TC-DLG-002 | Passed for those two checks. Full tab order is TC-KEY-002, Not Run |
| REQ-IMG-01 | Images and audio files resolve, and images that load have a natural size | TC-IMG-001, TC-LINK-002, TC-LINK-003 | Passed |
| REQ-HTML-01 | Sampled pages have no Nu errors | TC-HTML-001, TC-HTML-002, TC-HTML-003, TC-HTML-004, TC-HTML-005 | Home, Language, and Contact passed. Modern and Places failed. The not-found URL was Blocked (TC-HTML-006) |
| REQ-PERF-01 | Performance is measured and the method is stated | TC-PERF-001, TC-PERF-002 | Passed as measurements. No numeric budget was set |
| REQ-LOG-01 | A settled page has no console error | TC-LOG-001, TC-LOG-002 | Passed for the Chromium homepage and the Firefox Language page. A full cross-page console review is Not Run (TC-LOG-003) |
| REQ-SEO-01 | Indexing metadata | TC-PERF-002, DC-011 | Observed `noindex, nofollow` and no meta description. Not scored as a functional failure |

## Coverage gaps

These are not marked Passed:

- Physical devices and real mobile browsers
- Screen readers
- Delivery of a valid contact message
- Storage of the honeypot probe
- Every custom-post singular URL (one sample per type was opened)
- Firefox and WebKit on mythology, history, clothing, beliefs, and nature
- HTML validation of the not-found page
- Whether each empty `alt` is decorative
- A Chinese speech voice on a machine that has one
