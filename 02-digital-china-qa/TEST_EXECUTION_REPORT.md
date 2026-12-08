# Test Execution Report — Digital China

**Author:** Arina Safronova  
**Site:** https://arina.vt25.ee/  
**WordPress:** 7.1.5  
**Theme assets:** `digital-china` `ver=1.8.7`  
**Execution date:** 8 December 2026 (Europe/Tallinn)  
**Window:** about 15:24–15:52 Europe/Tallinn for the exploratory session, then the Playwright spec rerun in the same afternoon  

---

## 1. Environment

| Item | Value |
|------|-------|
| Host | Linux cloud VM |
| Node.js | 22.23.4 |
| Playwright | 1.49.1 |
| Chromium | 131.0.6778.33, headless |
| Firefox | 132.0, headless |
| WebKit | 18.2, headless |
| axe-core | 4.10.3 |
| Lighthouse | 12.6.0 |
| HTML checker | W3C Nu, JSON output |
| Page timezone | Europe/Tallinn |

These are automated browser engines. They are not physical devices and they are not a statement about Safari on iOS or Chrome on a phone.

## 2. Case statistics

Source: [TEST_CASES.md](./TEST_CASES.md). Each case was compared with a result from this session. Cases were not marked Passed from a plan or from a partial check.

| Status | Cases |
|--------|------:|
| Passed | 68 |
| Failed | 13 |
| Blocked | 2 |
| Not Run | 3 |
| **Documented** | **86** |

81 cases produced a pass or a fail. 2 were blocked after an attempt that could not be finished (honeypot storage, and the W3C checker’s HTTP 429). 3 were not run. 83 cases were attempted if Blocked is counted as an attempt.

The 13 failures are product findings, not harness crashes. They map to the bug reports below. Several failures share one defect, so there are fewer defects than failed cases.

## 3. Defects by severity

| Severity | IDs | Topic |
|----------|-----|-------|
| Major | [DC-001](./BUG_REPORTS.md) | Sitemap URLs return HTTP 404 HTML containing the Hello World post |
| Major | [DC-003](./BUG_REPORTS.md) | After the culture archive ends, Load more stays visible and reads “LOADING…” |
| Major | [DC-005](./BUG_REPORTS.md) | Footer text, journey labels, and small meta text fail the contrast ratios axe-core applied |
| Minor | [DC-002](./BUG_REPORTS.md) | Sample Page and Hello World are still public |
| Minor | [DC-004](./BUG_REPORTS.md) | A failed Load more shows “Failed to fetch” |
| Minor | [DC-006](./BUG_REPORTS.md) | Nu errors for `role="button"` on `article`, heading order, and weather tabs |
| Minor | [DC-007](./BUG_REPORTS.md) | Facts `page=-1` returns page 1 |
| Minor | [DC-008](./BUG_REPORTS.md) | Chapter navigation stays behind the menu button through 1440px |
| Minor | [DC-009](./BUG_REPORTS.md) | An ordinary 404 has no `h1` |
| Info | [DC-010](./BUG_REPORTS.md) | Clothing filter markup is absent while the script and taxonomies exist |
| Info | [DC-011](./BUG_REPORTS.md) | `noindex, nofollow` and no meta description. This may be intentional |

No Critical or Blocker defect was filed. The main journeys still complete.

## 4. What passed

- All 11 primary URLs returned HTTP 200 with one `h1`.
- The nine-chapter order and the current-chapter marker.
- Ordinary unknown URLs show “Nothing found.”
- One singular page for each custom post type.
- Character of the day for 8 December 2026 was 日 (`rì`, sun / day), matching the calendar index in Europe/Tallinn.
- Another character, and the return to today’s character.
- The missing-voice sentence in this Chromium, and `shan.mp3` playback (HTTP 206).
- All six weather cities, and the weather error state when the request was aborted in the browser.
- Load more grew the culture list from 3 notes to 12, with the end message. The button defect is separate.
- Dialogs opened from a click and from the keyboard, and closed with Escape and the close button.
- The Places map rendered with markers and a clipped tile layer. No document-level horizontal scroll.
- Contact rejected an empty name, a bad email, and a short message.
- No horizontal overflow on 77 Chromium page/width rows, 42 Firefox rows, and 42 WebKit rows, at the seven required widths.
- 27 internal links, 108 images, and 21 audio files returned HTTP 200.
- Home, Language, and Contact had zero Nu errors. Contact had zero warnings.
- Settled Chromium homepage and settled Firefox Language page had no console error.
- Reduced motion revealed homepage content without scrolling.

