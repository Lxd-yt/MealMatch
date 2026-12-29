// NutriQuest kroger — "Sign in with Kroger" → review matched products → add the reviewed list to
// the shopper's own Kroger cart. One Edge Function handles the whole server-side hand-off.
//
//   Browser (JSON body, no NutriQuest sign-in needed; the browser holds a random `linkKey`):
//     { action: "connect", linkKey }                 -> { url }   Kroger sign-in page (OAuth + PKCE)
//     { action: "status", linkKey }                  -> { connected, needsReauth, scope, storeId }
//     { action: "stores", zip, chain? }              -> { stores: [{ id, name, chain, address, city, state, zip, phone }] }
//     { action: "products", term, storeId? }         -> { candidates: [{ upc, productId, description, brand, size, price, image, fulfillment }] }
//     { action: "add", linkKey, storeId?, items: [{ upc, quantity, modality }] }
//                                                    -> { ok: true, added }   (PUT /v1/cart/add)
//     { action: "disconnect", linkKey }              -> { ok: true }
//
//   Kroger OAuth redirect (GET, no JSON):
//     ?code=…&state=…  -> exchanges the code, stores tokens against the link key's hash, then
//                         redirects to {SITE_URL}order.html?kroger=connected (or ?kroger=error&kroger_reason=…)
//
// How it works (Kroger Developer API, read 2026-12-28/29):
//   - Sign-in: OAuth 2.0 authorization code + PKCE S256, scope `cart.basic:write` only.
//     https://api.kroger.com/v1/connect/oauth2/authorize and /v1/connect/oauth2/token (HTTP Basic).
//   - Stores: Locations API with a client-credentials token (no shopper scope).
//   - Product matching: Products API with the `product.compact` client-credentials token.
//   - Cart: Public Cart API `PUT /v1/cart/add` with the shopper's access token (204 = added).
//     The cart API has no "read cart" call; the shopper reviews and pays in Kroger.
//
// Nothing is ordered, charged or paid here, and no card numbers or Kroger passwords ever reach
// this function. The browser never sees the Kroger client secret or the OAuth tokens: it only
// sends its random link key, and the database stores just that key's SHA-256 hash.
//
// DEPLOY WITH JWT VERIFICATION OFF (supabase/config.toml: [functions.kroger] verify_jwt = false,
// or `supabase functions deploy kroger --no-verify-jwt`).
//
// Setup (once, in the owner's own accounts — see README.md):
//   1. Run supabase/kroger.sql in Supabase → SQL Editor (private kroger_links + kroger_oauth_states).
//   2. Kroger Developer app (Production): API Products = Cart, Products, Locations; Web Redirect URL
//      must exactly match this function's URL (https://<project>.supabase.co/functions/v1/kroger).
//   3. Supabase Edge Function secrets:
//        KROGER_CLIENT_ID / KROGER_CLIENT_SECRET   required (never put these in website files)
//        KROGER_REDIRECT_URI   optional; default https://<SUPABASE_URL host>/functions/v1/kroger
//        KROGER_STATE_SECRET   optional; default signs OAuth `state` with the client secret
//        SITE_URL              optional; default https://lxd-yt.github.io/NutriQuest/
//
// If the Kroger secrets are missing the function answers 501 { error: "not_configured" }; if the
// tables are missing it answers 503 { error: "storage_missing" }. The website then falls back to
// its ready-made shopping list with a per-ingredient search link.

import { createClient } from "npm:@supabase/supabase-js@2";

const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

const KROGER_API = "https://api.kroger.com";
const CART_SCOPE = "cart.basic:write";
const PRODUCT_SCOPE = "product.compact";
const STATE_TTL_SECONDS = 10 * 60;
const MAX_BODY_BYTES = 16 * 1024;
const MAX_ITEMS = 30;
const MAX_QUANTITY = 20;
const ALLOWED_MODALITIES = new Set(["PICKUP", "DELIVERY"]);

type KrogerConfig = { clientId: string; clientSecret: string; redirectUri: string };

