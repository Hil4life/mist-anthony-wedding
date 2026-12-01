-- Run this entire script in Supabase Dashboard → SQL Editor → New query.
create table if not exists public.wedding_rsvps (
  id bigint generated always as identity primary key,
  full_name text not null check (char_length(trim(full_name)) between 1 and 120),
  email text null check (email is null or char_length(email) <= 254),
  attending boolean not null default true,
  guest_count integer not null default 1 check (guest_count between 0 and 6),
  meal_preference text null check (meal_preference is null or meal_preference in ('standard','vegetarian','vegan','other')),
  message text null check (message is null or char_length(message) <= 1000),
  created_at timestamptz not null default now()
);

alter table public.wedding_rsvps enable row level security;

-- Public guests may submit an RSVP, but cannot read, update, or delete guest records.
drop policy if exists "Guests can submit RSVP" on public.wedding_rsvps;
create policy "Guests can submit RSVP"
  on public.wedding_rsvps for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) between 1 and 120
    and guest_count between 0 and 6
    and (message is null or char_length(message) <= 1000)
  );

grant insert on public.wedding_rsvps to anon, authenticated;
