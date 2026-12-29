-- NutriQuest Kroger hand-off schema. Run once in Supabase → SQL Editor (safe to re-run).
--
-- Two private tables back the `kroger` Edge Function:
--
--   kroger_links         one row per browser "link key" (the browser holds a random 32-byte key;
--                        only its SHA-256 hash is stored here) with the shopper's Kroger OAuth
--                        access + refresh tokens. Tokens are written and read ONLY by the Edge
--                        Function's service-role client — never by the browser.
--   kroger_oauth_states  short-lived (10 min) PKCE verifiers waiting for Kroger's sign-in redirect,
--                        keyed by the SHA-256 hash of the signed `state` value.
--
-- RLS is enabled with no anon/authenticated policies or grants, so the publishable key in the
-- website cannot read or write either table. Only service_role (the Edge Function) can.

create table if not exists public.kroger_links (
  id text primary key check (id ~ '^[0-9a-f]{64}$'),
  access_token text not null,
  refresh_token text,
  expires_at timestamptz not null,
  scope text,
  store_id text,
  store_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.kroger_oauth_states (
  state_hash text primary key check (state_hash ~ '^[0-9a-f]{64}$'),
  link_id text not null check (link_id ~ '^[0-9a-f]{64}$'),
  code_verifier text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create index if not exists kroger_oauth_states_expires_idx on public.kroger_oauth_states (expires_at);

alter table public.kroger_links enable row level security;
alter table public.kroger_oauth_states enable row level security;

-- Supabase normally grants new public tables to anon/authenticated by default; take those
-- privileges away explicitly so the website's publishable key can't touch the tokens.
revoke all on table public.kroger_links from anon, authenticated;
revoke all on table public.kroger_oauth_states from anon, authenticated;

grant select, insert, update, delete on table public.kroger_links to service_role;
grant select, insert, update, delete on table public.kroger_oauth_states to service_role;
