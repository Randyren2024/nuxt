# AGENTS.md

## Project
Single-app Nuxt **4.7** (Vue 3.5, Vite 8, Nitro 2), npm (`package-lock.json`). No monorepo, no test suite, no lint/format config. **`npm run build` is the verification step** — it also regenerates `.nuxt` types.

## Commands
- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build + type generation (use as typecheck)
- `npm run preview`, `npm run generate`
- No `test` / `lint` / `typecheck` scripts exist; don't invent them.

## Layout (Nuxt 4 `srcDir = app/`)
- `app/` — `app.vue`, `pages/`, `components/`, `assets/css/main.css`
- `server/` — Nitro; routes in `server/api/**`, auto-imported utils in `server/utils/`
- `shared/` — shared by app + server; `shared/types/database.ts` is **generated**
- `public/`, `supabase/`

## Content model: block-based (not fixed columns)
- Tables: `products`, `product_blocks` (`type` + `sort_order` + `data jsonb`), `site_settings`, `leads`.
- `app/pages/products/[slug].vue` renders blocks through a `blockMap: Record<string, Component>` registry, one component per `type` under `app/components/products/`.
- **Add a block type**: create `app/components/products/<Name>.vue`, register it in `blockMap`, and (only if it needs a nav anchor) add an entry to `sectionIds` + `navAnchors`.
- Anchor ids are `` `${slug}-<section>` ``; `ProductNav` only shows sections whose block type is actually present.
- Footnotes are read from the `quote` block's `data.footnotes` and rendered by `ProductNotes`.
- Product list endpoint: `GET /api/content/products` (`server/api/content/products.ts`).

## Supabase (server-only database)
- Remote project **nuxt**, ref `hqspivkpmqtvoanmhmoq`; linked with `supabase link --project-ref hqspivkpmqtvoanmhmoq`. The older `seo_strapi` ref is gone — a stale `supabase/.temp/project-ref` makes CLI calls fail with `Resource has been removed`.
- Secret key is **server-only**: `runtimeConfig.supabaseSecretKey` (`NUXT_SUPABASE_SECRET_KEY`). Never put it in `runtimeConfig.public` or anything under `app/`.
- Access DB via `serverSupabase()` (`server/utils/supabase.ts`); health endpoint `GET /api/supabase/health`.
- Do **not** add Supabase Auth or a browser Supabase client — authentication is `nuxt-auth` (below).
- Regenerate types after remote schema changes: `supabase gen types --remote --schema public`. The CLI prints a `Target: project ...` status line first — strip it before writing `shared/types/database.ts`. Don't hand-edit that file.
- **Docker is not installed**: `supabase db pull` / `db dump` fail (need a shadow DB). Apply schema by pasting `supabase/migrations/*.sql` into the Supabase console SQL editor; seed rows via the REST API using the secret key.

## Auth
- `@sidebase/nuxt-auth` (AuthJS) with Google provider; handler at `server/api/auth/[...].ts`; use `useAuth()` in the app.
- Env: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NUXT_AUTH_SECRET`. `AUTH_NO_SECRET` in dev is expected.

## Env / config
- `.env` is gitignored; copy `.env.example` as the template. Runtime config lives in `nuxt.config.ts`.
- `supabase/.temp` is gitignored; `supabase/config.jsonc` (CLI 3.4.0 uses `.jsonc`, not `.toml`) and `supabase/migrations/` are tracked.

## i18n (multilingual)
- 6 locales: `en` (default, no URL prefix), `fr`, `de`, `es`, `pt`, `ar` (RTL). Strategy: `prefix_except_default`.
- Locale JSON files live in `app/locales/<code>.json`. Configure `langDir: 'locales'`, `restructureDir: 'app'`.
- Arabic (`ar`) is RTL; i18n auto-applies `html dir="rtl"`. Watch for RTL layout issues in scoped styles.
- Product content is stored per-locale in Supabase (`products.locale`, `product_blocks.locale`). API filters by `?locale=` and falls back to `en`.
- `useSwitchLocalePath()` and `useLocaleHead()` are available from `@nuxtjs/i18n`.

## SEO / redirects
- `nuxt.config.ts` contains a `redirectMap` (~40 legacy product URL → new slug mappings, applied per locale prefix). All redirects are 301.
- `sitemap` module sources from `/api/content/sitemap-urls`; `robots` points to `/sitemap.xml`.
- `useSeoMeta` + `useLocaleHead()` produce canonical, hreflang, og:url, og:locale automatically.

## Styling
- Global tokens live in `app/assets/css/main.css` as CSS custom properties (`--bg`, `--bg-deep`, `--text`, `--text-dim`, `--text-mute`, `--primary`, `--primary-soft`, `--line`, `--line-strong`, `--container`, `--gutter`, `--nav-h`, `--radius`, `--pill`). Use the vars in scoped styles; don't hardcode colors or spacing.

## Gotchas
- **`app/app.vue` must render `<NuxtPage />`.** Without it pages silently fail to render (only `NUXT_E4011` warnings; the fetched data still appears in the `__NUXT__` payload while the body looks empty).
- Windows PowerShell: `curl` is an `Invoke-WebRequest` alias — use `curl.exe`. JSON request bodies with single quotes arrive mangled; write the body to a file and pass `-d @<file>`.
- Windows/npm: `npm install` is slow and prints benign `EPERM ... .node` cleanup warnings.
- If npm/nuxi can't reach the network, prefix the command with `$env:NODE_USE_ENV_PROXY="1"`.
- Build logs a `css.devSourcemap` deprecation and a nuxt-auth `INEFFECTIVE_DYNAMIC_IMPORT` warning — pre-existing and non-blocking.