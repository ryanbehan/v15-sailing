# Data flow

## Daily homepage video

The static homepage renders the Overhead poster. After hydration the visitor's local date or a recognized review link selects one of four poster and video pairs. The browser requests only the selected MP4 when screen size, motion and data preferences permit it. A playback error leaves the poster visible. The Worker serves the files through its existing assets binding and answers single byte-range requests for the four MP4s.

## Photo context

Gallery source records contain confirmed CRDC attribution or explicit unconfirmed archive context. Regatta JSON includes an image only where its association is supported; the template requires imageCaption and renders imageAlt/caption alongside it. No generic fallback substitutes another club's image. The normal static export and agent generator carry these descriptions and caveats into both HTML and Markdown. Asset directory names are not independent evidence of a venue.

## Build and publication

```mermaid
flowchart LR
    Content[Markdown and JSON content] --> Next[Next.js static export]
    Components[Page templates and shared SEO] --> Next
    Next --> HTML[Exported HTML and public assets]
    HTML --> Inspect[Inspect canonical URLs and robots metadata]
    Inspect --> Sitemap[sitemap.xml for indexable pages]
    Inspect --> Agents[llms.txt and Markdown representations]
    Agents --> Sections[Links to actual HTML section IDs]
    HTML --> Out[out directory]
    Sitemap --> Out
    Agents --> Out
    Out --> Deploy[Authorized Cloudflare deployment]
    Deploy --> Assets[Workers Static Assets]
```

Published HTML is the discovery authority. Invalid or duplicate canonicals fail the build. Agent exports retain original Markdown where available; other pages use their rendered main content. Selected source/PDF attribution and club-verification caveats are preserved. Generated sitemap and agent files contain no fabricated modification dates, authors, or official-association claims.

## Requests and representations

```mermaid
flowchart TD
    Request[Browser or crawler request] --> Canonical{HTTP or www host?}
    Canonical -->|Yes| Redirect[308 to HTTPS apex with original path and query]
    Canonical -->|No| Accept[Evaluate Accept quality and media type]
    Accept --> HTML[Read HTML or requested asset]
    HTML --> Eligible{Published HTML and Markdown preferred?}
    Eligible -->|Yes| Markdown[Read corresponding index.md asset]
    Eligible -->|No| Headers[Retain asset status and cache validators]
    Markdown --> Headers
    Headers --> Policy[Set representation and indexing headers]
    Policy --> Response[Response to reader]
```

Only GET and HEAD negotiate representations. Markdown asset requests retain the reader's conditional and range headers; the preliminary HTML eligibility request omits them. HTML and Markdown use separate asset URLs and ETags, while Vary: Accept identifies the public representations. Missing Markdown falls back to HTML; missing pages remain real 404s.

Preview/search/admin/error/direct-agent responses receive HTTP noindex headers. This does not prevent authorized public reading and does not change AI-training permissions. Canonical links always point to the apex HTML resource. No crawler-identity-based facts, runtime AI service, or managed Markdown conversion is introduced.

Existing Cloudflare zone transformations can remove HTML GET and HEAD validators after the Worker. The user approved retaining those protections; live cross-format tests obtain the identical HTML asset's HEAD validator through the existing workers.dev preview, then test conditional isolation on canonical production URLs. Markdown ETags and matching 304s remain strict. No validator is fabricated.

Native Worker logs and traces remain configured in wrangler.jsonc. GitHub/Workers Builds or an authorized manual Wrangler deployment publishes the export. Search Console and Bing ownership verification remain separate account operations; local verification does not establish a production release.
