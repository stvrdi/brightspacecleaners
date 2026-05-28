-- Hybrid architecture: Housecall Pro for operations; Supabase for site content, leads, analytics.
-- Admin users continue to use public.profiles (role = 'admin'); no separate users_admin table.

alter table public.packages
  add column if not exists housecall_booking_url text,
  add column if not exists housecall_service_id text;

create table if not exists public.package_features (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages (id) on delete cascade,
  label text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists package_features_package_id_idx on public.package_features (package_id);

create table if not exists public.service_areas (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  show_on_homepage boolean not null default true,
  show_in_footer boolean not null default true,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quote_leads (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'converted', 'archived')),
  full_name text not null,
  email text not null,
  phone text,
  postal_code text,
  package_slug text,
  source_path text,
  message text,
  form_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists quote_leads_status_idx on public.quote_leads (status);
create index if not exists quote_leads_created_idx on public.quote_leads (created_at desc);

create table if not exists public.booking_referrals (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('cta_click', 'handoff')),
  cta_id text,
  source_path text,
  package_slug text,
  target_url text,
  referrer text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists booking_referrals_created_idx on public.booking_referrals (created_at desc);

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  full_name text not null,
  email text not null,
  phone text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Site integration keys (merge in app if missing)
insert into public.site_settings (key, value)
values
  (
    'housecall_pro',
    '{"defaultBookingUrl":"","embedUrl":"","embedEnabled":false,"notes":"Set default booking URL from Housecall Pro Online Booking."}'::jsonb
  ),
  (
    'cta_config',
    '{"getQuotePath":"/quote","bookNowPath":"/book","quoteSuccessMessage":"Thank you—we will follow up shortly."}'::jsonb
  ),
  (
    'hero_ui',
    '{"trustStripEnabled":true}'::jsonb
  )
on conflict (key) do nothing;

insert into public.service_areas (name, slug, show_on_homepage, show_in_footer, sort_order) values
  ('North Ridgeville', 'north-ridgeville', true, true, 1),
  ('Avon', 'avon', true, true, 2),
  ('Bay Village', 'bay-village', true, true, 3),
  ('North Olmsted', 'north-olmsted', true, true, 4),
  ('Westlake', 'westlake', true, true, 5),
  ('Strongsville', 'strongsville', true, true, 6),
  ('Rocky River', 'rocky-river', true, true, 7),
  ('Fairview Park', 'fairview-park', true, true, 8)
on conflict (slug) do nothing;

alter table public.package_features enable row level security;
alter table public.service_areas enable row level security;
alter table public.quote_leads enable row level security;
alter table public.booking_referrals enable row level security;
alter table public.contact_submissions enable row level security;

create policy package_features_admin_all on public.package_features
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

create policy package_features_public_read on public.package_features
  for select using (
    exists (
      select 1 from public.packages p
      where p.id = package_features.package_id and p.is_active = true
    )
  );

create policy service_areas_admin_all on public.service_areas
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

create policy service_areas_public_read on public.service_areas
  for select using (
    is_active = true
    and (show_on_homepage = true or show_in_footer = true)
  );

create policy quote_leads_admin_all on public.quote_leads
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

create policy booking_referrals_admin_select on public.booking_referrals
  for select using (public.is_admin(auth.uid()));

create policy contact_submissions_admin_all on public.contact_submissions
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

comment on table public.quote_leads is 'Pre-booking quote intent from the marketing site.';
comment on table public.booking_referrals is 'CTA clicks and Housecall Pro handoffs for conversion analytics.';
comment on table public.contact_submissions is 'Contact form rows; operational booking lives in Housecall Pro.';
