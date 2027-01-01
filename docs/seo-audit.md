# SEO audit: Table Tennis Tools

## Confirmed values

- **Live URL:** https://table-tennis-tools.vercel.app (no www; the apex redirects to the Vercel host, http redirects to https)
- **What the site is:** A free hub of table tennis tools: scorecard reader, camps finder, Türkiye venue guide, umpire rules trainer, scoreboard, bat and rubber comparison, and club fixture calendars.
- **Audience and markets:** Players, umpires and clubs. English, UK first, then Türkiye.
- **Content source:** Static files. Tool data is in `assets/tools.js`; cards and structured data are generated into `index.html` by `scripts/build-cards.js`. Drafts go in `docs/` for review.
- **Owner rules:** Merge without asking, verify on the live site after each deploy. Never delete anything that is public (CLAUDE.md forbids deleting Vercel or GitHub items too).

## Phase 0: research and baseline

### Keyword research (Google autocomplete, `hl=en`/`hl=tr`)

Autocomplete gives no search volumes. Treat these as demand signals to confirm later in Search Console.

| Cluster | Example suggestions | Best page to answer it |
|---|---|---|
| Rules and umpiring | table tennis rules, table tennis rules for beginners, table tennis rules serve, table tennis umpire exam, table tennis international umpire test paper | TT Umpire Study (its own domain), linked from the hub |
| Scoring and scoreboards | table tennis scoreboard app, table tennis score app, table tennis live score app, table tennis score keeper app | TT Scoreboard (its own domain), linked from the hub |
| Equipment | table tennis bat comparison, table tennis bat reviews, table tennis bat difference, table tennis racket comparison | TT Bench (its own domain), linked from the hub |
| Camps and training | table tennis camps uk, table tennis academy uk, table tennis training camps uk | Table Tennis Camps (tabletenniscamps.com) |
| Leagues | table tennis league fixtures, table tennis league schedule, plus many town-specific "league fixtures" queries | HRC League Calendar, Summer League Match Calendar |
| Turkish: clubs and courses | masa tenisi kulüpleri, masa tenisi kursu, masa tenisi kulübü istanbul, masa tenisi kursu izmir, ankara, bursa, antalya | Masa Tenisi Türkiye (its own repo and domain) |
| Turkish: equipment and rules | masa tenisi raketi, masa tenisi kuralları, masa tenisi masası ölçüleri | Not yet covered by any tool |

Observations:
- The strongest intent is local and transactional ("near me", "kursu [city]", "league fixtures [town]"). The hub can answer the general terms; the town-level terms belong on the pages that hold the data (the Türkiye guide and the league calendars).
- Turkish city queries appear often in the autocomplete suggestions, so they are better served by the Türkiye site, which already has province and district pages.

### Baseline crawl (`scripts/seo_crawl.py`, run 2027-01-01)

| Check | Result |
|---|---|
| URLs found | 1 (the home page). `/sitemap.xml` and `/robots.txt` returned 404. |
| Title | "Table Tennis Tools" (18 characters). Brand only, no search terms. |
| Meta description | 164 characters (over the 155 limit). |
| H1 | 1, good. |
| Canonical | Present and correct. |
| Structured data | None. |
| Words on page | About 1,060. |
| Social tags | Open Graph and Twitter card tags present, with a 1200×630 image. |

### Speed (phone profile, 390 px, 4× CPU, throttled network)

| Metric | Value |
|---|---|
| LCP | 1.18 s (good, under 2.5 s) |
| CLS | 0 |
| DOMContentLoaded | 1.47 s |
| Load | 4.3 s |
| Transferred | 642 KB in 13 requests |

The page is light. The 642 KB is mostly the screenshots; they are lazy-loaded below the fold, so LCP is unaffected.

### Search Console and Bing (owner action)

Export from Search Console: queries, pages, indexed count and impressions for the last 28 days, once the sitemap has been submitted. Record them here as the real baseline.

## Phase 1: technical and on-page fixes (this PR)

- **Title:** "Free Table Tennis Tools: Scorecards, Camps, Rules, Scores" (57 characters, was 18). Also used for `og:title` and `twitter:title`.
- **Meta description:** 155 characters, from the real tool list (was 164).
- **Structured data:** `WebSite` and an `ItemList` of the nine visible tools. Both are generated from `assets/tools.js` by `scripts/build-cards.js`, so they cannot drift from the cards. Hidden tools are excluded.
- **`robots.txt`:** allows everything and points to the sitemap.
- **`sitemap.xml`:** one URL, the home page.
- **Canonical, `og:site_name`, social tags:** already correct, left unchanged.

## Follow-up changes

- Mockup pages (`/mockups/*.html`) were later removed from the repo at your request; they return 404.
- Favicon set: 32 px PNG and 180 px Apple touch icon added; the inline SVG stays as a fallback.
- `Organization` structured data added, with the 512 px icon as the logo, and `WebSite` linked to it as publisher.
- Guide published at `/guides/choosing-a-table-tennis-bat/` with `Article` and `BreadcrumbList` markup, added to the sitemap and linked from the footer. Rules are cited to the ITTF Statutes 2025 (Laws 2.4.2 to 2.4.6 and regulation 3.2.1.3).

## Phases that do not apply here (and why)

- **Phase 2, generated landing pages:** The site is a single page with about ten tools. Facet pages would be thin, which the brief forbids (minimum of three items per page). Town-level pages belong on the Türkiye site and league calendars, where the data exists.
- **Phase 3, guides and a data asset:** One guide is published (see Follow-up changes). No data asset yet.
- **Multi-language and hreflang:** The hub is English only. Turkish pages belong to the Türkiye site, which should carry its own `hreflang` pairing if the two are ever made into equivalents.

## Verification

- `python3 scripts/seo_crawl.py https://table-tennis-tools.vercel.app --urls /` after deploy: no problems expected.
- JSON-LD parses, and its nine items match the visible cards.
- Title 57 characters, description 155 characters.

## Owner actions (not done by code)

1. Search Console: add the property, submit `https://table-tennis-tools.vercel.app/sitemap.xml`, then request indexing for the home page.
2. Bing Webmaster Tools: import from Search Console.
3. Check the rich results test for the home page: https://search.google.com/test/rich-results
4. After four weeks, export queries and pages from Search Console and add them to this file as the baseline.
5. Outreach: see `docs/seo-outreach.md`.
