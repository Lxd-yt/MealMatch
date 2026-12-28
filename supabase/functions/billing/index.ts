// NutriQuest billing — one Supabase Edge Function for everything Stripe:
//
//   Browser (signed-in user, JSON body):
//     { action: "checkout", interval: "month" | "year" }  -> { url }   Stripe Checkout (hosted page)
//     { action: "portal" }                                -> { url }   Stripe customer portal
//
//   Stripe webhook (no Supabase session; verified with the Stripe-Signature header):
//     checkout.session.completed, customer.subscription.created / updated / deleted, invoice.paid
//     -> writes the read-only `subscriptions` row (plan = "pro" while the subscription is active)
//
// DEPLOY WITH JWT VERIFICATION OFF (see supabase/config.toml: verify_jwt = false for this
// function, or `supabase functions deploy billing --no-verify-jwt`). This file checks the
// Supabase session itself for checkout/portal calls, and Stripe's signature for webhook calls.
//
// Secrets to set (Edge Functions -> Secrets):
//   STRIPE_SECRET_KEY        sk_live_... or sk_test_...  (never put this in the website files)
//   STRIPE_WEBHOOK_SECRET    whsec_...  from the Stripe webhook endpoint pointing at this function
// Optional:
//   SITE_URL                 default https://lxd-yt.github.io/NutriQuest/
//   STRIPE_PRICE_MONTHLY / STRIPE_PRICE_YEARLY   use Stripe Dashboard prices instead of the
//                            built-in amounts below (e.g. price_123...)
//
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically by Supabase.

import { createClient } from "npm:@supabase/supabase-js@2";

const STRIPE_API = "https://api.stripe.com/v1";

// Built-in prices in US cents. Keep the labels in supabase-config.js (billing.monthly /
// billing.yearly) in sync if you change these, or set STRIPE_PRICE_MONTHLY / STRIPE_PRICE_YEARLY.
const PLANS: Record<string, { amount: number; interval: "month" | "year" }> = {
  month: { amount: 499, interval: "month" },
  year: { amount: 3999, interval: "year" }
};

// Subscription statuses that keep Pro features on. past_due keeps access while Stripe retries
// the card; Stripe sends customer.subscription.updated when it gives up (unpaid/canceled).
const ACTIVE_STATUSES = new Set(["active", "trialing", "past_due"]);

const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

function env(name: string): string {
  return Deno.env.get(name) || "";
}

function siteUrl(): string {
  const raw = env("SITE_URL") || "https://lxd-yt.github.io/NutriQuest/";
  return raw.endsWith("/") ? raw : raw + "/";
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" }
  });
}

function adminClient() {
  const url = env("SUPABASE_URL");
  const serviceKey = env("SUPABASE_SERVICE_ROLE_KEY") || env("SUPABASE_SECRET_KEY");
  return createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

// ---------------------------------------------------------------- Stripe REST (form-encoded)
class StripeError extends Error {
  status: number;
  code: string;
  constructor(message: string, status: number, code: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function stripe(
  path: string,
  method: "GET" | "POST" = "GET",
  params?: Record<string, string>,
  idempotencyKey?: string
): Promise<any> {
  const key = env("STRIPE_SECRET_KEY");
  if (!key) throw new StripeError("STRIPE_SECRET_KEY is not set", 500, "not_configured");
  const headers: Record<string, string> = { Authorization: `Bearer ${key}` };
  let body: string | undefined;
  if (params) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    body = new URLSearchParams(params).toString();
  }
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  const res = await fetch(`${STRIPE_API}${path}`, { method, headers, body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = (data && data.error && data.error.message) || `Stripe request failed (${res.status})`;
    const code = (data && data.error && data.error.code) || "";
    throw new StripeError(message, res.status, code);
  }
  return data;
}

// ---------------------------------------------------------------- helpers
async function currentUser(req: Request): Promise<{ id: string; email?: string } | null> {
  const header = req.headers.get("Authorization") || "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (!token) return null;
  const supabase = adminClient();
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data || !data.user) return null;
  return { id: data.user.id, email: data.user.email || undefined };
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Stripe's documented scheme: Stripe-Signature: t=<unix>,v1=<hex hmac of "t.payload">
async function verifyStripeSignature(payload: string, header: string, secret: string, toleranceSeconds = 300): Promise<boolean> {
  if (!header) return false;
  let timestamp = "";
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key === "t") timestamp = value;
    else if (key === "v1") signatures.push(value);
  }
  if (!timestamp || !signatures.length) return false;
  const age = Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp));
  if (!Number.isFinite(age) || age > toleranceSeconds) return false;
  const encoder = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(`${timestamp}.${payload}`)));
  const expected = Array.from(mac).map((b) => b.toString(16).padStart(2, "0")).join("");
  return signatures.some((sig) => constantTimeEqual(sig, expected));
}

