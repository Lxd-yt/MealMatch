# MealMatch

A clean, multi-page static web app that helps you find real meals near you based on what you like, what you want to avoid, your target calories and protein, your diet preferences, and your ZIP code.

**Live site:** <https://lxd-yt.github.io/MealMatch/> · **Latest release:** [v1.1.0](https://github.com/Lxd-yt/MealMatch/releases/tag/v1.1.0) · **First launch:** [v1.0.0](https://github.com/Lxd-yt/MealMatch/releases/tag/v1.0.0)

No build step, no framework, no server. Open it and go — accounts use a free Supabase project (public settings live in `supabase-config.js`; see *Accounts* below).

## Pages
1. **Sign In (`index.html`)** — Create an account or sign in with email and password (real Supabase accounts: email confirmation link, then your preferences, favourites, delivery address and saved location follow you across devices). Mark DoorDash / Grubhub / Uber Eats as "connected" to remember which apps you use — no real account linking, see *Ordering* below.
2. **Preferences (`preferences.html`)** — Choose likes and dislikes (with custom additions), slide target calories (`250–1200 kcal`) and protein (`10–80g`), and pick diet options.
3. **Location (`location.html`)** — Enter a 5-digit US ZIP code to pull real nearby restaurants from OpenStreetMap, or use the **Search restaurants** bar to find a restaurant by name without a ZIP. Names are matched against 570 US chains, and clicking any restaurant loads its full real menu; if nothing is found you'll see *"Oops... We couldn't find your next meal here."* The search filters as you type, lists nearby ZIP matches first, then chain cards (with the chain's food category and how many database items it has), and offers a live Open Food Facts lookup for any other restaurant name. Typing a food category or keyword ("burgers", "wings", "pizza", "tacos", "sandwiches", "salads", "asian", "breakfast", "desserts", "coffee", "ice cream", "specialty") lists every curated chain in that category, and the start screen has matching category chips.
4. **Find Meals (`meals.html`)** — Every real item from the selected restaurant's menu (no cap), or browse/search across 10,000+ real items from 176 chains. Sort by best match, protein, calories or saved favorites; filter by food category; open a meal for macros and ingredients. Each meal has an **Order This Meal** button.
5. **Confirm Your Order (`order.html`)** — Pick the delivery app (DoorDash, Grubhub or Uber Eats), check the delivery address, review the summary, tick the confirmation box, then confirm in a final sheet. MealMatch opens that app's site in a new tab so you finish with the account and card already on file there. The last hand-off is remembered so the page can show it again after a reload.
6. **MealMatch Pro — Upgrade (`upgrade.html`)** — The paid tier: current plan status, monthly/yearly pricing, Stripe Checkout buttons and **Manage billing** (Stripe customer portal). Also lists every Pro feature with links to try them.
7. **MealMatch Pro — Meal Planner (`plan.html`)** — Builds a 3, 5, 7 or 14-day plan (2–5 meals a day) from real menu items for your daily calorie and protein goals. Swap any meal, save up to 5 plans to your account, copy as text or print. Locked behind a paywall for non-Pro visitors.
8. **MealMatch Pro — Compare (`compare.html`)** — Lines up to three real meals side by side (calories, protein, protein per 100 kcal, carbs, fat) with the best value in each row highlighted. Locked behind a paywall for non-Pro visitors.

**MealMatch Pro** adds the features in pages 6–8 plus advanced filters/sorts on Find Meals — see *MealMatch Pro* below.

## Accounts (Supabase)
Sign In / Create Account use **Supabase Auth** (email + password) and a `profiles` table for each user's MealMatch data. The browser talks to Supabase directly; there is no server of our own. (this is only for owners)

**Project setup** (once, in the Supabase dashboard):
1. Create a free project and copy the **Project URL** and **Publishable key** (`sb_publishable_…`) from **Connect** (or Settings → API Keys) into `supabase-config.js`. The publishable key is meant to be public. Do **not** put the secret key (`sb_secret_…`) or database password in the repo.
2. **Authentication → URL Configuration**: set **Site URL** to where the site is hosted (e.g. `http://localhost:8765` while testing, `https://<user>.github.io/<repo>/` in production) and add it under **Redirect URLs**. The email-confirmation link sends people back to the Site URL.
3. **SQL Editor** — run this (idempotent parts can be re-run):

