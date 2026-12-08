# Responsive Testing — Digital China

**Date:** 8 December 2026 (Europe/Tallinn)  
**Method:** Playwright headless engines. Not physical devices.  
**Widths required by the brief:** 320, 375, 390, 430, 768, 1024, 1440  
**Supplemental width:** 1600, used only to see the desktop navigation breakpoint

A row passes the overflow check when `documentElement.scrollWidth - clientWidth` is at most 1 pixel.

Raw rows: [evidence/logs/responsive-matrix.json](./evidence/logs/responsive-matrix.json)

---

## 1. Coverage

| Engine | Pages | Widths | Rows | Horizontal overflow |
|--------|-------|--------|------|---------------------|
| Chromium 131 | All 11 primary pages | 7 required + 1600 | 88 | None (`delta` 0) |
| Firefox 132 | Home, Language, Culture, Places, Modern China, Contact | 7 required | 42 | None |
| WebKit 18.2 | Same six pages | 7 required | 42 | None |

Primary pages: `/`, `/language/`, `/mythology/`, `/history/`, `/culture/`, `/clothing/`, `/beliefs/`, `/landmarks/`, `/nature/`, `/modern/`, `/contact/`.

Firefox and WebKit were not run on mythology, history, clothing, beliefs, or nature. Those five pages were measured in Chromium only. The matrix does not claim engine coverage it did not collect.

## 2. Navigation

The theme shows the menu button at `max-width: 1540px`.

| Width | Menu button | Chapter list before a click | Result |
|-------|-------------|-----------------------------|--------|
| 320, 375, 390, 430 | Displayed | Hidden overlay | Opens, `aria-expanded` becomes `true` |
| 768, 1024, 1440 | Displayed | Hidden overlay | Same control. Confirmed at 1440: opening sets `aria-expanded=true`, and activating Language closes it and navigates to `/language/` |
| 1600 (supplemental) | Not displayed | Visible in the header | Observed on all 11 pages in Chromium |

At 1440px a desktop window still needs the menu button. That is [DC-008](./BUG_REPORTS.md). The control itself passed.

Screenshots:

- [1440px closed](./evidence/screenshots/nav-1440-closed.png)
- [1440px open](./evidence/screenshots/nav-1440-open.png)
- [390px open, Chromium](./evidence/screenshots/nav-390-open.png)
- [390px open, Firefox](./evidence/screenshots/nav-390-firefox.png)
- [390px open, WebKit](./evidence/screenshots/nav-390-webkit.png)

## 3. Text

| Check | Result |
|-------|--------|
| First lead or paragraph | Computed size stayed at least 14px on every Chromium row |
| Footer legal line | 10px on every measured row, color `rgba(255, 255, 255, 0.42)`, which resolves to about `#737373` on `#0d0d0d` | 
| Contrast of that footer line | 4.09:1, below the 4.5:1 threshold axe-core applied. See [DC-005](./BUG_REPORTS.md) |

Chinese and English headings remained in the layout at 320px. A 320px capture of the homepage is [evidence/screenshots/home-320.png](./evidence/screenshots/home-320.png). Language at 390px, including the character block in the scroll position used for that shot, is [evidence/screenshots/language-390.png](./evidence/screenshots/language-390.png).

## 4. Images

Same-host image URLs found in the primary pages, 108 unique files, all returned HTTP 200. After scrolling the 11 pages in Chromium, no `img` that had finished loading had `naturalWidth` 0.

On the Places page, Leaflet tile images (`2.png`, `3.png`, and similar tile names) can report a box that crosses the viewport edge. The map container’s computed overflow is `hidden`, and the document delta stayed 0 at every width, including Places. Those tiles are clipped. They are not a horizontal scrollbar.

Content photographs use `max-width` behavior that kept their border boxes inside the viewport in the Chromium matrix. Hero images on the sampled widths scaled with the column rather than forcing a page-wide scroll.

## 5. Layout notes by width

| Width | What was seen |
|-------|----------------|
| 320 | Single column. Menu button. Homepage headline and introduction remain readable. Footer meta text is 10px. |
| 375 and 390 | Same pattern. The 390px overlay lists all nine chapters. |
| 430 | Still the overlay menu. No document overflow. |
| 768 | Overlay menu, not a persistent bar. Sections stack. |
| 1024 | Overlay menu remains. |
| 1440 | Overlay menu remains. Weather cities fit on one row in the 1440px weather screenshot. |
| 1600 | Persistent chapter list. Still no document overflow. |

Homepage captures: [320](./evidence/screenshots/home-320.png), [375](./evidence/screenshots/home-375.png), [768](./evidence/screenshots/home-768.png), [1024](./evidence/screenshots/home-1024.png), [1440](./evidence/screenshots/home-1440.png).

## 6. Cross-browser appearance

Firefox and WebKit both loaded the homepage, showed 日 as the character of the day, showed Shanghai at 9°C and Drizzle, increased the culture notes from 3 to 6 on one Load more click, opened a mythology dialog, and expanded the 390px menu. Screenshots: [Firefox home](./evidence/screenshots/home-1440-firefox.png), [WebKit home](./evidence/screenshots/home-1440-webkit.png), [Firefox character](./evidence/screenshots/character-firefox.png).

No engine-specific overflow was found in the rows those engines actually ran.
