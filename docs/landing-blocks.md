# Landing page blocks (data-driven product blueprint)

Future product landing pages are built from ordered rows in `product_blocks` (`type` + `sort_order` + `data jsonb` + `locale` + `is_published`) rendered by `app/pages/products/[slug].vue`. No page code is needed per product — add a `products` row, insert blocks, and refresh.

The C500 page is the reference implementation: see [`supabase/seeds/c500_landing.sql`](../supabase/seeds/c500_landing.sql). The D15R cleaning-drone page ([`supabase/seeds/d15r_landing.sql`](../supabase/seeds/d15r_landing.sql)) is a second complete example.

## Conventions

- **Media**: upload to the public Supabase Storage bucket `product-media` (e.g. `c500/hero.png`) and reference the public URL `https://<project-ref>.supabase.co/storage/v1/object/public/product-media/<path>`. Do not use local `/public` assets or third-party image URLs.
- **Theme**: a page that contains any `landing_*` block automatically gets `.theme-dark` on its root, so existing `spec_table`, `faq` and `quote` blocks and `ProductNotes` switch to the dark tokens. Do not hardcode colours; use `main.css` variables (`--primary`, `--text-dim`, `--line`, `--radius`, `--container`, …). Typography inherits Poppins from `body`.
- **Anchors**: links and buttons in `data` can use tokens — `#top`, `#overview`, `#specs`, `#faq`, `#quote`, `#notes` — which `useLandingLink()` resolves to `#<slug>-<section>` (e.g. `#c500-quote`). Explicit anchors such as `#c500-power` also work and can be set per block via `data.anchor`.
- **Ordering**: use increments of 10 for `sort_order`. `landing_nav` is rendered directly under the site header (outside `<main>`) so its sticky positioning works; give it a `sort_order` just after `landing_hero`.
- **Fonts / UI**: inherit the project UI kit (`.btn`, `.eyebrow`, `.container`, `.gradient-text`, `--pill`, etc.). Keep copy in `data` so a locale can be added by inserting the same blocks with another `locale`.

## Landing blocks (`app/components/landing/`)

### `landing_nav` — LandingNav

Sticky section sub-nav under the site header.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Product short name shown on the left (e.g. `C-500`). |
| `aria_label` | string? | Accessible label for the `<nav>`. |
| `links[]` | `{ label, href }[]` | Usually `#overview`, `#specs`. |

### `landing_hero` — LandingHero

Full-bleed dark hero with optional video modal.

| Field | Type | Notes |
| --- | --- | --- |
| `model` | string? | Short model name (used in SEO/JSON-LD). |
| `eyebrow` | string? | Gradient eyebrow text. |
| `title` | string | `<h1>`. |
| `summary` | string? | One-line subheadline. |
| `image_url` | string | Hero image (bucket URL). |
| `hero_image_url` | string? | Social share image (falls back to `image_url`). |
| `image_alt` | string? | Alt text. |
| `image_position` | string? | CSS `object-position`, e.g. `74% center`. |
| `video_url` | string? | YouTube / Vimeo / direct `.mp4` / `.webm` / embeddable URL. YouTube links open a `youtube-nocookie` modal; direct `.mp4` / `.webm` files play in a native `<video>` modal (e.g. Supabase Storage public URLs). |
| `video_label` | string? | Modal aria label. |
| `actions[]` | `{ label, href?, style?, action? }[]` | `style`: `primary` (default) or `ghost`. `action: "video"` opens the modal instead of navigating. |

### `landing_intro` — LandingIntro

Centered intro copy plus an optional heading + image + caption showcase.

| Field | Type | Notes |
| --- | --- | --- |
| `paragraphs[]` | string[] | Intro paragraphs. |
| `showcase.heading` | string | Section heading. |
| `showcase.image_url` | string | Image URL. |
| `showcase.image_alt` | string? | Alt text. |
| `showcase.caption` | string? | Caption under the image. |

### `landing_bento` — LandingBento

Asymmetric capability grid (8 items get the 24-column editorial layout; any other count falls back to an auto-fit grid) plus an optional full-bleed band image.

| Field | Type | Notes |
| --- | --- | --- |
| `eyebrow`, `title` | string? | Optional header. |
| `layout` | `"grid"`? | Force the simple fallback grid even with 8 items. |
| `items[]` | `{ title, text?, image_url?, image_alt? }[]` | Card copy sits over a top gradient. |
| `band.image_url` | string? | Full-bleed image after the grid. |
| `band.image_alt` | string? | Alt text. |
| `band.position` | string? | `object-position`, default `center 42%`. |

Item order for the 8-item layout: `1` tall left (2×2 area), `2`/`3` stacked right, `4`/`6` left column, `5` large right, `7`/`8` half-width bottom row. See `LandingBento.vue`.

### `landing_showcase` — LandingShowcase

Tabbed or arrow-driven slide showcase with optional KPI metrics row. Used for feature deep-dives.

