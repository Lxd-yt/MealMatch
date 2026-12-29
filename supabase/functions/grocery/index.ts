// NutriQuest grocery — hands a homemade recipe's shopping list to Instacart as a pre-filled list.
//
//   Browser (JSON body, no sign-in needed):
//     { title: "Chicken Quinoa Power Bowl",
//       items: [{ name: "chicken breast", displayText: "1 lb chicken breast", quantity: 1, unit: "lb" }, …] }
//     -> { url }   Instacart shopping-list page (products_link_url)
//
// How it works: POST {INSTACART_API_BASE}/idp/v1/products/products_link with
// "Authorization: Bearer <INSTACART_API_KEY>" (Instacart Developer Platform, "Create products
// link" endpoint, link_type "shopping_list"; docs.instacart.com, read 2026-12-28). Instacart
// returns a products_link_url. The user opens it, picks the store that delivers to them,
// reviews each item, adds everything to the cart and checks out in Instacart. Nothing is
// ordered by this function and no payment details ever pass through it.
//
// DEPLOY WITH JWT VERIFICATION OFF (supabase/config.toml: verify_jwt = false for this
// function, or `supabase functions deploy grocery --no-verify-jwt`). The Instacart key is a
// server-side secret: the function only accepts a strict, size-limited shopping list, never
// returns the key and never proxies arbitrary requests.
//
// Secrets to set (Edge Functions -> Secrets):
//   INSTACART_API_KEY     Instacart Developer Platform API key (never put this in the website files)
// Optional:
//   INSTACART_API_BASE    default https://connect.instacart.com (production)
//                         development keys use https://connect.dev.instacart.tools
//   SITE_URL              default https://lxd-yt.github.io/NutriQuest/ (partner_linkback_url)
//
// If INSTACART_API_KEY is missing the function answers 501 { error: "not_configured" }; the
// website then falls back to a ready-made list with a per-ingredient search link.
//
// Limits (api.js recipeShoppingList applies the same ones): 1-30 items, title <= 100 chars,
// name <= 80, displayText <= 140, quantity 0.01-100, unit from Instacart's documented list of
// accepted units below. Anything else is rejected with 400 before Instacart is called.

const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

// Units Instacart's shopping-list API accepts (docs.instacart.com → Units of measurement,
// read 2026-12-28). Keep in sync with INSTACART_UNITS in api.js. An unsupported unit makes
// Instacart's quantity matching fail, so nothing outside this list is ever forwarded.
const INSTACART_UNITS = new Set<string>([
  "each", "bunch", "bunches", "can", "cans", "ears", "head", "heads", "package", "packages", "packet",
  "large", "lrg", "lge", "lg", "medium", "med", "md", "small", "sm",
  "cup", "cups", "c", "tablespoon", "tablespoons", "tb", "tbs", "teaspoon", "teaspoons", "ts", "tsp", "tspn",
  "gallon", "gallons", "gal", "gals", "milliliter", "millilitre", "milliliters", "millilitres", "ml", "mls",
  "liter", "litre", "liters", "litres", "l", "pint", "pints", "pt", "pts", "quart", "quarts", "qt", "qts",
  "gram", "grams", "g", "gs", "kilogram", "kilograms", "kg", "kgs", "pound", "pounds", "lb", "lbs",
  "ounce", "ounces", "oz", "fl oz can", "fl oz container", "fl oz jar", "fl oz pouch", "fl oz ounce",
  "lb bag", "lb can", "lb container", "per lb", "oz bag", "oz can", "oz container", "pt container"
]);

const MAX_ITEMS = 30;
// Instacart accepts 1-365 days for expires_in; a shopping list is meant for this week's shop.
const EXPIRES_IN_DAYS = 7;
// Keep the request body small: 30 items x ~250 bytes plus JSON overhead stays well under this.
const MAX_BODY_BYTES = 16 * 1024;

