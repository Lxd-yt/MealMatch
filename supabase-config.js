// NutriQuest account settings (Supabase project).
//
// The publishable key is meant to be visible in browser code: it only reaches
// what the database's row-level security allows. NEVER put the secret key
// (sb_secret_…) or the database password in this file or anywhere in the site.
//
// If these values are removed, NutriQuest falls back to its local-only demo
// sign-in (nothing leaves the browser). See README.md for the setup steps.
window.NUTRIQUEST_SUPABASE = {
  url: "https://vpaaorzqogxgwbqivosr.supabase.co",
  publishableKey: "sb_publishable_znAQekDYcI6mYm9V-Ubvkg_WozZXp1q",
  // Labels shown on the upgrade page. The real charge comes from the amounts in
  // supabase/functions/billing/index.ts (PLANS: 499 and 3999 US cents) or your Stripe
  // dashboard prices (STRIPE_PRICE_MONTHLY / STRIPE_PRICE_YEARLY). Keep these in sync.
  billing: { monthly: "$4.99", yearly: "$39.99" }
};
