-- 20261227000000_add_seo_meta.sql
-- products.seo_meta stores per-locale SEO / Open Graph overrides.
-- The remote project already has this column; this migration keeps fresh environments in sync.

alter table public.products
  add column if not exists seo_meta jsonb not null default '{}'::jsonb;

create index if not exists products_seo_meta_gin_idx on public.products using gin (seo_meta);