```sql
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  prefs jsonb not null default '{}'::jsonb,
  favorites jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "read own profile"   on public.profiles for select using ((select auth.uid()) = id);
create policy "insert own profile" on public.profiles for insert with check ((select auth.uid()) = id);
create policy "update own profile" on public.profiles for update using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Signed-in users need table privileges as well as RLS policies (tables created in the SQL
-- Editor don't get these automatically). Without this every profile read/write fails with
-- "permission denied for table profiles".
grant usage on schema public to authenticated;
grant select, insert, update on table public.profiles to authenticated;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users for each row execute function public.handle_new_user();
```

**How the app behaves:**
- **Create Account**: if *Confirm email* is on (the default), Supabase sends a link and there is no session until it's clicked — the page says so and switches to Sign In. Clicking the link returns to the Site URL with tokens in the URL; the page picks up the session and continues to Preferences. If *Confirm email* is off, sign-up signs you in immediately.
- **Returning account**: the saved profile (`prefs`: preferences, connections, delivery address, location; `favorites`: meal ids) replaces this device's copy.
- **New account**: whatever is on this device (defaults, or edits made before signing up) is uploaded to the empty profile row.
- **Saving**: every later change (preferences, favourites, location, address, delivery toggles, order pending/last) is pushed to `profiles` about 0.7 s after it happens; identical snapshots aren't re-sent. If a push fails the local copy is kept and the next change retries. If the profile couldn't be read on sign-in, pushes stay off for that page load so local data can't overwrite the account.
- **Sign out** calls Supabase sign-out, then removes the account's data from this browser (preferences, favourites, address, uploaded photos); cached public menus stay. `localMenus` and uploaded images are not stored on the account.
- **Limits/notes**: Supabase's free tier allows 50,000 monthly active users and 500 MB database; free projects pause after a week without activity (resume from the dashboard). The built-in email sender is rate-limited for testing — connect your own SMTP before real users. If the supabase-js CDN is blocked, Sign In shows "Accounts are unavailable" rather than falling back to demo mode. Legacy `anon` / `service_role` keys are being retired by Supabase in early 2027; this project uses the publishable/secret key pair.
- **If someone can't sign in or sign up (owner checklist)**:
  1. **Authentication → Users** — find their email. "Waiting for verification" means the account exists but the confirmation link was never clicked, so password sign-in is refused. Open the user's menu and **confirm the email** (or delete the unconfirmed user and re-create it with **Add user → Create new user** and *Auto Confirm User* on, giving them a password to sign in with). No email is needed for that.
  2. **Sign-up says `429` / "email rate limit exceeded" (`over_email_send_rate_limit`)** — Supabase's built-in sender allows **2 emails per hour for the whole project** and only delivers to the organisation's team members; every sign-up or "Resend confirmation email" attempt needs one. Others can't receive a confirmation link until a **custom SMTP** sender is connected (Authentication → Emails/SMTP settings — Resend, Brevo, Postmark and SendGrid all have free tiers), after which the limit becomes 30/hour and any address can be emailed. Turn *Confirm email* off only while testing.
  3. **Signing in never sends an email** — after a failed sign-in that looks like an unconfirmed account, the page offers **Resend confirmation email** (`MealMatch.auth.resendConfirmation`), which reports the same rate-limit limit if the hourly cap is reached.

## MealMatch Pro (paid tier)
A subscription tier on top of the free app. Free accounts keep everything that was free before (real menus, match scores, favourites, profile sync, delivery hand-off). Pro adds:

- **Meal planner (`plan.html`)** — builds a 3, 5, 7 or 14-day plan with 2–5 meals a day from real menu items that fit your daily calorie and protein targets (`planner.js`). It uses only verified items with published nutrition, **hard-excludes** anything matching your dislikes, requires **every** selected diet tag, and skips sauces/dips/drinks. Picks are seeded (same settings + same seed = same plan; *New picks* uses a new seed), avoid repeating an item within a day, and spread across chains. Swap fills a slot with the next-best real item; Save stores up to 5 named plans in `state.mealPlans` (synced with your account profile); Copy as text and Print use the same plan.
- **Pro filters and sorts on Find Meals (`meals.html`)** — max carbs, max fat, minimum protein per 100 kcal ("protein density", g per 100 kcal), strictly hide anything containing a dislike, and three extra sorts: **Protein per 100 kcal**, **Lowest Carbs**, **Lowest Fat**. Filters/sorts only apply while Pro is active. Non-Pro visitors see the chips with a `PRO` tag and the panel shows a **Go Pro** prompt.
- **Side-by-side compare (`compare.html`)** — pick up to 3 meals (＋ Compare on any card, or search inside the compare page); the table shows calories, protein, protein per 100 kcal, carbs, fat, serving basis, source and category, with the best value in each row highlighted and a "Quick read" strip. The selection is stored only in this browser (`localStorage` key `mealmatch_compare_v1`).
- **Upgrade page (`upgrade.html`)** — plan status (`MealMatch.pro.describe()`), monthly/yearly pricing cards, Stripe Checkout, **Manage billing** (Stripe customer portal), checkout-return handling (`?checkout=success` polls the `subscriptions` row a few times and flips the page to Pro when the webhook lands; `?checkout=cancelled` says nothing was charged).

