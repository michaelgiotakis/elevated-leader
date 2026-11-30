-- Freedom By Design Diagnostic: one row per completed diagnostic, plus a log of every email sent.
-- Only the website's server (service role key) reads or writes these tables. Row level security is
-- on with no policies, so the public browser key can't touch them.

create table if not exists public.fbd_diagnostics (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  first_name text not null,
  email text not null,

  -- Consent (spec: yes/no, timestamp, wording shown, page)
  consent boolean not null default false,
  consent_at timestamptz,
  consent_text text,
  consent_page text,

  -- Raw answers. Results are rebuilt from these, so the results link always matches the engine.
  c1 smallint not null,
  c2 smallint not null,
  c3 smallint[] not null,
  c4 smallint not null,
  answers smallint[] not null,

  -- Summary columns, flat and readable, for exports and a later CRM.
  result_type text not null,
  focus_areas text,
  area_lead smallint,
  area_design smallint,
  area_operate smallint,
  dimension_totals jsonb not null,
  goal text,
  instinct text,
  depends_on text,
  effort_return text,

  -- Where she came from
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  referrer text,

  -- Email lists
  sequence_stopped_at timestamptz,
  sequence_stop_reason text,
  unsubscribed_at timestamptz,

  -- Booking
  booked_at timestamptz,
  booking jsonb,
  prep_notes jsonb
);

create index if not exists fbd_diagnostics_email_idx on public.fbd_diagnostics (lower(email));
create index if not exists fbd_diagnostics_created_idx on public.fbd_diagnostics (created_at);

create table if not exists public.fbd_email_sends (
  id bigint generated always as identity primary key,
  diagnostic_id uuid not null references public.fbd_diagnostics (id) on delete cascade,
  kind text not null check (kind in ('day0', 'day2', 'day5', 'day9')),
  sent_at timestamptz not null default now(),
  resend_id text,
  error text,
  unique (diagnostic_id, kind)
);

alter table public.fbd_diagnostics enable row level security;
alter table public.fbd_email_sends enable row level security;