| Field | Type | Notes |
| --- | --- | --- |
| `anchor` | string? | Explicit section anchor. |
| `eyebrow`, `title`, `description` | string? | Header. |
| `center` | boolean? | Center the header. |
| `display` | `"overlay"` \| `"caption"` | Text over image (default) or caption under the image with arrows. |
| `controls` | `"arrows"` \| `"tabs"` | Arrow buttons with progress bars (default) or pill tablist. |
| `metrics[]` | `{ value, unit?, label }[]` | KPI row above the slideshow. |
| `items[]` | `{ title, tab?, text?, image_url?, image_alt? }[]` | Slides. `tab` overrides the tab label. |
| `aspect` | string? | CSS aspect ratio override; defaults to `1320 / 666` (becomes `4 / 3` on mobile). |
| `autoplay_ms` | number? | Optional autoplay interval (≥ 1500 ms; paused on hover/focus and disabled for reduced motion). |

### `landing_accordion` — LandingAccordion

Split image + single-open accordion. Good for decision/autonomy explanations.

| Field | Type | Notes |
| --- | --- | --- |
| `anchor` | string? | Explicit section anchor. |
| `image_url` | string | Left visual (aspect `726 / 541`). |
| `image_alt` | string? | Alt text. |
| `items[]` | `{ title, text? }[]` | Accordion entries. |
| `open_first` | boolean? | Default `true`; set `false` to start collapsed. |

### `landing_carousel` — LandingCarousel

Horizontally scrolling card carousel (3 cards desktop, 2 ≤ 1000 px, 82 % width ≤ 640 px) with progress dots and arrows.

| Field | Type | Notes |
| --- | --- | --- |
| `anchor` | string? | Explicit section anchor. |
| `eyebrow`, `title`, `description` | string? | Header. |
| `items[]` | `{ title, text?, image_url?, image_alt? }[]` | Cards. |

### `landing_videos` — LandingVideos

Video gallery with poster cards that open a shared lightbox modal. Exactly five items get an editorial 2-over-3 grid; any other count falls back to a 3-column grid (2 columns ≤ 1000 px, 1 column ≤ 640 px).

| Field | Type | Notes |
| --- | --- | --- |
| `anchor` | string? | Explicit section anchor. |
| `eyebrow`, `title`, `description` | string? | Header. |
| `items[]` | `{ title, tag?, text?, video_url, video_label?, image_url?, image_alt?, duration? }[]` | `video_url` accepts YouTube links (embedded through `youtube-nocookie.com`), direct `.mp4` / `.webm` files, or a generic iframe URL. `image_url` is the poster shown on the card (bucket URL). `tag` is the small uppercase label above the title; `duration` is the badge shown on the poster. |

The modal is shared with `landing_hero` (`LandingVideoModal.vue` + `app/utils/video.ts`): Escape, backdrop click and the close button dismiss it, and YouTube clips show an “Open on YouTube” link.

### `landing_applications` — LandingApplications

Centered gradient heading with a 2-column image-card grid.

| Field | Type | Notes |
| --- | --- | --- |
| `anchor` | string? | Explicit section anchor. |
| `title`, `description` | string? | `title` uses `.gradient-text` unless `gradient: false`. |
| `items[]` | `{ title, image_url?, image_alt? }[]` | Card image with top-gradient title overlay. |

### `landing_packages` — LandingPackages

Factory configuration / package cards: image on top, title, uppercase variant, copy below.

| Field | Type | Notes |
| --- | --- | --- |
| `anchor` | string? | Explicit section anchor. |
| `title`, `description` | string? | `title` uses `.gradient-text` unless `gradient: false`. |
| `items[]` | `{ title, variant?, text?, image_url?, image_alt? }[]` | Two-column grid on desktop. |

## Reused blocks on landing pages

These existing blocks adapt to `.theme-dark` through the CSS variables:

- `spec_table` — `{ eyebrow?, title, rows: [{ key, value }] }`
- `faq` — `{ eyebrow?, title, items: [{ question, answer }] }` (also feeds FAQPage JSON-LD)
- `quote` — quote intro + lead form (`name`, `email`, `phone`, `company`, `country`, `edition`, `message`) posting to `/api/leads`. Supports `eyebrow`, `title`, `description`, `bullets[]`, `select_label`, `select_placeholder`, `editions[]` and `footnotes[]`. The form card stays light on dark pages.
- `ProductNotes` — rendered from `quote.data.footnotes`; notes beginning with `*`…`****` or `1.`… are split into a marker + text.

## Adding a new product landing page

1. Upload images to the `product-media` bucket (e.g. `newmodel/…`) and confirm the public URLs return 200.
2. Copy `supabase/seeds/c500_landing.sql` as a template and adjust the product row + ordered blocks (keep `locale = 'en'` for the default locale, `template = 'landing'`, `status = 'published'`).
3. Apply the SQL in the Supabase SQL editor or push the same rows through the REST API with the server-only secret key.
4. Run `npm run build` and open `/products/<slug>`.

No code changes are required unless a new block `type` is needed: add `app/components/landing/<Name>.vue`, register it in `blockMap` in `app/pages/products/[slug].vue`, and map an anchor id in `sectionIds` if it needs one.