**Prices:** defaults are **$4.99/month** or **$39.99/year**. The labels live in `supabase-config.js` (`billing.monthly` / `billing.yearly`); the amounts actually charged come from `supabase/functions/billing/index.ts` (`PLANS`: month 499, year 3999 US cents). To change the price, edit both — or (preferred) create prices in the Stripe Dashboard and set the `STRIPE_PRICE_MONTHLY` / `STRIPE_PRICE_YEARLY` secrets; the built-in amounts are then ignored.

**How billing works (no Stripe key in the website):**
- One Supabase Edge Function, **`billing`** (`supabase/functions/billing/index.ts`), does everything:
  - Browser calls with the user's Supabase session in `Authorization`: `{ action: "checkout", interval: "month" | "year" }` → `{ url }` (Stripe Checkout, `mode=subscription`, `client_reference_id` + metadata `user_id`), or `{ action: "portal" }` → `{ url }` (Stripe billing portal). The function verifies the session itself (`auth.getUser(token)` with the service-role client) and creates/reuses a Stripe customer (`Idempotency-Key: mm-customer-<userId>`; a Stripe `resource_missing` customer — e.g. old test-mode id after switching to live — is recreated once).
  - Stripe webhook calls (no Supabase session): `Stripe-Signature` header verified with HMAC-SHA256 (`STRIPE_WEBHOOK_SECRET`, 5-minute tolerance). Handles `checkout.session.completed`, `customer.subscription.created/updated/deleted` and `invoice.paid`, then **`syncSubscription` upserts the `subscriptions` row**: `plan = "pro"` while the Stripe status is `active`, `trialing` or `past_due`; anything else (`canceled`, `unpaid`, `incomplete_expired`, …) sets `plan = "free"`. `billing_interval`, `renews_at` (from `current_period_end`, top-level or on `items.data[0]`), `cancel_at_period_end` and the Stripe ids are stored too.
  - JWT verification is **off** for this function (`supabase/config.toml`: `verify_jwt = false`; or `--no-verify-jwt`), because webhooks don't carry a Supabase session — the function does its own checks for both kinds of caller.
  - Error codes the browser understands: `not_configured` (secrets missing → "Payments aren't switched on yet…"), `already_subscribed` (→ opens the portal instead), `no_customer`, `unauthorized`, `bad_interval`, `bad_action`, `server_error`.
- **`public.subscriptions` is read-only for users** (`supabase/billing.sql`): RLS has a select-own-row policy only, `revoke all` from `anon, authenticated`, `grant select` to `authenticated`; no insert/update/delete policies or grants exist for those roles, so the browser can never grant itself Pro. Only the function's service-role client (never shipped to the browser) writes it, via an explicit `grant select, insert, update, delete ... to service_role` (Supabase stopped auto-granting new `public` tables to `service_role` on 30 Oct 2026, so the table must be granted to it by hand).
- The browser reads its own row in `MealMatch.auth.pullSubscription(user)` (called on sign-in and by `MealMatch.billing.refresh()`) and stores `state.subscription` locally. `MealMatch.pro.isPro()` is true only for a signed-in **real** Supabase account (`state.user.mode === "supabase"`) whose row says `plan === "pro"` — demo accounts can't buy or use Pro. The plan is reset to free whenever a session is adopted, forgotten or signed out, so one account's Pro never leaks to the next.
- **Honest limitation:** the Pro features are gated in browser JavaScript. Someone who edits the page's JS or `localStorage` can unlock the Pro *screens* on their own device, but there is nothing secret behind them — the planner and comparison run entirely in the browser on public menu data — and they can never change their `subscriptions` row, skip Stripe, or get a checkout/portal link for an account that isn't theirs. Any future feature that costs money to run (e.g. a server-side AI call) must check the `subscriptions` row on the server, not trust the browser.

