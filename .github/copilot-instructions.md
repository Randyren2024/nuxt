# Copilot Instructions

## Commands

- `npm install` installs the app dependencies.
- `npm run dev` starts Nuxt at `http://localhost:3000`.
- `npm run build` is the canonical verification command; it builds production output and regenerates Nuxt types.
- `npm run generate` creates a static build; `npm run preview` previews a production build.
- There are no test, lint, or standalone typecheck scripts. No single-test command is available; use the build and focused route checks instead of inventing scripts.
- In Windows PowerShell, use `curl.exe` rather than the `curl` alias. If npm/Nuxt cannot reach the network, set `$env:NODE_USE_ENV_PROXY="1"` for that command.

## Architecture

- This is a single Nuxt 4 app. Application pages, components, locales, and CSS live under `app/`; Nitro endpoints and server utilities live under `server/`.
- `app/app.vue` is the shared shell and must render `<NuxtPage />`. The header is rendered by each page because its section anchors vary; the footer and WhatsApp contact button are shared.
- The home page (`app/pages/index.vue`) reads `GET /api/content/home` and `GET /api/content/products`. It maps `home_blocks.type` values to components under `app/components/home/`.
- The catalog is `app/pages/products/index.vue`. Product details are rendered by `app/pages/products/[slug].vue`, which fetches `GET /api/content/product/:slug` and maps `product_blocks.type` to components under `app/components/products/`.
- Supabase stores the block-based content: `home_blocks`, `products`, `product_blocks`, `site_settings`, and `leads`. Content endpoints filter published rows, order blocks by `sort_order`, cache responses for five minutes, and fall back to English when a requested translation is unavailable.
- `server/utils/supabase.ts` creates the server-side Supabase client. Quote submissions go through `server/api/leads.post.ts`, which validates input and rate-limits before writing to `leads`. Google/AuthJS handling is in `server/api/auth/[...].ts`.
- Locale JSON files are in `app/locales/` for `en`, `fr`, `de`, `es`, `pt`, and `ar`; English is the unprefixed default. Keep translated UI keys aligned across locales.

## Conventions and boundaries

- To add a home block, create its component in `app/components/home/` and register its `type` in the home page `blockMap`. To add a product block, create `app/components/products/<Name>.vue` and register it in the product detail page `blockMap`.
- Page-provided navigation anchors should only include block types present in the response. Product anchor IDs follow `` `${slug}-<section>` ``. Quote-block footnotes come from `data.footnotes` and are rendered by `ProductNotes`.
- Use the CSS custom properties in `app/assets/css/main.css` for colors, spacing, container width, navigation height, and radii; preserve RTL behavior for Arabic.
- Escape literal `@` in i18n message strings as `{'@'}` (for example, `info{'@'}example.com`) so the message compiler does not parse it as linked-message syntax.
- `shared/types/database.ts` is generated from the Supabase schema; do not hand-edit it. After remote schema changes, regenerate with `supabase gen types --remote --schema public` and remove the CLI's leading `Target: project ...` status line before saving.
- Supabase credentials are server-only: use `runtimeConfig.supabaseSecretKey` / `NUXT_SUPABASE_SECRET_KEY`; never expose the secret key through `runtimeConfig.public` or code under `app/`. Do not add a browser Supabase client or Supabase Auth; authentication is handled by `@sidebase/nuxt-auth`.
- Copy `.env.example` for local configuration. Local Supabase migrations are in `supabase/migrations/`; this environment has no Docker, so apply migration SQL through the Supabase console rather than relying on `db pull`/`db dump`.
