-- =========================================================
-- UPS Solutions Vietnam · inquiries 表结构
-- 在 Supabase Dashboard → SQL Editor 中运行本脚本
-- 或：supabase db push（如已连接 Supabase CLI）
-- =========================================================

create table if not exists public.inquiries (
  id            bigint generated always as identity primary key,
  full_name     text not null,
  company_name  text not null,
  email         text not null,
  phone         text,
  project_type  text,
  industry      text,
  message       text not null,
  source        text not null default 'website',
  created_at    timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- 站点使用 Service Role Key 写入（绕过 RLS），以下策略用于
-- 使用 Anon Key 直接写入的场景，也可用于后续的阅读鉴权参考
create policy "Allow public to submit inquiries"
  on public.inquiries
  for insert
  to anon
  with check (true);

create policy "Allow authenticated to read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);

-- 可选：邮箱去重提醒索引
create index if not exists inquiries_email_idx
  on public.inquiries (email);