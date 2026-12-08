# API Testing — Digital China

**Base URL:** https://arina.vt25.ee  
**Date:** 8 December 2026 (Europe/Tallinn)  
**Method:** Direct HTTP from the test host, plus the calls the browser made while using the pages  
**Rule:** GET for public reads. POST only for `digital_china_load_facts` and the invalid contact cases. No valid contact message. Nonces are not copied into this report.

The REST index lists more namespaces (`oembed/1.0`, `litespeed/v1`, `litespeed/v3`, `wp/v2`, and others). Authenticated and LiteSpeed admin routes were not exercised.

---

## 1. Custom namespace

`GET /wp-json/digital-china/v1` returns HTTP 200 and lists two routes:

| Route | Methods |
|-------|---------|
| `/wp-json/digital-china/v1/weather` | GET |
| `/wp-json/digital-china/v1/fact` | GET |

`latitude` and `longitude` are required on weather. `timezone` is not listed as required.

## 2. Weather

The Modern China page calls:

`/wp-json/digital-china/v1/weather?latitude={lat}&longitude={lng}&timezone={tz}`

Coordinates that are not the six city points return HTTP 400 and `{ "code": "digital_china_weather_city", "message": "Unknown city." }`. A point near Shanghai (`31.24`, `121.50`) was rejected. The endpoint is not an open proxy for arbitrary coordinates.

### Cities recorded on 8 December 2026

The observation time in every 200 response was `2026-12-08T21:15` in the city’s timezone. The page rounds temperature with `Math.round`.

| City | HTTP | Timezone | Temperature | Feels like | Humidity | Wind | WMO code | UI label |
|------|------|----------|-------------|------------|----------|------|----------|----------|
| Shanghai | 200 | Asia/Shanghai | 9.2°C | 6.7°C | 83% | 10.8 km/h | 51 | Drizzle, 9°C |
| Beijing | 200 | Asia/Shanghai | -4.6°C | -9°C | 45% | 5.7 km/h | 3 | Overcast, -5°C |
| Guangzhou | 200 | Asia/Shanghai | 23.5°C | 28.4°C | 99% | 4.6 km/h | 51 | Drizzle, 24°C |
| Chengdu | 200 | Asia/Shanghai | 9.1°C | 6.3°C | 63% | 7.4 km/h | 51 | Drizzle, 9°C |
| Shenzhen | 200 | Asia/Shanghai | 24.4°C | 29°C | 95% | 7.9 km/h | 3 | Overcast, 24°C |
| Hong Kong | 200 | Asia/Hong_Kong | 23.6°C | 28.5°C | 99% | 5.6 km/h | 1 | Mainly clear, 24°C |

Required `current` fields were present in every 200 response: `temperature_2m`, `relative_humidity_2m`, `apparent_temperature`, `weather_code`, `wind_speed_10m`. Units were °C, %, °C, wmo code, and km/h.

| Request | HTTP | Result |
|---------|------|--------|
| No query string | 400 | `rest_missing_callback_param`, params `latitude` and `longitude` |
| `latitude=999&longitude=10` | 400 | `digital_china_weather_city` |
| `latitude=abc&longitude=def` | 400 | `digital_china_weather_city` |
| Shanghai coordinates shifted to 31.24, 121.50 | 400 | `digital_china_weather_city` |
| Shanghai coordinates with `timezone=Not/AZone` | 200 | Body timezone remained `Asia/Shanghai`. Invalid timezone was not rejected. |
| POST with latitude and longitude | 404 | `rest_no_route` |

Sanitized rows: [evidence/api/weather-cities.json](./evidence/api/weather-cities.json)

The in-page error state was also checked by aborting the weather request in the browser. The status became “Weather could not be loaded. Check the connection and try again.” and the observation body was hidden. Screenshot: [evidence/screenshots/weather-error.png](./evidence/screenshots/weather-error.png)

## 3. Fact of the day

`GET /wp-json/digital-china/v1/fact` returned HTTP 200 twice with the same body.

| Field | Value on 8 December 2026 |
|-------|--------------------------|
| `date` | `2026-12-08` |
| `index` | 11 |
| `total` | 12 |
| `fact.cn` | 孔子 |
| `fact.title` | Confucius and the exams |
| `fact.topic` | History |

An extra query parameter did not change the fact. POST returned HTTP 404 `rest_no_route`.

## 4. Character list and map data

| Resource | HTTP | Check |
|----------|------|-------|
| `/wp-content/themes/digital-china/assets/data/characters.json` | 200 | Object with `characters`. Length 70. Each item has non-empty `hanzi`, `pinyin`, `meaning`, `example`, `examplePinyin`, and `exampleEn`. No duplicate hanzi. |
| `/wp-content/themes/digital-china/assets/data/china.geo.json` | 200 | `FeatureCollection`, 1 feature, geometry `MultiPolygon`, 5543 bytes |

The character shown for 8 December 2026 in the `Europe/Tallinn` timezone was index 5, 日 (`rì`, sun / day), example 日出 / sunrise. That matched the page. File: [evidence/api/characters-slim.json](./evidence/api/characters-slim.json)

