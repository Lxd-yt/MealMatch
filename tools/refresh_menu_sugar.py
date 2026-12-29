"""Add published total-sugar values to the Open Food Facts chain-menu items in menus-data.js.

The first menu build only stored energy, protein, carbs and fat. This script re-reads the
existing items, asks the Open Food Facts Search-a-licious API for each product's
`nutriments.sugars_100g` (grams of total sugars per 100 g), and writes `sugar` — grams per
the item's stored serving basis ("Per 100 g" or "1 serving (N g)") — plus a "Low Sugar" tag
(5 g or less per serving, the FDA "low" nutrient level).

Honesty rules (same as the rest of NutriQuest):
  - a value is written only when Open Food Facts publishes `sugars_100g` for that exact
    product code; otherwise the item simply has no `sugar` field (never treated as 0);
  - nothing is estimated or copied from another product.

Usage:
    python tools/refresh_menu_sugar.py [--pilot 50] [--out menus-data.js] [--cache FILE]

The script is safe to re-run: items that already have a `sugar` value are kept as they are
unless Open Food Facts now has a different published value. `tools/build_menus.py` carries
the same logic, so a full menu rebuild keeps sugar too.
"""
import json
import os
import re
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

sys.stdout.reconfigure(encoding="utf-8")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

API = "https://search.openfoodfacts.org/search"
UA = {"User-Agent": "NutriQuestMenuBuilder/2.0 (educational demo)"}
FIELDS = "code,nutriments,serving_size,quantity"
LOW_SUGAR_MAX = 5.0
BATCH = 24
WORKERS = 3


def to_float(v):
    try:
        if v is None:
            return None
        if isinstance(v, (int, float)):
            return float(v)
        m = re.search(r"-?\d+(?:\.\d+)?", str(v))
        return float(m.group(0)) if m else None
    except Exception:
        return None


def serving_factor(serving):
    """Stored serving string -> multiplier from per-100 g to the item's displayed basis."""
    m = re.match(r"^1 serving \((\d+(?:\.\d+)?) g\)$", str(serving or "").strip())
    if m:
        grams = float(m.group(1))
        if 20 <= grams <= 800:
            return grams / 100.0
    return 1.0


def round1(v):
    return round(float(v) + 1e-9, 1)


def slim(v):
    return int(v) if float(v) == int(v) else v


def fetch_batch(codes, cache, lock):
    """Fetch sugars_100g for a batch of OFF codes; fills cache[code] (float or None)."""
    todo = [c for c in codes if c not in cache]
    if not todo:
        return
    query = " OR ".join("code:" + c for c in todo)
    url = API + "?" + urllib.parse.urlencode({"q": query, "page_size": str(len(todo)), "fields": FIELDS})
    req = urllib.request.Request(url, headers=UA)
    found = {}
    ok = False
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                data = json.loads(r.read().decode())
            ok = True
            for h in data.get("hits") or []:
                code = str(h.get("code") or "")
                n = h.get("nutriments") or {}
                s = to_float(n.get("sugars_100g"))
                if s is not None and not (0 <= s <= 100):
                    s = None
                found[code] = s
            break
        except Exception as e:  # noqa: BLE001 - network hiccup: back off and retry
            if attempt == 3:
                print("  ! batch failed:", str(e)[:120])
            time.sleep(1.5 * (attempt + 1))
    if not ok:
        return  # leave uncached so a re-run tries again
    with lock:
        for c in todo:
            cache[c] = found.get(c)  # None = product has no published sugars_100g


def load_cache(path):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}


def save_cache(path, cache):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(cache, f, separators=(",", ":"))
    os.replace(tmp, path)