type SubscriptionInfo = {
  userId: string;
  subscriptionId: string;
  customerId: string;
  status: string;
  interval: "month" | "year" | null;
  renewsAt: string | null;
  cancelAtPeriodEnd: boolean;
};

// Stripe moved current_period_end onto subscription items in newer API versions; accept both.
function readSubscription(subscription: any): SubscriptionInfo {
  const item = subscription && subscription.items && subscription.items.data && subscription.items.data[0];
  const renewsAt = (subscription && subscription.current_period_end) || (item && item.current_period_end) || null;
  const price = (item && item.price) || (subscription && subscription.plan) || null;
  const recurring = price && price.recurring;
  const interval = recurring && recurring.interval === "year" ? "year" : recurring && recurring.interval === "month" ? "month" : null;
  const customer = subscription && subscription.customer;
  return {
    userId: (subscription && subscription.metadata && subscription.metadata.user_id) || "",
    subscriptionId: (subscription && subscription.id) || "",
    customerId: typeof customer === "string" ? customer : (customer && customer.id) || "",
    status: (subscription && subscription.status) || "inactive",
    interval,
    renewsAt: renewsAt ? new Date(Number(renewsAt) * 1000).toISOString() : null,
    cancelAtPeriodEnd: Boolean(subscription && subscription.cancel_at_period_end)
  };
}

// The one place that writes Pro access. Called only from signature-verified webhooks.
async function syncSubscription(supabase: any, subscription: any): Promise<void> {
  if (!subscription || !subscription.id) return;
  const info = readSubscription(subscription);
  let userId = info.userId;
  if (!userId) {
    const { data } = await supabase
      .from("subscriptions")
      .select("id")
      .eq("stripe_subscription_id", info.subscriptionId)
      .maybeSingle();
    if (data) userId = data.id;
  }
  if (!userId && info.customerId) {
    const { data } = await supabase
      .from("subscriptions")
      .select("id")
      .eq("stripe_customer_id", info.customerId)
      .maybeSingle();
    if (data) userId = data.id;
  }
  if (!userId) {
    console.warn("NutriQuest billing: no user found for subscription", info.subscriptionId);
    return;
  }
  const row: Record<string, unknown> = {
    id: userId,
    plan: ACTIVE_STATUSES.has(info.status) ? "pro" : "free",
    status: info.status,
    billing_interval: info.interval,
    renews_at: info.renewsAt,
    cancel_at_period_end: info.cancelAtPeriodEnd,
    stripe_subscription_id: info.subscriptionId,
    updated_at: new Date().toISOString()
  };
  if (info.customerId) row.stripe_customer_id = info.customerId;
  const { error } = await supabase.from("subscriptions").upsert(row, { onConflict: "id" });
  if (error) console.error("NutriQuest billing: couldn't save subscription", error);
}

// ---------------------------------------------------------------- actions
async function createCustomer(user: { id: string; email?: string }, supabase: any): Promise<string> {
  const created = await stripe(
    "/customers",
    "POST",
    { email: user.email || "", "metadata[user_id]": user.id },
    `mm-customer-${user.id}`
  );
  const { error } = await supabase
    .from("subscriptions")
    .upsert(
      { id: user.id, stripe_customer_id: created.id, updated_at: new Date().toISOString() },
      { onConflict: "id" }
    );
  if (error) throw new Error("Couldn't save the billing profile: " + (error.message || error));
  return created.id;
}

async function handleCheckout(user: { id: string; email?: string }, body: any, supabase: any): Promise<Response> {
  const interval = body && body.interval === "year" ? "year" : body && body.interval === "month" ? "month" : "";
  const plan = PLANS[interval];
  if (!plan) return json({ error: "bad_interval", message: "Pick monthly or yearly." }, 400);

  const { data: row } = await supabase
    .from("subscriptions")
    .select("plan, status, stripe_customer_id")
    .eq("id", user.id)
    .maybeSingle();
  if (row && row.plan === "pro") return json({ error: "already_subscribed" }, 409);

  let customerId = (row && row.stripe_customer_id) || "";
  if (!customerId) customerId = await createCustomer(user, supabase);

  const buildParams = (cid: string): Record<string, string> => {
    const params: Record<string, string> = {
      mode: "subscription",
      customer: cid,
      client_reference_id: user.id,
      success_url: `${siteUrl()}upgrade.html?checkout=success`,
      cancel_url: `${siteUrl()}upgrade.html?checkout=cancelled`,
      allow_promotion_codes: "true",
      "metadata[user_id]": user.id,
      "subscription_data[metadata][user_id]": user.id,
      "line_items[0][quantity]": "1"
    };
    const stripePrice = interval === "year" ? env("STRIPE_PRICE_YEARLY") : env("STRIPE_PRICE_MONTHLY");
    if (stripePrice) {
      params["line_items[0][price]"] = stripePrice;
    } else {
      params["line_items[0][price_data][currency]"] = "usd";
      params["line_items[0][price_data][unit_amount]"] = String(plan.amount);
      params["line_items[0][price_data][recurring][interval]"] = plan.interval;
      params["line_items[0][price_data][product_data][name]"] = "NutriQuest Pro";
    }
    return params;
  };

  try {
    const session = await stripe("/checkout/sessions", "POST", buildParams(customerId));
    return json({ url: session.url, id: session.id });
  } catch (err) {
    // Switching between Stripe test and live mode leaves old (test) customer ids behind.
    if (err instanceof StripeError && err.code === "resource_missing") {
      const freshId = await createCustomer(user, supabase);
      const session = await stripe("/checkout/sessions", "POST", buildParams(freshId));
      return json({ url: session.url, id: session.id });
    }
    throw err;
  }
}

