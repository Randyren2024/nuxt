-- 20261224000000_home_blocks.sql
-- 主页区块化内容模型
-- 应用方式：Supabase 控制台 → SQL 编辑器，粘贴并运行（本地无 Docker，db push/dump 不可用）

create table public.home_blocks (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  sort_order int not null default 0,
  data jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  locale text not null default 'en' check (locale in ('en','fr','de','es','pt','ar')),
  created_at timestamptz not null default now()
);
create index home_blocks_locale_idx on public.home_blocks(locale, sort_order);

-- RLS：开启且无策略 = 仅服务端 secret key 可读写
alter table public.home_blocks enable row level security;