function env(name: string): string {
  return Deno.env.get(name) || "";
}

function siteUrl(): string {
  const raw = env("SITE_URL") || "https://lxd-yt.github.io/NutriQuest/";
  return raw.endsWith("/") ? raw : raw + "/";
}

function redirectUri(): string {
  const configured = env("KROGER_REDIRECT_URI");
  if (configured) return configured;
  const base = env("SUPABASE_URL").replace(/\/+$/, "");
  return `${base}/functions/v1/kroger`;
}

function krogerConfig(): KrogerConfig | null {
  const clientId = env("KROGER_CLIENT_ID");
  const clientSecret = env("KROGER_CLIENT_SECRET");
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret, redirectUri: redirectUri() };
}

function adminClient() {
  const url = env("SUPABASE_URL");
  const serviceKey = env("SUPABASE_SERVICE_ROLE_KEY") || env("SUPABASE_SECRET_KEY");
  return createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

function notConfigured(): Response {
  return json({ error: "not_configured", message: "Kroger sign-in isn't switched on yet." }, 501);
}

// Collapses whitespace, trims and caps the length of a user-supplied string.
function clean(value: unknown, max: number): string {
  return String(value == null ? "" : value).replace(/\s+/g, " ").trim().slice(0, max);
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function firstNum(...values: unknown[]): number | null {
  for (const v of values) {
    const n = Number(v);
    if (v !== null && v !== undefined && v !== "" && Number.isFinite(n) && n > 0) return n;
  }
  return null;
}

function detailOf(data: any): string {
  if (!data) return "";
  if (typeof data === "string") return clean(data, 200);
  const errs = data.errors;
  return clean(
    data.reason ||
      data.message ||
      data.error_description ||
      (errs && (Array.isArray(errs) ? errs[0] : errs.reason || errs.error_description || errs.error)) ||
      data.error ||
      data.code ||
      "",
    200
  );
}

// ---------------------------------------------------------------- crypto helpers (Web Crypto)

const encoder = new TextEncoder();

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function randomBytes(n: number): Uint8Array {
  const out = new Uint8Array(n);
  crypto.getRandomValues(out);
  return out;
}

async function sha256Hex(text: string): Promise<string> {
  const buf = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text)));
  return Array.from(buf)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256B64url(text: string): Promise<string> {
  const buf = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text)));
  return b64url(buf);
}

