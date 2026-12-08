# Digital China — Software Testing and QA Case Study

**Author:** Arina Safronova  
**Subject:** Digital China, a public WordPress site  
**Live site:** https://arina.vt25.ee/  
**Case-study date:** 8 December 2026 (Europe/Tallinn)  
**Theme assets observed:** `digital-china` `ver=1.8.7`  
**WordPress observed:** 7.1.5 (`meta generator`)

This folder is a QA portfolio package. It records non-destructive testing of the live site. It does not change the WordPress theme, configuration, or database.

---

## 1. Project overview

Digital China is an editorial website about Chinese civilization, culture, nature, and modern life. A custom theme presents nine chapters in a fixed order, plus a contact page. Content is stored in WordPress pages and custom post types. Several features load after the first paint: a character of the day, city weather, an archive of notes, a Leaflet map, pronunciation audio, and topic dialogs.

| Item | Value |
|------|-------|
| Live site | https://arina.vt25.ee/ |
| This package | https://github.com/safr0ra/software-testing-projects/tree/feature/digital-china-qa/02-digital-china-qa |
| Host | Apache / ZoneOS, LiteSpeed Cache 7.9.1 |
| Language of the UI | English, with Chinese headings and examples |

## 2. Testing objectives

1. Describe the site from the published pages and public endpoints, then test that behavior.
2. Cover functional, negative, navigation, responsive, cross-browser, API, accessibility, and performance checks that can be done without changing the site.
3. Record Passed, Failed, Blocked, and Not Run separately.
4. Keep evidence free of session nonces and other secrets.
5. Avoid a WCAG conformance claim. Accessibility results are limited to the checks that were actually run.

## 3. What the site does

| Area | What a visitor can do |
|------|------------------------|
| Home | Read the introduction and open any of the nine chapters |
| Language | Read tone and character material, play vocabulary audio, and view the character of the day |
| Mythology, history, clothing, beliefs, nature, modern | Open topic cards in a dialog |
| Culture | Read the topic cards and load further notes without a full page reload |
| Places | Read landmark cards and use an OpenStreetMap / Leaflet map |
| Modern China | Read topic cards and switch live weather between six cities |
| Contact | Submit a message. Validation was tested. A successful delivery was not |
| Singular content | Open era, figure, landmark, nature-place, and garment URLs produced by custom post types |

Public integrations:

- Google Fonts: Cormorant Garamond, Manrope, Noto Sans SC
- WordPress REST API, including the `digital-china/v1` namespace
- Open-Meteo, reached through `GET /wp-json/digital-china/v1/weather` (the browser does not call Open-Meteo directly)
- Leaflet 1.9.4 from unpkg, with OpenStreetMap tiles
- Local JSON: `characters.json` and `china.geo.json`
- `admin-ajax.php` actions `digital_china_load_facts` and `digital_china_contact`
- Browser `speechSynthesis` for the character of the day, and HTML audio for vocabulary

## 4. Technologies and tools

| Layer | Tool |
|-------|------|
| Browser automation | Playwright 1.49.1, headless Chromium 131.0.6778.33, Firefox 132.0, WebKit 18.2 |
| Accessibility engine | axe-core 4.10.3, rules tagged WCAG 2.x A/AA and best practice |
| HTML check | W3C Nu validator (`validator.w3.org`), JSON output |
| Performance | Lighthouse 12.6.0, one desktop run and one mobile run |
| API checks | HTTP GET and the same POST actions the theme already sends |
| Runtime | Node.js 22.23.4 on Linux |

These browsers are Playwright’s automated engines. They are not physical phones, tablets, or branded consumer installs. Lighthouse’s mobile run uses simulated throttling and an emulated phone profile.

## 5. Package contents

| File | Purpose |
|------|---------|
| [README.md](./README.md) | This overview |
| [TEST_PLAN.md](./TEST_PLAN.md) | Scope, environments, risks, entry and exit criteria |
| [TEST_CASES.md](./TEST_CASES.md) | Cases with steps, data, and execution status |
| [BUG_REPORTS.md](./BUG_REPORTS.md) | Confirmed defects |
| [API_TESTING.md](./API_TESTING.md) | Endpoints, codes, and JSON checks |
| [RESPONSIVE_TESTING.md](./RESPONSIVE_TESTING.md) | Viewport matrix |
| [PERFORMANCE_TESTING.md](./PERFORMANCE_TESTING.md) | Timings and Lighthouse |
| [ACCESSIBILITY_TESTING.md](./ACCESSIBILITY_TESTING.md) | axe-core, keyboard, and HTML findings |
| [REQUIREMENTS_TRACEABILITY_MATRIX.md](./REQUIREMENTS_TRACEABILITY_MATRIX.md) | Site behavior mapped to cases |
| [TEST_EXECUTION_REPORT.md](./TEST_EXECUTION_REPORT.md) | Counts, defects, and remaining risk |
| [MANUAL_TESTING_CHECKLIST.md](./MANUAL_TESTING_CHECKLIST.md) | Checks that still need a person or a device |
| [evidence/](./evidence/) | Screenshots, sanitized responses, logs, and Lighthouse reports |
| [tests/](./tests/) | Playwright project that can be run again |

## 6. How to repeat the browser checks

From `02-digital-china-qa/tests`, with Node.js 22:

```bash
npm install
npx playwright install chromium firefox webkit
npx playwright test
```

The suite calls the live site. It does not send a valid contact message. Three tests are marked as expected failures because they lock [DC-001](./BUG_REPORTS.md), [DC-003](./BUG_REPORTS.md), and [DC-007](./BUG_REPORTS.md). Weather values and the character of the day change with the calendar and the forecast, so those assertions check shape, not a frozen temperature.

## 7. Result in one paragraph

The nine chapters, character of the day, six-city weather, culture archive, map, dialogs, and contact validation all worked in this session. The pages did not gain a horizontal scrollbar from 320px through 1440px in Chromium, Firefox, or WebKit. Confirmed problems include a broken sitemap that shows the default Hello World post, a Load more button that stays on screen as “LOADING…” after the archive ends, contrast failures, invalid `role="button"` markup, and leftover WordPress sample content. A full WCAG audit, physical-device pass, and successful contact delivery were not completed. Counts are in [TEST_EXECUTION_REPORT.md](./TEST_EXECUTION_REPORT.md).
