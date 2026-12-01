-- Men's version of the diagnostic on /m (1 December 2026). Every entry records which
-- version was taken: 'w' (the original, for women) or 'm' (men).
alter table fbd_diagnostics
  add column if not exists audience text not null default 'w' check (audience in ('w', 'm'));
