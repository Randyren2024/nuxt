-- 20261225000000_add_locale_columns.sql
-- products / product_blocks carry a locale so one slug can serve multiple languages.
-- The remote project already has these columns; this migration keeps fresh environments in sync.

alter table public.products
  add column if not exists locale text not null default 'en';

alter table public.product_blocks
  add column if not exists locale text not null default 'en';

create index if not exists products_slug_locale_idx on public.products(slug, locale);
create index if not exists product_blocks_product_locale_idx on public.product_blocks(product_id, locale, sort_order);
