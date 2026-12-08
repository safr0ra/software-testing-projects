# Accessibility Testing — Digital China

**Date:** 8 December 2026 (Europe/Tallinn)  
**Tools:** axe-core 4.10.3 inside Playwright Chromium; W3C Nu checker; keyboard checks in Chromium  
**Not done:** NVDA, JAWS, VoiceOver, TalkBack, or a full manual WCAG audit  

This document does not say the site conforms to WCAG. It lists the checks that were run and what they returned.

axe results: [evidence/logs/axe.json](./evidence/logs/axe.json)

---

## 1. axe-core sample

Rules were limited to the tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, and `best-practice`. Pages were scrolled before the run so reveal-on-scroll content was in the DOM’s visible set as far as the script could scroll.

| URL | Serious | Moderate | Minor |
|-----|---------|----------|-------|
| `/` | `color-contrast` (2) | — | — |
| `/language/` | `color-contrast` (2) | `region` (1) | — |
| `/clothing/` | `color-contrast` (2) | `heading-order` (1), `region` (1) | `aria-allowed-role` (5) |
| `/landmarks/` | `color-contrast` (2) | `heading-order` (1), `region` (1) | `aria-allowed-role` (6) |
| `/modern/` | `color-contrast` (5) | `heading-order` (1), `region` (1) | `aria-allowed-role` (4) |
| `/contact/` | `color-contrast` (3) | `region` (1) | — |
| `/this-page-does-not-exist-qa/` | `color-contrast` (4) | `page-has-heading-one` (1) | — |

No critical violations were reported. Serious violations were all `color-contrast`. Measured ratios are in [DC-005](./BUG_REPORTS.md).

Other rules, with the meaning limited to what axe reported:

| Rule | Impact | Where | What was flagged |
|------|--------|-------|------------------|
| `aria-allowed-role` | minor | Clothing, Places, Modern | `role="button"` on `article` |
| `heading-order` | moderate | Those card pages | An `h3` follows an `h1` |
| `region` | moderate | Chapter and contact heroes | `.hero-inner__content` is outside a landmark |
| `page-has-heading-one` | moderate | Not-found page | No `h1` ([DC-009](./BUG_REPORTS.md)) |

`incomplete` results included further `color-contrast` nodes axe could not decide, and `link-in-text-block` on Places. Incomplete is not a failure.

Lighthouse’s accessibility score was 95 on both homepage runs. That score uses its own audit set and is recorded in [PERFORMANCE_TESTING.md](./PERFORMANCE_TESTING.md). It is not added to the axe counts above.

## 2. Keyboard

| Check | Result |
|-------|--------|
| First Tab on the homepage | Focus moved to the logo link (`https://arina.vt25.ee/`). Screenshot: [evidence/screenshots/focus-logo.png](./evidence/screenshots/focus-logo.png) |
| Enter on the first Clothing card | The dialog opened on “Shenyi / 深衣”. Screenshot: [evidence/screenshots/dialog-clothing.png](./evidence/screenshots/dialog-clothing.png) |
| Escape on a mythology dialog | The native dialog closed |
| Close button | The dialog closed |
| Menu button at 390px and 1440px | `aria-expanded` toggled, and a chapter link closed the overlay |
| Full tab order of every page | Not Run |
| Focus return after the dialog | Not Run. Escape closed the dialog; the next focused element was not recorded |
| Visible focus ring | The logo’s computed outline was recorded in the keyboard case. A site-wide focus-style review was not done |

The menu button has `aria-label="Open navigation"` and `aria-controls="main-navigation"`. The navigation has `aria-label="Main navigation"`. Vocabulary buttons have `aria-label` values such as “Play pronunciation of 山”. The character “Hear pronunciation” control is a named button.

`prefers-reduced-motion: reduce` was emulated in Playwright. Every `data-reveal` element on the homepage received `is-visible` without scrolling. That matches the branch in `main.js`.

## 3. Language, landmarks, and names

| Check | Result |
|-------|--------|
| `html lang` | `en-US` on the sampled pages. The pages also contain Chinese. A language-of-parts review for each Chinese phrase was Not Run. |
| Landmarks | `header`, `main`, `footer`, and labelled `nav` elements are present on the primary pages |
| Skip link | No “skip to content” link was found. “Back to top” points at `#main` |
| Dialog | Uses the native `<dialog>` element and `showModal` when the browser provides it |
| Images | Every `img` in the 11-page DOM sample had an `alt` attribute. None were missing the attribute. 186 of those attributes were empty. axe did not report `image-alt`. Empty alt is valid for decorative images. This session did not decide, image by image, which photographs need a description. That judgment is Not Run |
| Map | The Places page includes a visible text description under the map. A screen-reader pass of the Leaflet controls was Not Run |

## 4. HTML validation

Validator: W3C Nu, `out=json`, 8 December 2026. The not-found URL was not validated because the validator returned HTTP 429.

| Page | Errors | Warnings | Case |
|------|--------|----------|------|
| Home | 0 | 2, section lacks heading | Passed for errors |
| Language | 0 | 27, mostly articles and sections without headings | Passed for errors |
| Modern China | 14 | 3 | Failed. [DC-006](./BUG_REPORTS.md) |
| Places | 19 | 4 | Failed. [DC-006](./BUG_REPORTS.md) |
| Contact | 0 | 0 | Passed |
| Not-found page | — | — | Blocked, validator HTTP 429 |

Files: [evidence/html-validation/](./evidence/html-validation/)

Warnings on Home and Language are real validator messages. They were not promoted to a defect on their own, because the checker classifies them as warnings and the pages had zero errors. They remain visible in the JSON.

## 5. Speech and audio

| Check | Result |
|-------|--------|
| Character pronunciation in this Chromium | `speechSynthesis` exists, zero voices are installed, and the page shows “A Chinese voice (zh-CN) is not installed. The browser may stay silent or use a fallback.” |
| Vocabulary audio | The first button (“Play pronunciation of 山”) requested `shan.mp3`, received HTTP 206 `audio/mpeg`, and took the playing class. No error status was shown. The player is `new Audio()`, so it is not an element in the document. |
| Physical speakers and a Chinese voice | Not Run |

The missing voice is a property of this headless browser, not proof that a visitor’s laptop has no Chinese voice.
