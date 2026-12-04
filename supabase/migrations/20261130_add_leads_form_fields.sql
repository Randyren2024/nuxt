alter table public.leads
  add column if not exists phone text,
  add column if not exists country text,
  add column if not exists edition text,
  add column if not exists form_name text;