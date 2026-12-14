-- StudySprint schema. Run by hand in the Supabase SQL editor.
-- If a `decks` table already exists, reconcile it with this file first.

create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null
    check (btrim(name) <> '' and char_length(name) <= 80),
  created_at timestamptz not null default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks (id) on delete cascade,
  front text not null
    check (btrim(front) <> '' and char_length(front) <= 200),
  back text not null
    check (btrim(back) <> '' and char_length(back) <= 200),
  box smallint not null default 1
    check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_id_idx on cards (deck_id);

-- No policies: only the server, using the secret key, can read or write.
alter table decks enable row level security;
alter table cards enable row level security;

-- Newer Supabase projects don't grant API roles access to new tables.
-- Grant only the server's role; anon and authenticated stay locked out.
grant select, insert, update, delete on table public.decks, public.cards to service_role;
