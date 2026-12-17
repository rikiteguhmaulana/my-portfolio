-- ============================================================================
-- Job Tracker Migration (Admin-Only Private Table)
-- Run this in Supabase Dashboard -> SQL Editor -> New Query.
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.job_tracker (
  id uuid primary key default gen_random_uuid(),
  project_name text not null,
  client_name text not null,
  client_contact text,
  description text,
  start_date date,
  deadline_project date,
  payment_deadline date,
  price numeric(14, 2) not null default 0 check (price >= 0),
  down_payment numeric(14, 2) not null default 0 check (down_payment >= 0),
  payment_status text not null default 'Belum Bayar'
    check (payment_status in ('Belum Bayar', 'DP', 'Lunas')),
  project_status text not null default 'Pending'
    check (project_status in ('Pending', 'Dikerjakan', 'Revisi', 'Selesai', 'Dibatalkan')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Strictly block anonymous/public access at both privilege & RLS layers
revoke all on public.job_tracker from anon;
grant select, insert, update, delete on public.job_tracker to authenticated;

alter table public.job_tracker enable row level security;

drop policy if exists "Admin only select job_tracker" on public.job_tracker;
create policy "Admin only select job_tracker"
  on public.job_tracker
  for select
  to authenticated
  using (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  );

drop policy if exists "Admin only insert job_tracker" on public.job_tracker;
create policy "Admin only insert job_tracker"
  on public.job_tracker
  for insert
  to authenticated
  with check (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  );

drop policy if exists "Admin only update job_tracker" on public.job_tracker;
create policy "Admin only update job_tracker"
  on public.job_tracker
  for update
  to authenticated
  using (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  )
  with check (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  );

drop policy if exists "Admin only delete job_tracker" on public.job_tracker;
create policy "Admin only delete job_tracker"
  on public.job_tracker
  for delete
  to authenticated
  using (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  );