Firefox and WebKit also completed the homepage, the character, Shanghai weather, one Load more click, a mythology dialog, and the 390px menu during the exploratory session.

## 5. Cross-browser

| Check | Chromium 131 | Firefox 132 | WebKit 18.2 |
|-------|--------------|-------------|-------------|
| Homepage 200 and nine links | Passed | Passed | Passed |
| Character 日 on 8 December 2026 | Passed | Passed | Passed |
| Shanghai temperature is an integer | Passed | Passed | Passed |
| Load more increases the note count | Passed | Passed | Passed |
| Mythology dialog and Escape | Passed | Passed | Passed in the exploratory session |
| 390px menu opens | Passed | Passed | Passed |
| No horizontal scroll at 320 and 1440 on the homepage | Passed | Passed | Passed |
| Full seven-width matrix | 11 pages | 6 pages | 6 pages |

The exploratory WebKit dialog check passed. A later spec run timed out once while opening `/mythology/` in WebKit within 30 seconds. The navigation timeout was then raised to 60 seconds. That single timeout is not recorded as a product defect.

## 6. Responsive

No required width produced a horizontal scrollbar in the combinations that were measured. Body copy stayed at least 14px. Footer meta text is 10px. The menu button is the navigation at every required width, including 1440px. A supplemental 1600px width shows the chapter list without the button. Detail: [RESPONSIVE_TESTING.md](./RESPONSIVE_TESTING.md).

## 7. API

The weather allow-list, the daily fact, `characters.json`, the GeoJSON, five custom post types, the facts pages, and contact validation matched the notes in [API_TESTING.md](./API_TESTING.md). The negative page number is DC-007. Unknown coordinates return HTTP 400 rather than proxying an arbitrary forecast.

## 8. Performance

| Profile | Performance | Accessibility | Best practices | SEO |
|---------|-------------|-----------------|----------------|-----|
| Desktop, simulated, 15:43 Europe/Tallinn | 86 | 95 | 100 | 61 |
| Mobile, simulated, 15:45 Europe/Tallinn | 78 | 95 | 100 | 61 |

Desktop Largest Contentful Paint was 1.7 s. Mobile, with simulated slowdown, was 4.0 s. Total Blocking Time was 0 ms in both single runs. These are not a field sample. SEO 61 is the `noindex` tag and the missing meta description. Detail: [PERFORMANCE_TESTING.md](./PERFORMANCE_TESTING.md).

## 9. Accessibility

axe-core found no critical issues and found serious contrast issues on all seven URLs. Keyboard coverage is the first Tab stop, Enter on a clothing card, and Escape. That is not a full keyboard or screen-reader audit, and it is not a WCAG conformance claim. Detail: [ACCESSIBILITY_TESTING.md](./ACCESSIBILITY_TESTING.md).

## 10. Playwright spec

[tests/digital-china.spec.js](./tests/digital-china.spec.js) repeats a subset on the live site: homepage structure, character shape, Shanghai weather shape, one Load more click, the dialog, the 390px menu, homepage overflow at 320 and 1440, empty contact, and two weather API errors. Three tests are marked expected failures for DC-001, DC-003, and DC-007, and they run in Chromium only so the suite does not triple those requests.

The first complete spec run, with a 30 second navigation limit, finished as 26 passed, 12 skipped, and 1 failed. The failure was the WebKit mythology navigation timeout described above.

After the navigation timeout was raised to 60 seconds, the same command was run again on 8 December 2026. Playwright reported **27 passed and 12 skipped**, with no unexpected failure. The 12 skips are the Chromium-only checks and the three expected-defect tests, each skipped in Firefox and WebKit. The three expected-defect tests ran in Chromium and are inside the passed count because the live site still fails them in the way the markers describe.

## 11. Remaining risk

- DC-001 gives crawlers and visitors the wrong document at the sitemap URL.
- DC-003 leaves a busy control on the culture page after the content has loaded correctly.
- DC-005 affects footer text and the red journey labels on every sampled page.
- Contact delivery and honeypot storage are unverified.
- Firefox and WebKit did not repeat five chapter pages at seven widths.
- Empty alt text was counted, not judged.
- Physical devices and screen readers were not used.
- Lighthouse numbers are one run each.
- `noindex` may be hiding the site from search on purpose.

## 12. Evidence

Screenshots, API extracts, the axe log, the responsive matrix, Navigation Timing, HTML validation JSON, and the Lighthouse HTML reports are under [evidence/](./evidence/). AJAX nonces and the oEmbed secret are not included.
