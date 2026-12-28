-- NutriQuest Pro billing schema. Run once in Supabase → SQL Editor (safe to re-run).
--
-- `subscriptions` is READ-ONLY for the browser. Users may read only their own row, and there are
-- no insert/update/delete policies or grants: only the `billing` Edge Function's service-role
-- client (after a signature-verified Stripe webhook) can change plan access.

create table if not exists public.subscriptions (
  id uuid primary key references auth.users on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  status text not null default 'inactive',
  billing_interval text check (billing_interval in ('month', 'year')),
  renews_at timestamptz,
  cancel_at_period_end boolean not null default false,
  stripe_customer_id text,
  stripe_subscription_id text,
  updated_at timestamptz not null default now()
);

create index if not exists subscriptions_stripe_customer_idx on public.subscriptions (stripe_customer_id);
create index if not exists subscriptions_stripe_subscription_idx on public.subscriptions (stripe_subscription_id);

alter table public.subscriptions enable row level security;

drop policy if exists "read own subscription" on public.subscriptions;
create policy "read own subscription" on public.subscriptions
  for select using ((select auth.uid()) = id);

-- Read-only for signed-in users: no insert/update/delete grants or policies.
revoke all on table public.subscriptions from anon, authenticated;
grant select on table public.subscriptions to authenticated;

-- The billing Edge Function writes with the service role. Supabase stopped granting new tables
-- in `public` to service_role automatically (30 Oct 2026), so grant it explicitly. Without this
-- Checkout fails with "Couldn't save the billing profile: permission denied for table subscriptions".
grant select, insert, update, delete on table public.subscriptions to service_role;

-- One row per existing user (backfill), and a row for every new user.
insert into public.subscriptions (id) select id from auth.users on conflict (id) do nothing;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  insert into public.subscriptions (id) values (new.id) on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------------------------
-- OWNER TOOLS (run by hand in the SQL Editor only — the website can never do these).
-- Handy for testing Pro without Stripe, or giving someone access / support.
--
-- Give an account Pro by hand (the next page load picks it up):
--   update public.subscriptions
--      set plan = 'pro', status = 'active', billing_interval = 'month',
--          renews_at = now() + interval '1 month', updated_at = now()
--    where id = (select id from auth.users where email = 'person@example.com');
--
-- Remove it again (unless Stripe later sends an update for a live subscription):
--   update public.subscriptions
--      set plan = 'free', status = 'inactive', billing_interval = null, renews_at = null,
--          cancel_at_period_end = false, updated_at = now()
--    where id = (select id from auth.users where email = 'person@example.com');
--
-- Check who is Pro right now:
--   select u.email, s.plan, s.status, s.billing_interval, s.renews_at, s.cancel_at_period_end
--     from public.subscriptions s join auth.users u on u.id = s.id
--    where s.plan = 'pro';
