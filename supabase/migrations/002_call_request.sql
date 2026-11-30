-- Booking replaced by a call request (spec, 1 December 2026): mobile number on the email
-- screen, and a "Request my results call" form that a founder answers by phone.
alter table fbd_diagnostics
  add column if not exists phone text,
  add column if not exists call_requested_at timestamptz,
  add column if not exists call_best_time text[],
  add column if not exists call_topic text,
  add column if not exists prep_notes_at timestamptz;

-- New one-off emails, each still sent at most once per diagnostic:
-- notify_new (to info@ on completion), call (to her), notify_call and notify_notes (to info@).
alter table fbd_email_sends drop constraint if exists fbd_email_sends_kind_check;
alter table fbd_email_sends
  add constraint fbd_email_sends_kind_check
  check (kind in ('day0', 'day2', 'day5', 'day9', 'notify_new', 'call', 'notify_call', 'notify_notes'));