### Owner setup checklist — payments (once, in your own accounts)
The code is written and tested as far as possible offline, but **nothing can charge until these steps are done by you** (they need your Stripe and Supabase accounts; never put a Stripe secret key in this repo or in `supabase-config.js`).

1. **Stripe account** — create one at <https://dashboard.stripe.com/register> and activate it (business details + bank account). Stay in **Test mode** for now.
2. **Database** — Supabase Dashboard → SQL Editor → run the whole of `supabase/billing.sql`. It creates `public.subscriptions` + RLS (select own row only), grants the `service_role` the write access the billing function needs, backfills a row for every existing user, and replaces `handle_new_user` so new users get both a `profiles` row and a `subscriptions` row. Safe to re-run. If you ran an older copy of the file before the `service_role` grant was added, run just this once: `grant select, insert, update, delete on table public.subscriptions to service_role;`
3. **Deploy the Edge Function** — Supabase Dashboard → Edge Functions → **Deploy a new function** → name it exactly **`billing`** → paste the contents of `supabase/functions/billing/index.ts` → deploy → in the function's settings turn **Verify JWT off**. (Or with the Supabase CLI, from the repo root: `supabase functions deploy billing` — `supabase/config.toml` already has the project id and `verify_jwt = false`.)
4. **Function secrets** — Edge Functions → `billing` → Secrets: add **`STRIPE_SECRET_KEY`** = Stripe → Developers → API keys → Secret key (`sk_test_…` first) and **`STRIPE_WEBHOOK_SECRET`** (from step 5). Optional: `SITE_URL` (default `https://lxd-yt.github.io/MealMatch/`), `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_YEARLY`. `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided to the function automatically by Supabase.
5. **Stripe webhook** — Stripe Dashboard → Developers → Webhooks → **Add endpoint** → endpoint URL `https://vpaaorzqogxgwbqivosr.supabase.co/functions/v1/billing` → events **`checkout.session.completed`**, **`customer.subscription.created`**, **`customer.subscription.updated`**, **`customer.subscription.deleted`**, **`invoice.paid`** → save → reveal the **Signing secret** (`whsec_…`) and use it as `STRIPE_WEBHOOK_SECRET` in step 4.
6. **Customer portal** — Stripe Dashboard → Settings → Billing → **Customer portal** → activate it (allow customers to cancel, update payment methods, and switch between the monthly and yearly prices if you want plan switching there).
7. **Test it in Test mode** — on the live site, sign in with a real (non-demo) account → header **Go Pro ✨** → choose monthly → pay with test card `4242 4242 4242 4242` (any future expiry, any CVC/ZIP) → you return to `upgrade.html?checkout=success`, the page polls and should flip to Pro. Check: header shows **★ PRO**, `subscriptions` row has `plan = pro`, `plan.html`, `compare.html` and the Pro filters on `meals.html` are unlocked, and **Manage billing** opens the Stripe portal (cancel there → the row stays Pro until `renews_at` with `cancel_at_period_end = true`; after the period ends Stripe sends `customer.subscription.deleted` → back to Free).
8. **Go live** — finish Stripe activation, switch to **live mode**: put the live secret key (`sk_live_…`) in `STRIPE_SECRET_KEY`, add a **live-mode** webhook endpoint with the same URL and events, put its signing secret in `STRIPE_WEBHOOK_SECRET`, and activate the Customer portal in live mode too. (The function recreates a customer automatically if a stored id doesn't exist in the current Stripe mode.)
9. **Grant or remove Pro by hand (testing / support)** — run the commented SQL at the bottom of `supabase/billing.sql` in the SQL Editor (update `plan` to `pro`/`free` for a given email). The next page load picks it up; no deploy needed.

**Troubleshooting:** Edge Functions → `billing` → Logs shows every call and any Stripe error. "Couldn't save the billing profile: permission denied for table subscriptions" means the database table is missing the `service_role` grant — run `grant select, insert, update, delete on table public.subscriptions to service_role;` in the SQL Editor (newer projects don't get it automatically; see `supabase/billing.sql`). "Payments aren't switched on yet…" means the function isn't deployed yet, `STRIPE_SECRET_KEY` is missing, or the function URL is wrong. If Checkout returns to a 404 page, set the `SITE_URL` secret to your deployed site (it must end with `/MealMatch/`). If the plan doesn't flip after payment, check the webhook's delivery attempts in Stripe → Developers → Webhooks — a wrong `STRIPE_WEBHOOK_SECRET` gives `bad_signature` (400).

**Notes / limits:** only one paid tier ("Pro") with monthly and yearly intervals; promo codes can be entered on Stripe Checkout; sales tax is only handled if you enable Stripe Tax; the Edge Function could not be executed or type-checked on the machine this was built on (no Deno / Supabase CLI there), so step 7 is its first real run; custom SMTP is still required before other people can receive confirmation emails (see *Accounts* above).

## Ordering (what's real and what isn't)
- **MealMatch does not place the order for you.** DoorDash, Grubhub and Uber Eats don't offer a consumer sign-in or ordering API for outside apps; ordering access runs through their partner programs (business agreement, issued credentials, a server). So the app never asks for a delivery-app password or card number.
- The **connected** toggles on Sign In are only a remembered flag — they say which app you use, and order.html uses them to preselect an app and show a hint. (Saved to your account profile when signed in, otherwise in this browser.)
- **Order This Meal** → `order.html`: choose an app, confirm/enter the delivery address (pre-filled from your saved location or last order), tick the box, review, and press **Confirm & Open**. MealMatch opens the app's search page for that item (e.g. `https://www.doordash.com/search/store/<chain item>/`, `https://www.grubhub.com/search?query=<chain item>`, `https://www.ubereats.com/search?q=<chain item>`) in a new tab with `noopener`. The search links are built in one place — `MealMatchAPI.handoffUrl(provider, meal)` in `api.js` — so the meals page buttons and the order page always search for the same "[chain] [dish]" text. A link straight to a dish's own page on those apps needs the store ID and item ID their partner APIs issue for a given address; without partner access the search page is the closest public entry point. You find the item, set the address shown in the summary, and pay with the card on file in that app.
- If the popup is blocked, the hand-off panel stays on the page with an **Open … again** link.
- Nothing is charged by MealMatch, and nothing about the order is sent to a server — `pendingOrder` and `lastOrder` live in `localStorage`.
- **Server-side partner-order hook (placeholder):** `server/partner_order.py` is a small standard-library Python server that defines the contract a real backend would use once you have partner access. It does **not** place orders: `POST /api/partner-order` returns HTTP 501 (`partner_not_configured`, or `adapter_not_implemented` if a key is present) because provider endpoints and payloads aren't public. The app doesn't call it — the browser flow is unchanged. Run it with `python server/partner_order.py` (listens on `http://localhost:8787`; `GET /health` lists providers). Credentials, if you ever have them, go in environment variables (`MEALMATCH_PARTNER_DOORDASH_KEY`, `MEALMATCH_PARTNER_GRUBHUB_KEY`, `MEALMATCH_PARTNER_UBEREATS_KEY`) — never in the browser or in this repo. The file explains where a real adapter would go.

## Real Menu Data
- **`menus-data.js`** — generated from the live **Open Food Facts Search-a-licious** API: **10,156 branded items across 176 US chains**. The chain list starts from the original 56 hand-tuned chains, adds every chain on Wikipedia's *List of restaurant chains in the United States* and *List of fast food restaurant chains* (US section) that has usable Open Food Facts items, and then applies `tools/user_chains.json` — a curated list of ~200 requested US chains grouped into 10 food categories (Burgers & American food; Chicken & wings; Pizza; Mexican & Latin; Sandwiches & wraps; Salads, bowls & healthy-focused; Asian & international; Breakfast, brunch & bakery; Desserts, ice cream & drinks; Specialty & regional restaurants) plus Detroit Wing Company. Most of those were already recognised (127); 20 short-name variants are merged into the existing chain (Rally's → Checkers, Church's Texas Chicken → Church's Chicken, Bonchon → BonChon Chicken, Perkins, Bob Evans, Crumbl → Crumbl Cookies, Dutch Bros, 7 Brew, Bob's Big Boy → Frisch's Big Boy, …) and 49 were added as new chains. Chains with items include McDonald's, Burger King, Wendy's, Taco Bell, Chipotle, Chick-fil-A, Subway, Panera Bread, Starbucks, Panda Express, KFC, Popeyes, Domino's, Pizza Hut, Little Caesars, Papa John's, Culver's, Dairy Queen, Arby's, Jimmy John's, Jersey Mike's, Five Guys, Whataburger, In-N-Out, Jack in the Box, Sonic, Wingstop, Buffalo Wild Wings, Chili's, Olive Garden, Applebee's, IHOP, Denny's, Zaxby's, Firehouse Subs, Qdoba, Moe's, El Pollo Loco, Noodles & Company, CAVA, Dunkin', Hardee's, Carl's Jr., Del Taco, Potbelly, McAlister's Deli, White Castle, Steak 'n Shake, Cracker Barrel, Outback Steakhouse, Papa Murphy's, Bojangles, Auntie Anne's, Cinnabon, Golden Krust, Krispy Kreme, Mrs. Fields, Jamba, Tim Hortons, Peet's Coffee, Boston Market, Church's Chicken, Slim Chickens, Baskin-Robbins, Ben & Jerry's, Cold Stone Creamery, Häagen-Dazs, A&W, Frisch's Big Boy, Braum's, Checkers, Fatburger, Krystal, Smashburger, Nathan's Famous, The Halal Guys, Taco Time, Giordano's, Marco's Pizza, Round Table Pizza, Sbarro, Blimpie, Jason's Deli, Pret a Manger, Quiznos, Captain D's, Long John Silver's, BJ's Restaurant, The Cheesecake Factory, Golden Corral, Hooters, Ruby Tuesday, TGI Fridays, Waffle House, Yard House, Dickey's Barbecue Pit, Famous Dave's, Mission BBQ, Red Robin, Wahlburgers, California Pizza Kitchen, Carrabba's Italian Grill, Bonefish Grill, Joe's Crab Shack, Red Lobster, LongHorn Steakhouse, Ponderosa, Sizzler, Texas Roadhouse, Chuck E. Cheese and many more — see `api.js` (`CHAIN_DEFS`) for the full list. Products without usable nutrition are dropped.
- **570 chains are defined for matching** in `api.js` (`CHAIN_DEFS`), with the food category of the 194 user-listed chains in `CHAIN_CATEGORIES`: when a nearby OpenStreetMap restaurant's name contains one of a chain's match keys, the Location page labels it with that chain and tries to load its menu (local database + curated items + live lookup). The other 394 chains (e.g. Torchy's Tacos, The Counter, BonChon, Portillo's) have no usable Open Food Facts items yet, so they only get curated/live lookup results — clicking one still runs the live lookup and shows *"Oops..."* if Open Food Facts has nothing. Of the 49 newly added chains only six had acceptable Open Food Facts data: Casey's Pizza (48 pizza slices sold under the Casey's General Store brand), Jeni's Splendid Ice Creams (10), Breadsmith (3), Freshii (2), Snooze, an A.M. Eatery (1) and Black Rock Coffee Bar (1). The merging also surfaced a few new items on existing chains (e.g. Crumbl Cookies 1). Chains that have curated items as well (e.g. **Detroit Wing Company**, 137 items; Shake Shack, Raising Cane's) count those in the "N items in database" figure on their search card, which is the local part of what loads when you click them (before any live Open Food Facts additions).
- **How the database is built** (`tools/build_menus.py`): the original 56 chains keep their hand-tuned brand rules; added chains match when the chain name appears as a whole-word phrase in a product's brands (or the product name starts with it). User-list chains use curated `brand_keys` instead of generic auto-keys, and short/generic names (DIG, Roti, PDQ, Tender Greens, Simply Salad, Fresh Kitchen, Bibibop, &pizza, The Counter, Casey's Pizza) are `brand_only`: they match the product's **brand** field only, never a product title, so "Tender Green Sweet Peas" or "Simply salad dressing" from other brands are rejected rather than counted; `strip_prefix` tidies names like "General Store, Taco Pizza" → "Taco Pizza". Items are deduplicated per chain, brand-prefixed names are cleaned, non-food junk (gift cards, merch) is dropped, and nutrition is sanity-checked. Inputs: `tools/chain_candidates.json` (harvested Wikipedia list) and `tools/user_chains.json` (curated user list: `{name, category}` to tag an existing chain, `{name, alias_of}` to merge a short-name variant into an existing chain, or `{name, category, terms, keys, brand_keys, brand_only, strip_prefix}` for a new chain). Re-run with `python tools/build_menus.py` (~1–2 min); it rewrites `menus-data.js` and `tools/chain_final.json`, then run `python tools/write_chain_defs.py` to refresh `CHAIN_DEFS` and `CHAIN_CATEGORIES` in `api.js`.
- **`data.js`** — curated, published US chain menu items (183 items across 28 chains) merged with the database; curated entries win on name conflicts and none carries a stock photo (`image: null`, so they show **No image**). Chains with no Open Food Facts items in the database (Shake Shack, Raising Cane's, Sweetgreen, Schlotzsky's, and the 394 noted above) rely on these plus the live lookup.
- **Detroit Wing Company (137 items)** — transcribed from DWC's own published nutrition sheet (*Nutritional Info*, `detroitwingco.com/wp-content/uploads/2026/04/DWC-Nutrition-2026.pdf`, updated 4/14/2026): classic wings and boneless wings (17 flavours each), chicken tenders (20), plant-based tenders (13, tagged *Vegetarian* because DWC marks them "VT"), 2 sandwiches, 3 wraps, 3 salads, fries / cheese sticks / poutine / mac n' cheese and other sides, 4 desserts, 14 sauces, 5 rubs, 6 dips and 4 drinks. Rows are stored exactly as published (kcal, protein, carbs, fat); 4 rows that the sheet prints twice (Truffle Parm Sauce, Lemon Pepper Ranch, Spicy Ranch, Texas Toast) are stored once, and the "DWC Ranch" / "Spicy Ranch" dips are named "… Dip" to tell them apart from the wing flavours. Wings, tenders and plant-based tenders are **per single piece** (the serving basis on each card says so), and the sheet warns that items are cooked in shared oil so nothing is tagged gluten-free. Two sugar values in the PDF are obviously misprints (Chicken Tenders – Whiskey 87 g sugar vs 22 g carbs; Bleu Cheese dip) — sugar is not stored, so this doesn't affect the values shown. To refresh after DWC updates its sheet, re-extract the PDF rows and regenerate the `// ---------- DETROIT WING COMPANY ----------` block at the end of `data.js`.
- Clicking a restaurant combines **curated items + the local Open Food Facts database + a live Search-a-licious lookup**, deduplicated. Successful lookups are cached in `localStorage` (`localMenus`); failed or empty lookups are never cached, so a temporary outage can't trap you with "no menu".
- When browsing **all chains at once**, the page shows the top 300 items sorted by your best match and says so; pick a restaurant to see its complete menu.

