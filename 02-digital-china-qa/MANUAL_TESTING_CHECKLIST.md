# Manual Testing Checklist — Digital China

**Date written:** 8 December 2026 (Europe/Tallinn)  
**Use:** Checks that this session did not finish, or that need a person, a device, or access this environment does not have.

Status in this column is the state after the automated session, not a guess about what a later manual pass will find.

| ID | Check | Why it is still open | Status |
|----|-------|----------------------|--------|
| M-01 | Read the site on a physical iPhone, width about 390px, in Safari | Playwright WebKit is an engine, not iOS Safari | Not Run |
| M-02 | Read the site on a physical Android phone in Chrome | No device was available | Not Run |
| M-03 | Walk the full tab order on Home, Language, Culture, Places, and Contact, including focus return after closing a dialog | Only the first Tab stop, Enter on a clothing card, and Escape were executed (TC-KEY-001, TC-DLG-001, TC-DLG-002) | Not Run |
| M-04 | Listen to the character of the day with a Chinese voice installed | This headless Chromium has no voices. The fallback sentence was verified (TC-CHAR-004) | Not Run |
| M-05 | Listen to several vocabulary recordings on speakers | `shan.mp3` started in Chromium. The other files returned HTTP 200. A listening pass was not done | Not Run |
| M-06 | Submit a real contact message and confirm it arrives | A successful post would create a live message. Invalid cases were tested | Not Run |
| M-07 | Confirm whether the honeypot probe was stored | The public response was a success sentence. The mailbox and database were not visible. Do not send another probe | Blocked |
| M-08 | Turn on VoiceOver or NVDA and read a chapter, the map, and a dialog | No assistive-technology pass was run | Not Run |
| M-09 | Decide which empty `alt` attributes are decorative | 186 empty alt attributes were counted. axe-core did not flag missing alt attributes | Not Run |
| M-10 | Hold every primary page open in Firefox and WebKit and read the console | Only a settled Chromium homepage and a settled Firefox Language page were checked | Not Run |
| M-11 | Repeat the viewport matrix for mythology, history, clothing, beliefs, and nature in Firefox and WebKit | Those five pages were measured in Chromium only | Not Run |
| M-12 | Re-run the W3C checker on the not-found URL | The checker returned HTTP 429 during this session | Blocked |
| M-13 | Confirm with the site owner whether `noindex, nofollow` is intentional | The tag is present on Home, Language, and Contact. Lighthouse SEO is 61 because of it | Not Run |
| M-14 | Open a Leaflet marker and the matching place card with the keyboard only | The map rendered and markers were counted. Keyboard use of the markers was not tested | Not Run |
| M-15 | Print a chapter and check that the dialog and menu do not cover the article | Print CSS was not executed | Not Run |

When a row is completed later, record the date, the browser or device, and the result in [TEST_EXECUTION_REPORT.md](./TEST_EXECUTION_REPORT.md). Do not mark the related requirement Passed until that record exists.