async function handlePortal(user: { id: string }, supabase: any): Promise<Response> {
  const { data: row } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("id", user.id)
    .maybeSingle();
  const customerId = (row && row.stripe_customer_id) || "";
  if (!customerId) return json({ error: "no_customer", message: "No billing profile on this account yet." }, 404);
  try {
    const session = await stripe("/billing_portal/sessions", "POST", {
      customer: customerId,
      return_url: `${siteUrl()}upgrade.html`
    });
    return json({ url: session.url });
  } catch (err) {
    if (err instanceof StripeError && err.code === "resource_missing") {
      return json({ error: "no_customer", message: "No billing profile in the current Stripe mode." }, 404);
    }
    throw err;
  }
}

async function handleWebhook(req: Request): Promise<Response> {
  const signature = req.headers.get("Stripe-Signature") || "";
  const payload = await req.text();
  const secret = env("STRIPE_WEBHOOK_SECRET");
  if (!secret) return json({ error: "not_configured", message: "STRIPE_WEBHOOK_SECRET is not set" }, 500);
  if (!(await verifyStripeSignature(payload, signature, secret))) return json({ error: "bad_signature" }, 400);

  let event: any;
  try {
    event = JSON.parse(payload);
  } catch (_) {
    return json({ error: "bad_json" }, 400);
  }
  const supabase = adminClient();
  const obj = (event && event.data && event.data.object) || {};
  const type = String((event && event.type) || "");

  if (type === "checkout.session.completed") {
    if (obj.mode === "subscription" && obj.subscription) {
      const subscription = await stripe(`/subscriptions/${encodeURIComponent(String(obj.subscription))}`);
      if (!subscription.metadata) subscription.metadata = {};
      if (!subscription.metadata.user_id && obj.client_reference_id) subscription.metadata.user_id = obj.client_reference_id;
      await syncSubscription(supabase, subscription);
    }
  } else if (
    type === "customer.subscription.created" ||
    type === "customer.subscription.updated" ||
    type === "customer.subscription.deleted"
  ) {
    await syncSubscription(supabase, obj);
  } else if (type === "invoice.paid") {
    // Renewals move the period end; refresh the row so "renews on …" stays accurate.
    const subId = typeof obj.subscription === "string" ? obj.subscription : (obj.subscription && obj.subscription.id) || "";
    if (subId) {
      const subscription = await stripe(`/subscriptions/${encodeURIComponent(subId)}`);
      await syncSubscription(supabase, subscription);
    }
  }
  return json({ received: true });
}

// ---------------------------------------------------------------- entry point
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  try {
    // Stripe webhooks carry Stripe-Signature and no Supabase session.
    if (req.headers.get("Stripe-Signature")) return await handleWebhook(req);

    // Everything else is a browser call: require a real Supabase user session.
    const user = await currentUser(req);
    if (!user) return json({ error: "unauthorized", message: "Sign in first." }, 401);
    if (!env("STRIPE_SECRET_KEY")) {
      return json({ error: "not_configured", message: "STRIPE_SECRET_KEY is not set on the billing function." }, 500);
    }
    const body = await req.json().catch(() => ({}));
    const supabase = adminClient();
    const action = body && body.action;
    if (action === "checkout") return await handleCheckout(user, body, supabase);
    if (action === "portal") return await handlePortal(user, supabase);
    return json({ error: "bad_action", message: "Unknown billing action." }, 400);
  } catch (err) {
    console.error("NutriQuest billing error", err);
    const message = err instanceof Error ? err.message : "Unexpected billing error";
    if (err instanceof StripeError && (err.code === "api_key_invalid" || err.code === "not_configured")) {
      return json({ error: "not_configured", message }, 500);
    }
    return json({ error: "server_error", message }, 500);
  }
});