async function hmacB64url(text: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(text)));
  return b64url(mac);
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function decodeB64url(text: string): string {
  const padded = text.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((text.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function validLinkKey(value: unknown): string {
  const s = String(value == null ? "" : value).trim();
  return /^[A-Za-z0-9_-]{32,128}$/.test(s) ? s : "";
}

async function signState(linkId: string, secret: string): Promise<string> {
  const payload = { l: linkId, t: Math.floor(Date.now() / 1000), n: b64url(randomBytes(9)) };
  const body = b64url(encoder.encode(JSON.stringify(payload)));
  return `${body}.${await hmacB64url(body, secret)}`;
}

// Returns the link id carried by a valid, recent, correctly signed state; otherwise "".
async function verifyState(state: string, secret: string): Promise<string> {
  const parts = state.split(".");
  if (parts.length !== 2) return "";
  const [body, sig] = parts;
  const expected = await hmacB64url(body, secret);
  if (!constantTimeEqual(sig, expected)) return "";
  let payload: any;
  try {
    payload = JSON.parse(decodeB64url(body));
  } catch (_) {
    return "";
  }
  const issued = Number(payload && payload.t);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(issued) || Math.abs(now - issued) > STATE_TTL_SECONDS) return "";
  const linkId = String((payload && payload.l) || "");
  return /^[0-9a-f]{64}$/.test(linkId) ? linkId : "";
}

// ---------------------------------------------------------------- storage helpers

function isMissingTable(error: any): boolean {
  const code = String((error && error.code) || "");
  const message = String((error && error.message) || "");
  return code === "42P01" || code === "PGRST205" || /does not exist|schema cache|could not find the table/i.test(message);
}

function storageFailure(error: any, action: string): Response {
  // Log only the Postgres/PostgREST code and action — never tokens or request headers.
  console.error("NutriQuest kroger: storage error during", action, (error && error.code) || "", clean(error && error.message, 160));
  if (isMissingTable(error)) {
    return json(
      { error: "storage_missing", message: "Kroger sign-in isn't switched on yet. The site owner still has to run supabase/kroger.sql." },
      503
    );
  }
  return json({ error: "storage_error", message: "Couldn't reach the Kroger connection store right now. Try again in a moment." }, 503);
}

type LinkRow = {
  id: string;
  access_token: string;
  refresh_token: string | null;
  expires_at: string;
  scope: string | null;
  store_id: string | null;
};

async function readLink(admin: any, linkId: string): Promise<{ row?: LinkRow; error?: any }> {
  const { data, error } = await admin
    .from("kroger_links")
    .select("id, access_token, refresh_token, expires_at, scope, store_id")
    .eq("id", linkId)
    .maybeSingle();
  return { row: (data as LinkRow) || undefined, error };
}

async function dropLink(admin: any, linkId: string): Promise<void> {
  try {
    await admin.from("kroger_links").delete().eq("id", linkId);
    await admin.from("kroger_oauth_states").delete().eq("link_id", linkId);
  } catch (_) {}
}

// ---------------------------------------------------------------- Kroger REST helpers

type TokenResult = { ok: boolean; status: number; data: any };

async function krogerFetch(path: string, init: RequestInit, timeoutMs = 12000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(`${KROGER_API}${path}`, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function basicAuth(cfg: KrogerConfig): string {
  return "Basic " + btoa(`${cfg.clientId}:${cfg.clientSecret}`);
}

async function tokenRequest(params: Record<string, string>, cfg: KrogerConfig): Promise<TokenResult> {
  let res: Response;
  try {
    res = await krogerFetch("/v1/connect/oauth2/token", {
      method: "POST",
      headers: {
        Authorization: basicAuth(cfg),
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json"
      },
      body: new URLSearchParams(params).toString()
    });
  } catch (_) {
    return { ok: false, status: 0, data: null };
  }
  const data: any = await res.json().catch(() => null);
  if (!res.ok) {
    // Log only the HTTP status and Kroger's error text — never the client secret, tokens or headers.
    console.error("NutriQuest kroger: token request refused", res.status, detailOf(data));
  }
  return { ok: res.ok, status: res.status, data };
}

async function clientCredentialsToken(cfg: KrogerConfig, scope: string): Promise<string> {
  const result = await tokenRequest(scope ? { grant_type: "client_credentials", scope } : { grant_type: "client_credentials" }, cfg);
  const token = result.ok && result.data && typeof result.data.access_token === "string" ? result.data.access_token : "";
  if (!token) throw new Error("kroger_client_token");
  return token;
}

// Refreshes the shopper's access token when it is missing/expiring (or when force = true, e.g.
// after a 401). Kroger rotates refresh tokens, so the new refresh token is persisted every time.
async function ensureAccessToken(
  admin: any,
  linkId: string,
  row: LinkRow,
  cfg: KrogerConfig,
  force = false
): Promise<{ token?: string; reauth?: boolean; message?: string }> {
  const expiresMs = new Date(row.expires_at).getTime();
  if (!force && row.access_token && Number.isFinite(expiresMs) && expiresMs > Date.now() + 60_000) {
    return { token: row.access_token };
  }
  if (!row.refresh_token) return { reauth: true };
  const result = await tokenRequest({ grant_type: "refresh_token", refresh_token: row.refresh_token }, cfg);
  const data = result.data;
  if (!result.ok || !data || typeof data.access_token !== "string") {
    // invalid_grant / unauthorized means the shopper has to sign in again; outages are temporary.
    if (result.status === 400 || result.status === 401) return { reauth: true };
    return { message: "Kroger couldn't renew your sign-in right now. Try again in a moment." };
  }
  const expiresIn = Number(data.expires_in) > 0 ? Number(data.expires_in) : 1800;
  const nextRefresh =
    typeof data.refresh_token === "string" && data.refresh_token ? data.refresh_token : row.refresh_token;
  const update = {
    access_token: data.access_token,
    refresh_token: nextRefresh,
    expires_at: new Date(Date.now() + expiresIn * 1000).toISOString(),
    scope: clean(data.scope, 200) || row.scope,
    updated_at: new Date().toISOString()
  };
  const { error } = await admin.from("kroger_links").update(update).eq("id", linkId);
  if (error) {
    console.error("NutriQuest kroger: could not save refreshed tokens", (error && error.code) || "");
    return { message: "Kroger renewed your sign-in, but it couldn't be saved. Try again in a moment." };
  }
  return { token: update.access_token };
}

async function errorDetail(res: Response): Promise<string> {
  const data: any = await res.json().catch(() => null);
  return detailOf(data);
}

// ---------------------------------------------------------------- locations / products mapping

function norm(value: unknown): string {
  return String(value == null ? "" : value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function mapStore(loc: any): any {
  const id = String((loc && loc.locationId) || "").trim();
  const address = (loc && loc.address) || {};
  return {
    id,
    name: clean(loc && loc.name, 80) || "Kroger store",
    chain: clean(loc && loc.chain, 40),
    address: clean(address.addressLine1, 100),
    city: clean(address.city, 60),
    state: clean(address.state, 20),
    zip: clean(address.zipCode, 12),
    phone: clean(loc && loc.phone, 30)
  };
}

function storeMatchesChain(store: any, chainLabel: string): boolean {
  const label = norm(chainLabel);
  const chain = norm(store.chain);
  const name = norm(store.name);
  if (!label) return true;
  if (chain && (label.includes(chain) || chain.includes(label))) return true;
  if (name && (name.includes(label) || label.includes(name))) return true;
  return false;
}

function pickImage(images: any): string {
  const preferred = ["medium", "small", "large", "thumbnail", "xlarge"];
  const found: Record<string, string> = {};
  for (const img of Array.isArray(images) ? images : []) {
    for (const size of Array.isArray(img && img.sizes) ? img.sizes : []) {
      const url = typeof (size && size.url) === "string" ? size.url : "";
      const key = String((size && size.size) || "").toLowerCase();
      if (/^https:\/\//i.test(url) && !found[key]) found[key] = url;
    }
  }
  for (const key of preferred) if (found[key]) return found[key];
  return "";
}

function mapProduct(product: any): any | null {
  const upc = String((product && product.upc) || "").replace(/\D/g, "");
  // Kroger product ids are UPC-A (12) or zero-padded EAN-13 (13); reject anything else.
  if (!/^\d{12,14}$/.test(upc)) return null;
  const items = Array.isArray(product.items) ? product.items : [];
  const item = items[0] || {};
  const stock = String((item.inventory && item.inventory.stockLevel) || "").toUpperCase();
  if (stock === "TEMPORARILY_OUT_OF_STOCK") return null;
  const price = (item.price || {}) as any;
  const regular = firstNum(price.regular);
  const promo = firstNum(price.promo);
  const fulfillment = (item.fulfillment || {}) as any;
  const description = clean(product.description, 140) || clean(product.brand, 80) || "Kroger product";
  const image = pickImage(product.images);
  return {
    upc,
    productId: clean(product.productId, 40),
    description,
    brand: clean(product.brand, 80),
    size: clean(item.size, 60),
    price: promo !== null ? round2(promo) : regular !== null ? round2(regular) : null,
    image: image || null,
    fulfillment: {
      inStore: Boolean(fulfillment.instore),
      pickup: Boolean(fulfillment.curbside),
      delivery: Boolean(fulfillment.delivery),
      shipToHome: Boolean(fulfillment.shiptohome)
    }
  };
}

// ---------------------------------------------------------------- actions

async function handleConnect(body: any): Promise<Response> {
  const cfg = krogerConfig();
  if (!cfg) return notConfigured();
  const linkKey = validLinkKey(body && body.linkKey);
  if (!linkKey) return json({ error: "bad_request", message: "Missing or invalid Kroger link key." }, 400);

  const linkId = await sha256Hex(linkKey);
  const state = await signState(linkId, env("KROGER_STATE_SECRET") || cfg.clientSecret);
  const stateHash = await sha256Hex(state);
  const verifier = b64url(randomBytes(64));
  const challenge = await sha256B64url(verifier);
  const now = Date.now();
  const admin = adminClient();

  // Opportunistic cleanup of abandoned sign-in attempts; failure here is harmless.
  try {
    await admin.from("kroger_oauth_states").delete().lt("expires_at", new Date(now).toISOString());
  } catch (_) {}

  const { error } = await admin.from("kroger_oauth_states").insert({
    state_hash: stateHash,
    link_id: linkId,
    code_verifier: verifier,
    expires_at: new Date(now + STATE_TTL_SECONDS * 1000).toISOString()
  });
  if (error) return storageFailure(error, "connect");

  const params = new URLSearchParams({
    scope: CART_SCOPE,
    response_type: "code",
    client_id: cfg.clientId,
    redirect_uri: cfg.redirectUri,
    state,
    code_challenge: challenge,
    code_challenge_method: "S256"
  });
  return json({ ok: true, url: `${KROGER_API}/v1/connect/oauth2/authorize?${params.toString()}` });
}

async function handleStatus(body: any): Promise<Response> {
  if (!krogerConfig()) return notConfigured();
  const linkKey = validLinkKey(body && body.linkKey);
  if (!linkKey) return json({ error: "bad_request", message: "Missing or invalid Kroger link key." }, 400);
  const linkId = await sha256Hex(linkKey);
  const admin = adminClient();
  const { row, error } = await readLink(admin, linkId);
  if (error) return storageFailure(error, "status");
  if (!row) return json({ ok: true, connected: false, needsReauth: false, scope: "", storeId: null });
  const expired = !(new Date(row.expires_at).getTime() > Date.now() + 60_000);
  return json({
    ok: true,
    connected: true,
    needsReauth: expired && !row.refresh_token,
    scope: row.scope || "",
    storeId: row.store_id || null
  });
}

async function handleStores(body: any): Promise<Response> {
  const cfg = krogerConfig();
  if (!cfg) return notConfigured();
  const zip = clean(body && body.zip, 5);
  if (!/^\d{5}$/.test(zip)) return json({ error: "bad_request", message: "Enter a valid 5-digit US ZIP code to find Kroger stores." }, 400);
  const chain = clean(body && body.chain, 40);

  let token = "";
  try {
    token = await clientCredentialsToken(cfg, "");
  } catch (_) {
    return json({ error: "kroger_unreachable", message: "Couldn't reach Kroger right now. Try again in a moment." }, 502);
  }

  const params = new URLSearchParams({
    "filter.zipCode.near": zip,
    "filter.limit": "50",
    "filter.radiusInMiles": "30"
  });
  let res: Response;
  try {
    res = await krogerFetch(`/v1/locations?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }
    });
  } catch (_) {
    return json({ error: "kroger_unreachable", message: "Couldn't reach Kroger right now. Try again in a moment." }, 502);
  }
  if (!res.ok) {
    console.error("NutriQuest kroger: locations request refused", res.status, await errorDetail(res));
    return json({ error: "kroger_error", message: "Kroger didn't return nearby stores right now. Try again, or use the search links instead." }, 502);
  }
  const data: any = await res.json().catch(() => null);
  let stores = (Array.isArray(data && data.data) ? data.data : [])
    .map(mapStore)
    .filter((s: any) => /^[A-Za-z0-9]{1,20}$/.test(s.id));
  if (chain) {
    const matching = stores.filter((s: any) => storeMatchesChain(s, chain));
    if (matching.length) stores = matching;
  }
  return json({ ok: true, stores: stores.slice(0, 25) });
}

async function handleProducts(body: any): Promise<Response> {
  const cfg = krogerConfig();
  if (!cfg) return notConfigured();
  const term = clean(body && body.term, 80);
  if (term.length < 3) return json({ error: "bad_request", message: "Enter at least 3 characters to search Kroger products." }, 400);
  const rawStoreId = clean(body && body.storeId, 16);
  if (rawStoreId && !/^[A-Za-z0-9]{4,16}$/.test(rawStoreId)) {
    return json({ error: "bad_request", message: "That store id doesn't look like a Kroger store." }, 400);
  }

  let token = "";
  try {
    token = await clientCredentialsToken(cfg, PRODUCT_SCOPE);
  } catch (_) {
    return json({ error: "kroger_unreachable", message: "Couldn't reach Kroger right now. Try again in a moment." }, 502);
  }

  const params = new URLSearchParams({ "filter.term": term, "filter.limit": "5" });
  if (rawStoreId) params.set("filter.locationId", rawStoreId);
  let res: Response;
  try {
    res = await krogerFetch(`/v1/products?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }
    });
  } catch (_) {
    return json({ error: "kroger_unreachable", message: "Couldn't reach Kroger right now. Try again in a moment." }, 502);
  }
  if (!res.ok) {
    console.error("NutriQuest kroger: products request refused", res.status, await errorDetail(res));
    return json({ error: "kroger_error", message: "Kroger didn't return products right now. Try again, or use the search links instead." }, 502);
  }
  const data: any = await res.json().catch(() => null);
  const candidates = (Array.isArray(data && data.data) ? data.data : []).map(mapProduct).filter(Boolean).slice(0, 5);
  return json({ ok: true, candidates });
}

type CartItem = { upc: string; quantity: number; modality: "PICKUP" | "DELIVERY" };

function readCartItems(body: any): { items?: CartItem[]; error?: string } {
  const raw = body && body.items;
  if (!Array.isArray(raw) || raw.length === 0) return { error: "Choose at least one matched product to add to your Kroger cart." };
  if (raw.length > MAX_ITEMS) return { error: `A Kroger cart add can have at most ${MAX_ITEMS} items.` };
  const merged = new Map<string, CartItem>();
  for (const it of raw) {
    const upc = String((it && it.upc) || "").replace(/\D/g, "");
    if (!/^\d{12,14}$/.test(upc)) return { error: "Every item needs a valid Kroger product UPC." };
    const quantity = Number(it && it.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      return { error: `Quantity must be a whole number from 1 to ${MAX_QUANTITY}.` };
    }
    const modality = String((it && it.modality) || "PICKUP").toUpperCase();
    if (!ALLOWED_MODALITIES.has(modality)) return { error: "Fulfillment must be pickup or delivery." };
    const key = `${upc}|${modality}`;
    const prior = merged.get(key);
    const total = (prior ? prior.quantity : 0) + quantity;
    if (total > MAX_QUANTITY) return { error: `A cart can get at most ${MAX_QUANTITY} of one item in one go.` };
    merged.set(key, { upc, quantity: total, modality: modality as CartItem["modality"] });
  }
  return { items: Array.from(merged.values()) };
}

async function handleAdd(body: any): Promise<Response> {
  const cfg = krogerConfig();
  if (!cfg) return notConfigured();
  const linkKey = validLinkKey(body && body.linkKey);
  if (!linkKey) return json({ error: "bad_request", message: "Missing or invalid Kroger link key." }, 400);
  const parsed = readCartItems(body);
  if (!parsed.items) return json({ error: "bad_request", message: parsed.error }, 400);
  const cartItems = parsed.items;
  const rawStoreId = clean(body && body.storeId, 16);
  const storeId = /^[A-Za-z0-9]{4,16}$/.test(rawStoreId) ? rawStoreId : "";

  const admin = adminClient();
  const linkId = await sha256Hex(linkKey);
  const { row, error } = await readLink(admin, linkId);
  if (error) return storageFailure(error, "add");
  if (!row) {
    return json({ error: "not_connected", message: "Sign in with Kroger first so NutriQuest can add the reviewed items to your cart." }, 401);
  }

  const failReauth = async (): Promise<Response> => {
    await dropLink(admin, linkId);
    return json({ error: "reauth", message: "Your Kroger sign-in has expired. Sign in with Kroger again to add these items." }, 401);
  };

  const first = await ensureAccessToken(admin, linkId, row, cfg, false);
  if (first.reauth) return failReauth();
  if (!first.token) {
    return json({ error: "kroger_error", message: first.message || "Kroger couldn't renew your sign-in right now. Try again in a moment." }, 502);
  }

  const putCart = async (token: string): Promise<Response> =>
    krogerFetch("/v1/cart/add", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({ items: cartItems })
    });

  let res: Response;
  try {
    res = await putCart(first.token);
    if (res.status === 401) {
      // Access token was revoked/expired early: refresh once (forcing) and retry the same cart add.
      try {
        await res.body?.cancel();
      } catch (_) {}
      const second = await ensureAccessToken(admin, linkId, row, cfg, true);
      if (second.reauth) return failReauth();
      if (!second.token) {
        return json({ error: "kroger_error", message: second.message || "Kroger couldn't renew your sign-in right now. Try again in a moment." }, 502);
      }
      res = await putCart(second.token);
      if (res.status === 401) {
        console.error("NutriQuest kroger: cart add still unauthorized after refresh", res.status);
        return failReauth();
      }
    }
  } catch (_) {
    return json({ error: "kroger_unreachable", message: "Couldn't reach Kroger right now. Nothing was added — try again in a moment." }, 502);
  }

  if (res.status === 204 || res.status === 200 || res.status === 201) {
    if (storeId) {
      // Remember the store only after a successful cart add; a failure here must not undo the result.
      try {
        await admin.from("kroger_links").update({ store_id: storeId, updated_at: new Date().toISOString() }).eq("id", linkId);
      } catch (_) {}
    }
    return json({ ok: true, added: cartItems.length });
  }

  const detail = await errorDetail(res);
  // Log only status + Kroger's short error text — never the access token or request headers.
  console.error("NutriQuest kroger: cart add refused", res.status, detail);
  if (res.status === 400 || res.status === 422) {
    return json(
      { error: "cart_rejected", message: "Kroger didn't accept those items in the cart. Try different products or quantities." },
      422
    );
  }
  if (res.status === 403) {
    return json(
      { error: "kroger_error", message: "Kroger didn't allow adding to the cart. Disconnect and sign in with Kroger again, or use the search links." },
      502
    );
  }
  if (res.status === 429) {
    return json({ error: "kroger_busy", message: "Kroger is busy right now. Nothing was added — try again in a moment." }, 502);
  }
  return json({ error: "kroger_error", message: "Kroger didn't add the items right now. Nothing was added — try again or use the search links." }, 502);
}

async function handleDisconnect(body: any): Promise<Response> {
  const linkKey = validLinkKey(body && body.linkKey);
  if (!linkKey) return json({ error: "bad_request", message: "Missing or invalid Kroger link key." }, 400);
  const admin = adminClient();
  const linkId = await sha256Hex(linkKey);
  const first = await admin.from("kroger_links").delete().eq("id", linkId);
  const second = await admin.from("kroger_oauth_states").delete().eq("link_id", linkId);
  if ((first.error && !isMissingTable(first.error)) || (second.error && !isMissingTable(second.error))) {
    return storageFailure(first.error || second.error, "disconnect");
  }
  return json({ ok: true });
}

// ---------------------------------------------------------------- OAuth redirect (GET)

function callbackRedirect(query: string): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: `${siteUrl()}order.html?${query}`, "Cache-Control": "no-store" }
  });
}

