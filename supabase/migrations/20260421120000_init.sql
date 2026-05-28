-- Bright Space Cleaners — initial schema
-- Run in Supabase SQL editor or via supabase db push

create extension if not exists "pgcrypto";

-- Profiles (linked to auth.users)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'role', 'customer')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = uid and p.role = 'admin'
  );
$$;

-- Packages
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_description text,
  description text,
  base_price_cents integer not null check (base_price_cents >= 0),
  estimated_hours numeric(5,2),
  inclusions jsonb not null default '[]'::jsonb,
  ideal_use_case text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Key-value settings (pricing rules, notifications, business, booking/payment, sms placeholder)
create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- Quotes
create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  inputs jsonb not null,
  calculation jsonb not null,
  customer_name text,
  customer_email text,
  customer_phone text,
  converted boolean not null default false,
  created_at timestamptz not null default now()
);

-- Customers
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  email text,
  phone text,
  full_name text,
  address_line1 text,
  address_line2 text,
  city text,
  state text,
  postal_code text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index customers_email_unique on public.customers (email) where email is not null;

-- Bookings
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid references public.quotes (id) on delete set null,
  customer_id uuid references public.customers (id) on delete set null,
  status text not null default 'new'
    check (status in ('new', 'pending_payment', 'confirmed', 'completed', 'cancelled')),
  scheduled_date date not null,
  time_window text not null,
  package_slug text,
  service_details jsonb not null default '{}'::jsonb,
  contact jsonb not null default '{}'::jsonb,
  address jsonb not null default '{}'::jsonb,
  special_notes text,
  payment_preference text check (payment_preference in ('full', 'deposit')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index bookings_scheduled_date_idx on public.bookings (scheduled_date);
create index bookings_status_idx on public.bookings (status);

-- Payments
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  stripe_checkout_session_id text,
  stripe_payment_intent_id text,
  amount_cents integer not null check (amount_cents >= 0),
  payment_type text not null check (payment_type in ('full', 'deposit')),
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'succeeded', 'failed', 'refunded', 'partially_refunded')),
  refund_status text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index payments_booking_id_idx on public.payments (booking_id);

-- RLS
alter table public.profiles enable row level security;
alter table public.packages enable row level security;
alter table public.site_settings enable row level security;
alter table public.quotes enable row level security;
alter table public.customers enable row level security;
alter table public.bookings enable row level security;
alter table public.payments enable row level security;

-- Profiles: users read/update own
create policy profiles_select_own on public.profiles
  for select using (auth.uid() = id);
create policy profiles_update_own on public.profiles
  for update using (auth.uid() = id);

-- Packages: public sees active; admins see/manage all
create policy packages_select on public.packages
  for select using (is_active = true or public.is_admin(auth.uid()));
create policy packages_admin_insert on public.packages
  for insert with check (public.is_admin(auth.uid()));
create policy packages_admin_update on public.packages
  for update using (public.is_admin(auth.uid()));
create policy packages_admin_delete on public.packages
  for delete using (public.is_admin(auth.uid()));

-- Site settings: admin only
create policy site_settings_admin_all on public.site_settings
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- Quotes: admin read/update; no direct client insert (use service role)
create policy quotes_admin_select on public.quotes
  for select using (public.is_admin(auth.uid()));
create policy quotes_admin_update on public.quotes
  for update using (public.is_admin(auth.uid()));

-- Customers & bookings & payments: admin only
create policy customers_admin_all on public.customers
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy bookings_admin_all on public.bookings
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy payments_admin_all on public.payments
  for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- Seed packages