Aborting `characters.json` in the browser showed “The character list could not be loaded.” Screenshot: [evidence/screenshots/character-error.png](./evidence/screenshots/character-error.png)

## 5. WordPress content types

`GET /wp-json/wp/v2/types` includes these custom types in addition to the WordPress defaults:

| Type | Name | REST base | Public items | Singular sample |
|------|------|-----------|--------------|-----------------|
| `era` | Eras | `era` | 8 | `/era/qing/` HTTP 200 |
| `figure` | Figures | `figure` | 8 | `/figure/confucius/` HTTP 200 |
| `landmark` | Landmarks | `landmark` | 6 | `/landmark/forbidden-city/` HTTP 200 |
| `nature_place` | Nature places | `nature_place` | 4 | `/nature_place/huangshan/` HTTP 200 |
| `clothing` | Clothing | `clothing` | 5 | `/garment/qipao/` HTTP 200 |

Each collection returned HTTP 200, `X-WP-Total` equal to the number of items, and `Allow: GET`. A single item’s JSON included `title`, `slug`, `content.rendered`, `excerpt.rendered`, and an empty `acf` array on the samples that were opened. Clothing items also expose `dynasty`, `garment_gender`, and `garment_status`. Figure items expose `figure_type`. Landmark items expose `region`.

`GET /wp-json/wp/v2/not_a_type` returned HTTP 404 `rest_no_route`.

Published pages include the home page, nine chapters, Contact, and the default Sample Page (DC-002). Published posts: one, “Hello world!”.

Taxonomy samples:

| REST base | Terms seen |
|-----------|------------|
| `dynasty` | Han, Tang, Ming, Qing, Republic |
| `garment_gender` | Women, Men, All |
| `garment_status` | Court, Everyday, Ceremonial |
| `figure_type` | Myth, Emperor, Scholar, Beast (Beast count 0) |
| `region` | North, East, South, West, Central |

Full titles and keys: [evidence/api/cpt-summary.json](./evidence/api/cpt-summary.json)

## 6. Load-more AJAX

The Culture page posts `action=digital_china_load_facts`, a nonce, and `page` to `/wp-admin/admin-ajax.php`.

The first screen is three notes (compass, paper, gunpowder). Further pages:

| Requested page | HTTP | `success` | Items | `has_more` | Notes |
|----------------|------|-----------|-------|------------|-------|
| 2 | 200 | true | 3 | true | Movable type, Sericulture, Zhang Heng’s seismoscope |
| 3 | 200 | true | 3 | true | The Grand Canal, Jingdezhen porcelain, Dragon Boat Festival |
| 4 | 200 | true | 3 | false | Message “No further notes in this archive.” |
| 5 | 200 | true | 0 | false | Same end message, `pages` is 4 |
| 99 | 200 | true | 0 | false | Same end message |
| 0 | 400 | false | — | — | “The requested page is not valid.” |
| -1 | 200 | true | 3 | true | Returned `page` 1 and the first three notes. See DC-007. |
| Bad nonce, or no nonce | 403 | — | — | — | Body is `-1` |

Each returned item had `cn`, `title`, `topic`, and `text`. The browser session appended pages until 12 notes were on the page. The end-state button bug is DC-003, not an API failure: the JSON for page 4 was correct.

File: [evidence/api/ajax-pages.json](./evidence/api/ajax-pages.json)

## 7. Contact AJAX

The form posts `action=digital_china_contact` with `name`, `email`, `message`, `website` (honeypot), and a nonce. The form has the `novalidate` attribute, so these checks are server-side. The same messages appeared in the page status region.

| Input | HTTP | Body |
|-------|------|------|
| All fields empty | 400 | `success: false`, “Please enter your name.” |
| Name set, email `not-an-email`, message long enough | 400 | “Please enter a valid email address.” |
| Name and `qa.invalid@example.com`, message `too short` | 400 | “Please write a slightly longer message.” |
| Bad nonce | 403 | Body `-1` |
| Honeypot filled, otherwise long enough, address `qa.invalid@example.com` | 200 | `success: true`, “Thank you. The message has been sent.” |

The honeypot result does not prove the message was stored. That check is Blocked. It was not repeated, and a clearly valid delivery was not sent.

## 8. Other public reads

| Request | HTTP | Result |
|---------|------|--------|
| `GET /wp-json/` | 200 | Site name “Digital China”, namespaces listed above |
| `GET /wp-json/oembed/1.0/embed?url=https://arina.vt25.ee/` | 200 | `provider_name` Digital China, `title` Home, `type` rich. The embed HTML contains a per-response secret and is not stored in this package. |
| 27 same-host links discovered on the primary pages | 200 | No broken internal link in that set |
| 108 same-host image URLs | 200 | Includes filenames with spaces and emoji |
| 21 vocabulary MP3 files | 200 | `audio/mpeg` |

## 9. What was not tested

- Creating, updating, or deleting REST resources
- Logged-in routes and LiteSpeed control routes
- Whether the honeypot message was stored
- Rate limits beyond the small number of calls above