async function handleCallback(url: URL): Promise<Response> {
  const params = url.searchParams;
  const oauthError = params.get("error");
  const code = params.get("code") || "";
  const state = params.get("state") || "";
  if (oauthError) return callbackRedirect(`kroger=error&kroger_reason=${oauthError === "access_denied" ? "denied" : "oauth"}`);

  const cfg = krogerConfig();
  if (!cfg) return callbackRedirect("kroger=error&kroger_reason=config");
  if (!code || !state) return callbackRedirect("kroger=error&kroger_reason=state");

  const stateSecret = env("KROGER_STATE_SECRET") || cfg.clientSecret;
  const linkId = await verifyState(state, stateSecret);
  if (!linkId) return callbackRedirect("kroger=error&kroger_reason=state");

  // Consume the one-time state row (delete … returning) so a replayed callback can't be reused.
  const admin = adminClient();
  const stateHash = await sha256Hex(state);
  const { data: consumed, error: stateError } = await admin
    .from("kroger_oauth_states")
    .delete()
    .eq("state_hash", stateHash)
    .select("link_id, code_verifier, expires_at");
  if (stateError) {
    console.error("NutriQuest kroger: callback storage error", (stateError && stateError.code) || "");
    return callbackRedirect("kroger=error&kroger_reason=storage");
  }
  const stateRow = Array.isArray(consumed) ? consumed[0] : consumed;
  if (
    !stateRow ||
    stateRow.link_id !== linkId ||
    !(new Date(stateRow.expires_at).getTime() > Date.now()) ||
    typeof stateRow.code_verifier !== "string" ||
    !stateRow.code_verifier
  ) {
    return callbackRedirect("kroger=error&kroger_reason=state");
  }

  const token = await tokenRequest(
    {
      grant_type: "authorization_code",
      code,
      redirect_uri: cfg.redirectUri,
      code_verifier: stateRow.code_verifier
    },
    cfg
  );
  const data = token.data;
  if (!token.ok || !data || typeof data.access_token !== "string" || !data.access_token) {
    return callbackRedirect("kroger=error&kroger_reason=token");
  }
  const expiresIn = Number(data.expires_in) > 0 ? Number(data.expires_in) : 1800;
  const nowIso = new Date().toISOString();
  const { error: saveError } = await admin.from("kroger_links").upsert(
    {
      id: linkId,
      access_token: data.access_token,
      refresh_token: typeof data.refresh_token === "string" && data.refresh_token ? data.refresh_token : null,
      expires_at: new Date(Date.now() + expiresIn * 1000).toISOString(),
      scope: clean(data.scope, 200) || CART_SCOPE,
      updated_at: nowIso
    },
    { onConflict: "id" }
  );
  if (saveError) {
    console.error("NutriQuest kroger: could not save connection", (saveError && saveError.code) || "");
    return callbackRedirect("kroger=error&kroger_reason=storage");
  }
  return callbackRedirect("kroger=connected");
}