insert into public.packages (slug, name, short_description, description, base_price_cents, estimated_hours, inclusions, ideal_use_case, sort_order) values
(
  'basic-clean',
  'Basic Clean',
  'Reliable upkeep for homes that need a refresh on a regular cadence.',
  'Our Basic Clean keeps high-traffic areas fresh, surfaces dusted, and bathrooms and kitchens guest-ready—perfect when you want consistent sparkle without the deep detail work.',
  12900,
  2.5,
  '["Dusting reachable surfaces","Kitchen counters & exterior appliances","Bathroom vanities, toilets, tubs/showers (standard)","Floors vacuumed & mopped","Trash emptied","Light tidying"]'::jsonb,
  'Busy families and professionals who want dependable maintenance cleaning.',
  1
),
(
  'deep-clean',
  'Deep Clean',
  'A top-to-bottom reset for kitchens, baths, and living spaces.',
  'Deep cleaning targets built-up grime, detailed baseboards, inside microwave, and extra attention in kitchens and baths. Ideal before hosting, after travel, or when it has been a while.',
  24900,
  5,
  '["Everything in Basic Clean","Baseboards & door frames","Interior windowsills","Inside microwave","Detailed bathroom scrub","Kitchen grease-prone areas","Light fixture dusting"]'::jsonb,
  'Seasonal refreshes, post-winter buildup, or first-time service.',
  2
),
(
  'move-in-out',
  'Move In / Move Out',
  'Empty-home detail so you can focus on boxes, not baseboards.',
  'Designed for transitions: cabinets wiped, appliances exteriors, closets vacuumed, and thorough bath/kitchen attention so the space is ready for keys or photos.',
  31900,
  6,
  '["Everything in Deep Clean","Inside empty cabinets & drawers (as accessible)","Closets vacuumed","Garage entry sweep","Extra attention on kitchens & baths"]'::jsonb,
  'Lease turnovers, new home move-ins, and listing prep.',
  3
),
(
  'recurring-cleaning',
  'Recurring Cleaning',
  'Scheduled visits with frequency discounts to keep your home consistently clean.',
  'Choose weekly, biweekly, or monthly service. We maintain your priorities list and adjust seasonally—same trusted team rhythm where available.',
  11900,
  2.5,
  '["Custom priority checklist","Kitchen & baths maintained","Floors cared for each visit","Bedding refresh (upon request)","Discounted recurring rates"]'::jsonb,
  'Households that want set-it-and-forget-it cleanliness.',
  4
),
(
  'custom-cleaning',
  'Custom Cleaning',
  'Tell us what matters most—we build scope around your home.',
  'Start from any base package and layer add-ons, room counts, and condition level. Perfect for unique layouts, short-term rentals, or blended needs.',
  14900,
  3,
  '["Personalized scope","Add-ons available","Flexible scheduling","Local Cleveland-area service"]'::jsonb,
  'Homes with specific priorities, rentals, or blended service needs.',
  5
);

-- Default site settings
insert into public.site_settings (key, value) values
(
  'pricing_rules',
  '{
    "baseBedroomsIncluded": 2,
    "baseBathroomsIncluded": 2,
    "bedroomUpchargeCents": 1800,
    "bathroomUpchargeCents": 2200,
    "homeTypeMultipliers": {
      "apartment": 0.92,
      "condo": 0.95,
      "townhome": 1,
      "single_family": 1.05,
      "large_home": 1.12
    },
    "sqftTiers": [
      { "maxSqft": 1200, "upchargeCents": 0 },
      { "maxSqft": 1800, "upchargeCents": 2500 },
      { "maxSqft": 2500, "upchargeCents": 5500 },
      { "maxSqft": 99999, "upchargeCents": 9500 }
    ],
    "frequencyDiscounts": {
      "one_time": 0,
      "weekly": 0.12,
      "biweekly": 0.08,
      "monthly": 0.05
    },
    "conditionSurcharges": {
      "light": 0,
      "standard": 0,
      "heavy": 0.12,
      "restoration": 0.22
    },
    "addOns": [
      { "id": "inside_oven", "name": "Inside oven", "priceCents": 4500 },
      { "id": "inside_fridge", "name": "Inside refrigerator", "priceCents": 4500 },
      { "id": "interior_windows", "name": "Interior windows (up to 10)", "priceCents": 6500 },
      { "id": "basement", "name": "Basement clean add-on", "priceCents": 5500 },
      { "id": "laundry", "name": "Laundry (1 load fold/hang)", "priceCents": 2500 },
      { "id": "pets", "name": "Pet hair deep pass", "priceCents": 3500 }
    ],
    "depositEnabled": true,
    "depositPercent": 30,
    "depositMinimumCents": 7500
  }'::jsonb
),
(
  'notification_emails',
  '{
    "quoteRecipients": ["hello@brightspacecleaners.com"],
    "bookingRecipients": ["hello@brightspacecleaners.com"],
    "paymentRecipients": ["hello@brightspacecleaners.com"]
  }'::jsonb
),
(
  'business',
  '{
    "businessName": "Bright Space Cleaners",
    "phone": "(440) 555-0198",
    "supportEmail": "hello@brightspacecleaners.com",
    "serviceAreas": ["North Ridgeville","Avon","Bay Village","North Olmsted","Westlake","Strongsville","Greater Cleveland"]
  }'::jsonb
),
(
  'booking_payment',
  '{
    "allowDeposit": true,
    "defaultPaymentPreference": "deposit",
    "timeWindows": ["8:00–11:00 AM","11:00 AM–2:00 PM","2:00–5:00 PM"],
    "sms": { "enabled": false, "provider": null, "notes": "Wire Twilio/MessageBird here when ready." }
  }'::jsonb
);

comment on table public.site_settings is 'Admin-editable configuration: pricing_rules, notification_emails, business, booking_payment';