def main():
    args = sys.argv[1:]
    out_path = os.path.join(ROOT, "menus-data.js")
    cache_path = os.path.join(tempfile.gettempdir(), "nutriquest_off_sugar_cache.json")
    pilot = 0
    i = 0
    while i < len(args):
        if args[i] == "--out" and i + 1 < len(args):
            out_path = args[i + 1]
            i += 2
        elif args[i] == "--cache" and i + 1 < len(args):
            cache_path = args[i + 1]
            i += 2
        elif args[i] == "--pilot" and i + 1 < len(args):
            pilot = int(args[i + 1])
            i += 2
        else:
            i += 1

    with open(out_path, encoding="utf-8") as f:
        raw = f.read()
    # Skip the header comments (they mention "=" in prose) and start at the assignment.
    body = raw[raw.index("window.OFF_CHAIN_MENUS"):]
    body = body[body.index("=") + 1:].strip()
    if body.endswith(";"):
        body = body[:-1]
    menus = json.loads(body)

    items = [m for chain_items in menus.values() for m in chain_items]
    codes = []
    for m in items:
        code = str(m.get("id", "")).rsplit("-", 1)[-1]
        if code.isdigit() and code not in codes:
            codes.append(code)
    if pilot:
        codes = codes[:pilot]
        keep = set(codes)
        print(f"PILOT: only refreshing the first {pilot} codes")
    else:
        keep = None

    cache = load_cache(cache_path)
    lock = threading.Lock()
    pending = [c for c in codes if c not in cache]
    batches = [pending[k:k + BATCH] for k in range(0, len(pending), BATCH)]
    print(f"{len(items)} items, {len(codes)} codes, {len(pending)} to fetch in {len(batches)} batches")
    t0 = time.time()
    done = 0
    if batches:
        with ThreadPoolExecutor(max_workers=WORKERS) as ex:
            futs = [ex.submit(fetch_batch, b, cache, lock) for b in batches]
            for fut in as_completed(futs):
                fut.result()
                done += 1
                if done % 20 == 0 or done == len(batches):
                    print(f"  {done}/{len(batches)} batches ({time.time() - t0:.0f}s), cached {len(cache)}")
        save_cache(cache_path, cache)

    changed = 0
    has_sugar = 0
    low = 0
    for m in items:
        code = str(m.get("id", "")).rsplit("-", 1)[-1]
        if keep is not None and code not in keep:
            continue
        if code not in cache:
            continue
        s100 = cache.get(code)
        tags = list(m.get("tags") or [])
        tags = [t for t in tags if t != "Low Sugar"]
        old = m.get("sugar")
        if s100 is None:
            m.pop("sugar", None)
            if tags != (m.get("tags") or []):
                m["tags"] = tags
            if old is not None:
                changed += 1
            continue
        value = round1(float(s100) * serving_factor(m.get("serving")))
        # Total sugars cannot exceed total carbohydrate. If a crowd-sourced OFF row says it
        # does (by more than rounding), that sugars value is unusable -> treat as not published.
        if value > float(m.get("carbs") or 0) + 1.0:
            s100 = None
            m.pop("sugar", None)
            if tags != (m.get("tags") or []):
                m["tags"] = tags
            if old is not None:
                changed += 1
            continue
        m["sugar"] = slim(value)
        if value <= LOW_SUGAR_MAX:
            tags.append("Low Sugar")
            low += 1
        m["tags"] = tags
        has_sugar += 1
        if old != m["sugar"]:
            changed += 1

    print(f"items with published sugar: {has_sugar} (Low Sugar tag: {low}), changed: {changed}")
    if pilot:
        sample = [m for m in items if keep is not None and str(m.get("id", "")).rsplit("-", 1)[-1] in keep and "sugar" in m][:8]
        for m in sample:
            print("  ", m["chain"], "|", m["name"], "|", m["serving"], "| sugar", m["sugar"], "g |", m["tags"])
        print("PILOT: menus-data.js not written")
        return

    payload = json.dumps(menus, ensure_ascii=False, separators=(",", ":"))
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write("// Auto-generated from live Open Food Facts Search-a-licious API (real branded products + nutrition)\n")
        f.write("// Loaded after data.js. Every item uses image: null until a user uploads an approved food photo.\n")
        f.write("// `sugar` = grams of total sugars per the item's serving basis (OFF nutriments.sugars_100g scaled);\n")
        f.write("// omitted when Open Food Facts publishes no sugars value for the product.\n")
        f.write("window.OFF_CHAIN_MENUS = " + payload + ";\n")
    print("wrote", out_path, os.path.getsize(out_path), "bytes")


if __name__ == "__main__":
    main()