// ---------------------------------------------------------------- HTTP entry point

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let url: URL;
  try {
    url = new URL(req.url);
  } catch (_) {
    return json({ error: "bad_request", message: "Bad request URL." }, 400);
  }
  if (req.method === "GET") {
    // Only the OAuth redirect (code/state/error) gets the browser redirect; a bare visit is JSON.
    if (!url.searchParams.has("code") && !url.searchParams.has("state") && !url.searchParams.has("error")) {
      return json({ error: "method_not_allowed", message: "POST a JSON action, or complete Kroger sign-in from the website." }, 405);
    }
    return handleCallback(url);
  }
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch (_) {
    return json({ error: "bad_json", message: "Send a JSON body." }, 400);
  }
  if (rawBody.length > MAX_BODY_BYTES) return json({ error: "too_large", message: "That request is too big." }, 413);
  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch (_) {
    return json({ error: "bad_json", message: "Send a JSON body." }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "bad_json", message: "Send a JSON object." }, 400);
  }

  const action = clean(body.action, 20);
  switch (action) {
    case "connect":
      return handleConnect(body);
    case "status":
      return handleStatus(body);
    case "stores":
      return handleStores(body);
    case "products":
      return handleProducts(body);
    case "add":
      return handleAdd(body);
    case "disconnect":
      return handleDisconnect(body);
    default:
      return json({ error: "bad_action", message: "Unknown Kroger action." }, 400);
  }
});
