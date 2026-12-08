# Performance Testing — Digital China

**Date:** 8 December 2026 (Europe/Tallinn)  
**Page:** https://arina.vt25.ee/  
**Limitation:** One run of each Lighthouse profile, from a Linux cloud VM. Not a median, not a Tallinn household connection, and not a physical phone. Lighthouse used simulated throttling. The desktop profile emulates a desktop Chrome user agent. The mobile profile emulates a Moto G Power (2022) at 390×844 and device scale 2.

Reports:

- [Desktop HTML](./evidence/lighthouse/home-desktop.report.html)
- [Mobile HTML](./evidence/lighthouse/home-mobile.report.html)
- [Score summary](./evidence/lighthouse/scores.json)
- [Navigation Timing](./evidence/logs/navigation-timing.json)

---

## 1. Lighthouse 12.6.0

| Category | Desktop, fetched 15:43 Europe/Tallinn | Mobile, fetched 15:45 Europe/Tallinn |
|----------|----------------------------------------|----------------------------------------|
| Performance | 86 | 78 |
| Accessibility | 95 | 95 |
| Best practices | 100 | 100 |
| SEO | 61 | 61 |

Desktop throttling: simulated, 40 ms RTT, 10,240 kbps, CPU slowdown 1.  
Mobile throttling: simulated, 150 ms RTT, about 1,638 kbps, CPU slowdown 4.

| Metric | Desktop | Mobile |
|--------|---------|--------|
| First Contentful Paint | 1.7 s | 4.0 s |
| Largest Contentful Paint | 1.7 s | 4.0 s |
| Speed Index | 1.7 s | 4.0 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0.011 | 0 |
| Time to Interactive | 1.7 s | 4.0 s |
| Server response time | Root document 250 ms | Root document 260 ms |

Lighthouse’s own accessibility score of 95 is a lab score. It is not a WCAG certificate. The contrast findings behind part of that score are in [ACCESSIBILITY_TESTING.md](./ACCESSIBILITY_TESTING.md) and [DC-005](./BUG_REPORTS.md).

SEO is 61 on both runs because the homepage has `<meta name="robots" content="noindex, nofollow">` and no meta description ([DC-011](./BUG_REPORTS.md)). The robots.txt audit passed. The title and canonical audits passed.

Other Lighthouse notes from the desktop run, not turned into separate bug reports:

| Audit | What it reported |
|-------|------------------|
| Render-blocking resources | Estimated savings about 1,030 ms |
| Unused CSS | Estimated savings about 122 KiB |
| Modern image formats / sized images | Large estimated savings (hundreds of KiB). The theme serves JPEG photographs. |
| Unminified CSS | Estimated savings about 15 KiB |
| Cache policy | 17 resources flagged |

These are opportunities from a single run. They were not re-measured.

## 2. Navigation Timing in Playwright Chromium

`waitUntil` was the load event. Transfer size is the encoded HTML document, not the images.

| URL | HTTP | Response start | DOMContentLoaded | Load event | Encoded body | Decoded body |
|-----|------|----------------|------------------|------------|--------------|--------------|
| `/` | 200 | 146 ms | 210 ms | 210 ms | 10,627 B | 39,971 B |
| `/language/` | 200 | 154 ms | 216 ms | 221 ms | 11,620 B | 52,905 B |
| `/modern/` | 200 | 153 ms | 165 ms | 284 ms | 10,680 B | 41,172 B |
| `/landmarks/` | 200 | 151 ms | 221 ms | 221 ms | 11,475 B | 44,154 B |

These document times are much shorter than Lighthouse’s contentful paint because this host is close to the server, images are lazy, and Navigation Timing here is not using Lighthouse’s simulated mobile network. Both sets are reported. Neither replaces the other.

## 3. What was not measured

- Repeat runs or a median
- A physical device trace
- Pages other than the homepage in Lighthouse
- Server CPU, cache hit ratio, or LiteSpeed configuration
- A performance budget. No pass/fail line was invented for the scores. The measurement case is Passed because the reports were produced, not because a target score was met.