type LineItem = {
  name: string;
  display_text: string;
  line_item_measurements: Array<{ quantity: number; unit: string }>;
};

function env(name: string): string {
  return Deno.env.get(name) || "";
}

function siteUrl(): string {
  const raw = env("SITE_URL") || "https://lxd-yt.github.io/NutriQuest/";
  return raw.endsWith("/") ? raw : raw + "/";
}

function apiBase(): string {
  return (env("INSTACART_API_BASE") || "https://connect.instacart.com").replace(/\/+$/, "");
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" }
  });
}

// Collapses whitespace, trims and caps the length of a user-supplied string.
function clean(value: unknown, max: number): string {
  return String(value == null ? "" : value).replace(/\s+/g, " ").trim().slice(0, max);
}

function readLineItems(body: any): { items?: LineItem[]; error?: string } {
  const raw = body && body.items;
  if (!Array.isArray(raw) || raw.length === 0) return { error: "Add at least one ingredient to the list." };
  if (raw.length > MAX_ITEMS) return { error: `A shopping list can have at most ${MAX_ITEMS} items.` };
  const items: LineItem[] = [];
  for (const it of raw) {
    const name = clean(it && it.name, 80);
    if (!name) return { error: "Every item needs a name." };
    const quantity = Math.round(Number(it && it.quantity) * 100) / 100;
    if (!Number.isFinite(quantity) || quantity < 0.01 || quantity > 100) {
      return { error: `“${name}” has an invalid quantity.` };
    }
    const unit = clean(it && it.unit, 24).toLowerCase();
    if (!INSTACART_UNITS.has(unit)) {
      return { error: `“${name}” uses a unit shopping lists don't accept (${unit || "none"}).` };
    }
    const displayText = clean(it && it.displayText, 140) || `${quantity} ${unit} ${name}`;
    items.push({ name, display_text: displayText, line_item_measurements: [{ quantity, unit }] });
  }
  return { items };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  // Without a key there is nothing to call — say so plainly so the site can fall back.
  const key = env("INSTACART_API_KEY");
  if (!key) {
    return json({ error: "not_configured", message: "INSTACART_API_KEY is not set on the grocery function." }, 501);
  }

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch (_) {
    return json({ error: "bad_json", message: "Send a JSON body." }, 400);
  }
  if (rawBody.length > MAX_BODY_BYTES) {
    return json({ error: "too_large", message: "That shopping list is too big." }, 413);
  }
  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch (_) {
    return json({ error: "bad_json", message: "Send a JSON body." }, 400);
  }

  const title = clean(body && body.title, 100) || "NutriQuest shopping list";
  const parsed = readLineItems(body);
  if (!parsed.items) return json({ error: "bad_request", message: parsed.error }, 400);

  const payload = {
    title,
    link_type: "shopping_list",
    expires_in: EXPIRES_IN_DAYS,
    line_items: parsed.items,
    landing_page_configuration: { partner_linkback_url: siteUrl() }
  };

  let res: Response;
  try {
    res = await fetch(`${apiBase()}/idp/v1/products/products_link`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error("NutriQuest grocery: Instacart request failed", err);
    return json({ error: "instacart_unreachable", message: "Couldn't reach Instacart. Try again in a moment." }, 502);
  }

  const data: any = await res.json().catch(() => null);
  const url = data && typeof data.products_link_url === "string" ? data.products_link_url : "";
  if (!res.ok || !/^https:\/\//i.test(url)) {
    // Log only the status and Instacart's message — never the key or the request headers.
    const detail = data && (data.message || data.error || (Array.isArray(data.errors) && data.errors.join("; ")));
    console.error("NutriQuest grocery: Instacart refused the list", res.status, detail || "");
    return json(
      {
        error: "instacart_error",
        message: "Instacart didn't accept the shopping list right now. Try again, or use the per-ingredient links."
      },
      502
    );
  }
  return json({ url });
});
