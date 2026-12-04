-- 20261130065500_block_based_schema.sql
-- 区块化内容模型：products + product_blocks(jsonb) + site_settings + leads
-- 应用方式：Supabase 控制台 → SQL 编辑器，粘贴并运行（本地无 Docker，db push/dump 不可用）

-- 产品
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text,
  description text,
  hero_image_url text,
  cta_label text default 'Get started',
  cta_url text default '/signup',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  seo_title text,
  seo_description text,
  template text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 有序多态区块（核心：免迁移扩展）
create table public.product_blocks (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  type text not null,
  sort_order int not null default 0,
  data jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);
create index product_blocks_product_idx on public.product_blocks(product_id, sort_order);

-- 站点设置（单行）
create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  site_name text not null,
  logo_url text,
  nav jsonb not null default '[]'::jsonb,
  footer jsonb not null default '{}'::jsonb,
  social_links jsonb not null default '[]'::jsonb,
  analytics jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 线索（落地页表单写入）
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  name text,
  email text not null,
  company text,
  message text,
  source text not null default 'landing',
  created_at timestamptz not null default now()
);
create index leads_email_idx on public.leads(email, created_at desc);

-- updated_at 触发器
create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger products_updated_at before update on public.products
for each row execute function public.set_updated_at();
create trigger site_settings_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();

-- RLS：全开但无任何策略 = 只有 secret key 可读写（与“仅服务端”一致）
alter table public.products enable row level security;
alter table public.product_blocks enable row level security;
alter table public.site_settings enable row level security;
alter table public.leads enable row level security;
