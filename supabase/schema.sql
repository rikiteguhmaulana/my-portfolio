-- ============================================================================
-- Riki Teguh Maulana Portfolio CMS — Supabase Schema, RLS Policies & Storage Bucket
-- Run this entire script in Supabase Dashboard -> SQL Editor -> New Query.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Site Content Table (Hero, About, Profile, Contact, CV URL)
create table if not exists public.site_content (
  id text primary key default 'main',
  hero_greeting text not null default 'Hello, I''m Riki Teguh Maulana',
  hero_tagline text not null default 'Transforming concepts into interactive realities, one project at a time',
  typing_phrases jsonb not null default '["Web Developer", "Frontend Developer", "UI-Focused Builder"]'::jsonb,
  cv_url text not null default 'https://drive.google.com/file/d/1HyKs_mSvoVvG-9qEbCGtXUZhVkcSSu3R/view?usp=drive_link',
  about_heading text not null default 'Crafting reliable, user-centered web experiences',
  about_bio_1 text not null default 'I am Riki Teguh Maulana, a Web Developer dedicated to building engaging, accessible, and functional web applications using modern frontend and backend technologies.',
  about_bio_2 text not null default 'I believe thoughtful software should be clear, fast, and valuable to real users. Every project is an opportunity to refine engineering craft and solve practical problems cleanly.',
  about_photo_url text,
  profile_name text not null default 'Riki Teguh Maulana',
  profile_role text not null default 'Web Developer',
  profile_location text not null default 'Majalengka, West Java',
  profile_availability text not null default 'Open for collaborations',
  contact_title text not null default 'Let''s build something together',
  contact_desc text not null default 'I am always open to discussing web development projects, collaborations, and new opportunities. Reach out directly or grab a copy of my CV.',
  email text not null default 'rikiteguh.m22@gmail.com',
  phone_display text not null default '+62 877-4011-563',
  whatsapp_url text not null default 'https://wa.me/6287740111563',
  updated_at timestamptz not null default now()
);

-- 2. Projects Table (CRUD + Thumbnail URL)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Web App',
  description text not null,
  thumbnail_url text,
  mockup_type text,
  tech jsonb not null default '[]'::jsonb,
  live_url text,
  github_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Enable Row Level Security (RLS)
alter table public.site_content enable row level security;
alter table public.projects enable row level security;

-- Public read access for visitors
drop policy if exists "Public can read site_content" on public.site_content;
create policy "Public can read site_content"
  on public.site_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

-- Authenticated admin write access
drop policy if exists "Authenticated can insert site_content" on public.site_content;
create policy "Authenticated can insert site_content"
  on public.site_content
  for insert
  to authenticated
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated can update site_content" on public.site_content;
create policy "Authenticated can update site_content"
  on public.site_content
  for update
  to authenticated
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated can insert projects" on public.projects;
create policy "Authenticated can insert projects"
  on public.projects
  for insert
  to authenticated
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated can update projects" on public.projects;
create policy "Authenticated can update projects"
  on public.projects
  for update
  to authenticated
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated can delete projects" on public.projects;
create policy "Authenticated can delete projects"
  on public.projects
  for delete
  to authenticated
  using (auth.role() = 'authenticated');

-- 4. Storage Bucket for About & Project Images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view portfolio-media" on storage.objects;
create policy "Public can view portfolio-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated can upload portfolio-media" on storage.objects;
create policy "Authenticated can upload portfolio-media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated can update portfolio-media" on storage.objects;
create policy "Authenticated can update portfolio-media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'portfolio-media')
  with check (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated can delete portfolio-media" on storage.objects;
create policy "Authenticated can delete portfolio-media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'portfolio-media');

-- 5. Seed Initial Content & Projects (idempotent)
insert into public.site_content (id)
values ('main')
on conflict (id) do nothing;

insert into public.projects (title, category, description, thumbnail_url, mockup_type, tech, live_url, github_url, sort_order)
select
  seed.title,
  seed.category,
  seed.description,
  seed.thumbnail_url,
  seed.mockup_type,
  seed.tech,
  seed.live_url,
  seed.github_url,
  seed.sort_order
from (
  values
    (
      'SayurMart',
      'Full-Stack',
      'An online fresh produce marketplace connecting consumers directly with local farmers and suppliers, featuring a searchable catalog, online ordering, and product and order management.',
      'assets/sayurmart.webp',
      null,
      '["TypeScript", "Next.js", "Tailwind CSS", "HeroUI", "TanStack Query", "Supabase"]'::jsonb,
      'https://fe-sayurmart.vercel.app/',
      null,
      1
    ),
    (
      'Portfolio Website',
      'Frontend',
      'A personal developer portfolio designed with responsive grid architecture, accessible dark and light themes, scroll-spy navigation, and smooth motion preferences.',
      null,
      'portfolio',
      '["HTML5", "CSS3", "JavaScript"]'::jsonb,
      '#home',
      null,
      2
    ),
    (
      'Task Management App',
      'Web App',
      'A collaborative task board application featuring drag-and-drop workflow columns, real-time state synchronization, and responsive mobile-friendly controls.',
      null,
      'taskapp',
      '["Vue.js", "Firebase", "Tailwind CSS"]'::jsonb,
      null,
      null,
      3
    )
) as seed(title, category, description, thumbnail_url, mockup_type, tech, live_url, github_url, sort_order)
where not exists (select 1 from public.projects);

-- 6. Admin-Only Private Job Tracker Table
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

revoke all on public.job_tracker from anon;
grant select, insert, update, delete on public.job_tracker to authenticated;

alter table public.job_tracker enable row level security;

drop policy if exists "Admin only select job_tracker" on public.job_tracker;
create policy "Admin only select job_tracker"
  on public.job_tracker for select to authenticated
  using (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  );

drop policy if exists "Admin only insert job_tracker" on public.job_tracker;
create policy "Admin only insert job_tracker"
  on public.job_tracker for insert to authenticated
  with check (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  );

drop policy if exists "Admin only update job_tracker" on public.job_tracker;
create policy "Admin only update job_tracker"
  on public.job_tracker for update to authenticated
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
  on public.job_tracker for delete to authenticated
  using (
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'rikiteguh.m22@gmail.com'
  );
