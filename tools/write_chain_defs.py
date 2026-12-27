"""Write CHAIN_DEFS + CHAIN_CATEGORIES into api.js from tools/chain_final.json (+ existing tuned legacy keys)."""
import json, re, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
WS = r"C:\Users\Liamx\.freecode\scratch\2026-12-27-build-a-website-that-lets-you-fi-8f6fe90b"
final = json.load(open(WS + r"\tools\chain_final.json", encoding="utf-8"))
api = open(WS + r"\api.js", encoding="utf-8").read()

m = re.search(r"  const CHAIN_DEFS = \[\n(.*?)\n  \];", api, flags=re.S)
assert m, "CHAIN_DEFS block not found"
old_keys = {}
for line in m.group(1).split("\n"):
    mm = re.match(r'\s*\{ label: "([^"]*)", keys: \[(.*?)\] \},?\s*$', line)
    if mm:
        old_keys[mm.group(1)] = re.findall(r'"([^"]*)"', mm.group(2))
print("existing CHAIN_DEFS parsed:", len(old_keys))


def js(s):
    return json.dumps(s, ensure_ascii=False)


def clean_key(k):
    k = re.sub(r"\s+", " ", str(k or "")).strip()
    k = re.sub(r"[^a-z0-9 ]+", "", k.lower())
    return k


used = set()
rows = []
total_keys = 0
cats = {}
for c in final:
    label = c["label"]
    keys = []
    # legacy chains keep their hand-tuned keys from api.js; everything else uses chain_final.json keys
    candidates = (old_keys.get(label, []) if c["origin"] == "legacy" else []) + (c.get("keys") or [])
    for k in candidates:
        k = clean_key(k)
        if not k or k in used or k in keys or len(k.replace(" ", "")) < 2:
            continue
        keys.append(k)
    used.update(keys)
    total_keys += len(keys)
    rows.append(f"    {{ label: {js(label)}, keys: [{', '.join(js(k) for k in keys)}] }}")
    if c.get("category"):
        cats[label] = c["category"]

block = "  const CHAIN_DEFS = [\n" + ",\n".join(rows) + "\n  ];\n\n  // Category each user-curated chain belongs to (label -> category); powers category search on the Location page.\n  const CHAIN_CATEGORIES = {\n" + ",\n".join(f"    {js(k)}: {js(v)}" for k, v in cats.items()) + "\n  };"
api2 = api[:m.start()] + block + api[m.end():]

# refresh the data comment line + export the categories
api2 = re.sub(
    r"// - data\.js \+ menus-data\.js: .*",
    f"// - data.js + menus-data.js: Curated published menus + 10,000+ real branded items across {sum(1 for c in final if c['items'])} chains",
    api2, count=1)
if "CHAIN_CATEGORIES," not in api2:
    api2 = api2.replace("    CHAIN_DEFS,\n", "    CHAIN_DEFS,\n    CHAIN_CATEGORIES,\n", 1)
assert "    CHAIN_CATEGORIES,\n" in api2, "export not added"
open(WS + r"\api.js", "w", encoding="utf-8", newline="\n").write(api2)
print("wrote CHAIN_DEFS:", len(rows), "chains,", total_keys, "keys | categories:", len(cats), "| zero-key chains:", [c["label"] for c, r in zip(final, rows) if r.endswith("keys: [] }")])
print("api.js bytes:", len(api2.encode("utf-8")))