## Images Policy
- No stock or placeholder food photos. Items only show an **official image** if the source provides one — otherwise they show **"No image"**.
- In the meal detail modal you can **upload a food photo**. It is checked in the browser with TensorFlow.js + MobileNet (`food-check.js`): food-looking photos are approved and saved locally for that item; anything that doesn't look like food is declined.

## APIs Used (No API Keys Required)
- **Zippopotam.us** (`https://api.zippopotam.us/us/{zip}`) — US ZIP code → city, state, latitude, longitude.
- **OpenStreetMap Overpass API** (`https://overpass-api.de/api/interpreter`) — real nearby restaurants around those coordinates (names, cuisine, address, distance).
- **Open Food Facts Search-a-licious** (`https://search.openfoodfacts.org/search`) — branded product/menu data and live lookups. (The classic `cgi/search.pl` endpoint now requires an account, so it isn't used.)
- **USDA FoodData Central** (`https://api.nal.usda.gov/fdc/v1/foods/search`) — optional supplement for the live search bar, called with the public `DEMO_KEY`. When that key is rate-limited (HTTP 429), results are simply skipped; menus never depend on it.

## Accuracy Notes
- Open Food Facts is community-contributed data; each such item is labelled **"Open Food Facts"** in the UI. Nutrition is shown per the product's stated serving when one is listed, otherwise **Per 100 g** (the serving basis is printed on every card and in the detail modal).
- A few entries have unusual serving weights or incomplete macros, so sanity checks drop clearly invalid rows (e.g. impossible calories or macros > 100 g per 100 g). Treat this as an educational demo, not medical or dietary advice.
- Match percentages are a heuristic score of your preferences against each item's name, tags, macros and ingredients — not a guarantee.

## Simulated / Demo Features
- **DoorDash / Grubhub / Uber Eats** connection toggles are just remembered flags; they do **not** link a real delivery account.
- With `supabase-config.js` present, email/password accounts are real: Supabase Auth handles the password (this site's code and `localStorage` never hold it). If the settings are removed from `supabase-config.js` (or the file is deleted), Sign In falls back to the old local-only demo (nothing leaves the browser). If the settings exist but the Supabase library can't load (offline / CDN blocked), Sign In shows an error instead of silently falling back.
- **Order This Meal** is a confirmation + hand-off flow: it opens the chosen delivery app's search page in a new tab; you complete the order and payment in that app. See *Ordering* above for why automatic card-on-file ordering isn't possible here.
- The small DoorDash / Grubhub / Uber Eats buttons in a meal's detail modal open that app's search page directly.

## Files
- `index.html`, `preferences.html`, `location.html`, `meals.html`, `order.html` — the five free-flow pages
- `upgrade.html`, `plan.html`, `compare.html` — MealMatch Pro: pricing/checkout, meal planner, side-by-side compare
- `styles.css` — shared styling and animations (includes the Pro styles and print styles for the planner)
- `app.js` — shared state (localStorage + Supabase account sync: sign up / sign in / sign out, profile pull & debounced push, read-only Pro-plan pull), header/stepper (with Pro pill / Go Pro link), toasts, navigation
- `billing.js` — `MealMatch.pro` (is Pro?, prices, plan description) and `MealMatch.billing` (calls the `billing` Edge Function for checkout / portal, refresh plan status). No secrets inside
- `planner.js` — `MealPlanner`: pure meal-planner logic (candidate pool, seeded plan generation, swap/clear, day totals, plan text)
- `compare.js` — `MealCompare`: compare selection (browser-only, max 3), protein-per-100-kcal, comparison rows with best-value picks
- `supabase/functions/billing/index.ts` — the `billing` Edge Function (Stripe Checkout, customer portal, webhook → `subscriptions` row). Deploy it with the Supabase Dashboard/CLI; it is not part of the static site
- `supabase/config.toml` — project id + `[functions.billing] verify_jwt = false` for the Supabase CLI
- `supabase/billing.sql` — `subscriptions` table, RLS, `service_role` grant for the billing function, backfill, updated `handle_new_user`, plus commented owner SQL to grant/remove Pro by hand
- `supabase-config.js` — public Supabase settings (`url`, `publishableKey`, optional `billing.monthly` / `billing.yearly` labels). Safe to commit; never put the `sb_secret_…` key, a Stripe secret key or the DB password here. Loaded on every page right before `app.js`; the supabase-js library itself comes from jsDelivr (`@supabase/supabase-js@2.121.0`, UMD build)
- `api.js` — all API calls, Open Food Facts normalization, menu merging, scoring
- `data.js` — curated published chain menu items (183 items across 28 chains, including 137 Detroit Wing Company items from DWC's published nutrition sheet)
- `menus-data.js` — generated Open Food Facts chain database: 10,156 items / 176 chains across 570 defined chains (loaded after `data.js`)
- `food-check.js` — in-browser AI food-photo verification
- `tools/build_menus.py`, `tools/chain_candidates.json`, `tools/user_chains.json`, `tools/chain_final.json` - script, Wikipedia chain list, curated user chain list (names, aliases, categories, brand keys) and last build's chain summary (labels, keys, categories, item counts) used to regenerate `menus-data.js` from Open Food Facts
- `tools/write_chain_defs.py` - writes `CHAIN_DEFS` (labels + match keys) and `CHAIN_CATEGORIES` from `tools/chain_final.json` into `api.js`
- `server/partner_order.py` — optional placeholder server for future partner-API ordering (not used by the pages; places no real orders)

## Run Locally
Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Repo (`Lxd-yt/MealMatch`) and Pages
The repo is `https://github.com/Lxd-yt/MealMatch` (no Supabase GitHub integration is needed — the site only calls Supabase from the browser with the URL + publishable key).

With Git installed, from this folder:

```bash
git init
git add .
git commit -m "MealMatch web app with Supabase accounts"
git branch -M main
git remote add origin https://github.com/Lxd-yt/MealMatch.git
git push -u origin main
```

**Pages is enabled** (Settings → Pages → Deploy from a branch → `main` / root; public repo, free plan), so every push to `main` republishes the site at <https://lxd-yt.github.io/MealMatch/>. Put that address in Supabase **Authentication → URL Configuration** as the Site URL and in Redirect URLs, so confirmation emails return to the live site.

**Releases:** tag a version and publish notes with a "Launch" link. `v1.0.0` (first launch) and `v1.1.0` (chain-matching fix + unified delivery-app search links) are published at <https://github.com/Lxd-yt/MealMatch/releases>. For the next one:

```bash
git tag -a v1.2.0 -m "MealMatch v1.2.0"
git push origin v1.2.0
```

then on GitHub: **Releases → Draft a new release → choose the tag → write notes → Publish release**. A custom domain (e.g. `mealmatch.com`) is optional: buy it (Cloudflare Registrar sells `.com` at cost, about $11/year) and add it under Settings → Pages → Custom domain, then add the new address to Supabase's Site URL / Redirect URLs.
