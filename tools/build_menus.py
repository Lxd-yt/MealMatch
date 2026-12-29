"""NutriQuest menu database builder.

- Keeps the original hand-tuned 56 chain definitions (legacy matching rules).
- Adds every US chain from Wikipedia's list(s) that has usable Open Food Facts items,
  matched by whole-word brand keys derived from the chain name.
- Applies tools/user_chains.json: tags already-known chains with a category, adds short-name
  aliases (e.g. "Rally's" -> Checkers) so they share the chain's keys and items, and appends
  new user-requested chains (matched with curated, non-generic brand keys; see apply_user_chains).
- Writes `sugar` (grams of total sugars per serving, from Open Food Facts `nutriments.sugars_100g`
  scaled to the item's serving basis) only when the product publishes it, plus a "Low Sugar" tag
  at 5 g or less per serving. To add sugar to an existing menus-data.js without re-querying every
  chain, run tools/refresh_menu_sugar.py.
- Writes menus-data.js (workspace) + chain_final.json (labels + keys + categories, for CHAIN_DEFS).

Usage:  python tools/build_menus.py [pilot]
"""
import urllib.request, urllib.parse, urllib.error, json, re, sys, time, html, os
from concurrent.futures import ThreadPoolExecutor, as_completed

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

API = "https://search.openfoodfacts.org/search"
FIELDS = "product_name,brands,nutriments,serving_size,quantity,ingredients_text,code"
UA = {"User-Agent": "NutriQuestMenuBuilder/2.0 (educational demo)"}
# "Low Sugar": 5 g or less of total sugars per serving (FDA "low" nutrient level), applied to
# the item's serving basis. Items with no published sugars_100g never get the tag.
LOW_SUGAR_MAX = 5.0
HERE = os.path.dirname(os.path.abspath(__file__))
CANDIDATES = os.path.join(HERE, "chain_candidates.json")
USER_CHAINS = os.path.join(HERE, "user_chains.json")
OUT_JS = os.path.join(HERE, "..", "menus-data.js")
OUT_CHAINS = os.path.join(HERE, "chain_final.json")

# (Display chain name, search terms, brand substrings (lowercase) required to keep a hit)
LEGACY_CHAINS = [
    ("McDonald's", ["McDonald's"], ["mcdonald"]),
    ("Burger King", ["Burger King"], ["burger king"]),
    ("Wendy's", ["Wendy's"], ["wendy"]),
    ("Taco Bell", ["Taco Bell"], ["taco bell"]),
    ("Chipotle", ["Chipotle"], ["chipotle"]),
    ("Chick-fil-A", ["Chick-fil-A", "Chick-fil-A menu"], ["chick-fil-a", "chick fil a"]),
    ("Subway", ["Subway"], ["subway"]),
    ("Panera Bread", ["Panera Bread", "Panera"], ["panera"]),
    ("Starbucks", ["Starbucks"], ["starbucks"]),
    ("Panda Express", ["Panda Express"], ["panda express"]),
    ("KFC", ["KFC"], ["kfc", "kentucky fried"]),
    ("Popeyes", ["Popeyes"], ["popeyes"]),
    ("Domino's", ["Domino's"], ["domino"]),
    ("Pizza Hut", ["Pizza Hut"], ["pizza hut"]),
    ("Little Caesars", ["Little Caesars"], ["little caesar"]),
    ("Papa John's", ["Papa John's"], ["papa john"]),
    ("Culver's", ["Culver's"], ["culver"]),
    ("Dairy Queen", ["Dairy Queen", "DQ"], ["dairy queen"]),
    ("Arby's", ["Arby's"], ["arby"]),
    ("Jimmy John's", ["Jimmy John's"], ["jimmy john"]),
    ("Jersey Mike's", ["Jersey Mike's"], ["jersey mike"]),
    ("Five Guys", ["Five Guys"], ["five guys"]),
    ("Shake Shack", ["Shake Shack", "ShackBurger", "Shack Stack burger"], ["shake shack"]),
    ("Whataburger", ["Whataburger"], ["whataburger"]),
    ("In-N-Out", ["In-N-Out Burger", "In-N-Out"], ["in-n-out", "in n out"]),
    ("Jack in the Box", ["Jack in the Box"], ["jack in the box"]),
    ("Sonic", ["Sonic Drive-In", "Sonic burger", "Sonic chicken", "Sonic chili", "Sonic toaster"], ["sonic"]),
    ("Raising Cane's", ["Raising Cane's", "Canes chicken", "raising canes"], ["raising cane", "canes"]),
    ("Wingstop", ["Wingstop"], ["wingstop"]),
    ("Buffalo Wild Wings", ["Buffalo Wild Wings", "BWW wings", "Buffalo Wild Wings wings", "Buffalo Wild Wings burger"], ["buffalo wild wings", "bww"]),
    ("Chili's", ["Chili's Grill & Bar", "Chili's chicken", "Chili's burger", "Chili's fajitas"], ["chili's", "chilis"]),
    ("Olive Garden", ["Olive Garden"], ["olive garden"]),
    ("Applebee's", ["Applebee's"], ["applebee"]),
    ("IHOP", ["IHOP"], ["ihop"]),
    ("Denny's", ["Denny's"], ["denny"]),
    ("Zaxby's", ["Zaxby's"], ["zaxby"]),
    ("Firehouse Subs", ["Firehouse Subs"], ["firehouse"]),
    ("Qdoba", ["Qdoba"], ["qdoba"]),
    ("Moe's", ["Moe's Southwest Grill"], ["moe's", "moes"]),
    ("El Pollo Loco", ["El Pollo Loco"], ["pollo loco"]),
    ("Noodles & Company", ["Noodles & Company"], ["noodles & company", "noodles and company"]),
    ("Sweetgreen", ["Sweetgreen", "sweetgreen bowl", "sweetgreen salad"], ["sweetgreen"]),
    ("CAVA", ["CAVA", "CAVA bowl", "CAVA grill", "CAVA chicken"], ["cava"]),
    ("Dunkin'", ["Dunkin'", "Dunkin Donuts"], ["dunkin"]),
    ("Hardee's", ["Hardee's"], ["hardee"]),
    ("Carl's Jr.", ["Carl's Jr."], ["carl's jr", "carls jr"]),
    ("Del Taco", ["Del Taco"], ["del taco"]),
    ("Potbelly", ["Potbelly"], ["potbelly"]),
    ("Schlotzsky's", ["Schlotzsky's", "Schlotzsky sandwich", "Schlotzsky deli"], ["schlotzsky"]),
    ("McAlister's Deli", ["McAlister's Deli"], ["mcalister"]),
    ("White Castle", ["White Castle"], ["white castle"]),
    ("Steak 'n Shake", ["Steak n Shake", "Steak and Shake", "Steak n Shake burger"], ["steak n shake", "steak and shake", "steak 'n shake"]),
    ("Cracker Barrel", ["Cracker Barrel"], ["cracker barrel"]),
    ("Outback Steakhouse", ["Outback Steakhouse"], ["outback"]),
    ("Papa Murphy's", ["Papa Murphy's"], ["papa murphy"]),
    ("Bojangles", ["Bojangles"], ["bojangles"]),
]

# Wikipedia display name -> canonical label (variants of existing chains, and duplicate variants among new chains)
ALIASES = {
    # variants of the original 56
    "Chipotle Mexican Grill": "Chipotle",
    "Dunkin' Donuts": "Dunkin'",
    "Bojangles' Famous Chicken 'n Biscuits": "Bojangles",
    "Raising Cane's Chicken Fingers": "Raising Cane's",
    "Moe's Southwest Grill": "Moe's",
    "Cava": "CAVA",
    "Five Guys Burgers and Fries": "Five Guys",
    "Jersey Mike's Subs": "Jersey Mike's",
    "Potbelly Sandwich Shop": "Potbelly",
    "Papa John's Pizza": "Papa John's",
    "Little Caesars Pizza": "Little Caesars",
    "Sonic Drive-In": "Sonic",
    "In-N-Out Burger": "In-N-Out",
    # duplicates among the newly added chains
    "A&W Restaurants": "A&W",
    "Checkers and Rally's": "Checkers",
    "Church's Texas Chicken": "Church's Chicken",
    "Jamba Juice": "Jamba",
    "Quizno's Classic Subs": "Quiznos",
    "Rax Roast Beef": "Rax",
    "Taco Time (Northwest)": "Taco Time",
    "Green Burrito / Red Burrito": "Green Burrito",
    "Tastee-Freeze": "Tastee-Freez",
    "Perkins Restaurant & Bakery": "Perkins Restaurant and Bakery",
    "Portillo's Restaurants": "Portillo's",
    "Pal's Sudden Service": "Pal's",
    "Pieology Pizzeria": "Pieology",
    "Giordano's Pizzeria": "Giordano's",
    "Krispy Kreme": "Krispy Kreme",
    "Steak 'n Shake": "Steak 'n Shake",
    "Big Boy": "Frisch's Big Boy",
}

CATEGORY_RULES = [
    (r"pizza|calzone|breadstick|cheesy bread|pizza", "Pizza"),
    (r"burger|cheeseburger|hamburger|whopper|big mac|mcchicken|butterburger|slider|patty melt", "Burgers"),
    (r"salad|zalad|cobb|caesar|greens", "Salads"),
    (r"burrito|bowl|taco|quesadilla|nachos|crunchwrap|fajita", "Mexican & Bowls"),
    (r"wrap|unwich|pita|gyro|panini", "Wraps & Paninis"),
    (r"club|sub|hoagie|sandwich|melt|panini|biscuit|croissant|muffin|toast|bagel|roll", "Sandwiches"),
    (r"wings?|tenders?|nuggets?|drumstick|drumette|chicken|popcorn", "Chicken & Wings"),
    (r"salmon|fish|shrimp|cod|tuna|seafood|lobster|crab", "Seafood"),
    (r"soup|chili|chowder|bisque", "Soups & Chili"),
    (r"pasta|spaghetti|fettuccine|macaroni|noodle|alfredo|lasagna|linguine|ramen", "Pasta & Noodles"),
    (r"egg|omelet|omelette|pancake|waffle|hash brown|breakfast|bacon", "Breakfast"),
    (r"fries|fry|onion ring|potato|hashbrown|mashed|corn|broccoli|rice|beans|coleslaw|slaw|side|breadstick|chips|appetizer|stick", "Sides"),
    (r"shake|sundae|cone|blizzard|mcflurry|cookie|brownie|cake|pie|donut|doughnut|churro|cinnamon|dessert|ice cream|frosty|cheesecake", "Desserts"),
    (r"coffee|latte|frappe|tea|lemonade|soda|cola|pepsi|sprite|drink|shake|smoothie|refresher|juice|milk|bottle|water", "Drinks"),
]

MEAT_WORDS = r"\b(chicken|beef|steak|pork|bacon|ham|turkey|fish|salmon|shrimp|tuna|cod|sausage|pepperoni|meatball|meat|brisket|carnitas|barbacoa|carne|crispy chicken|nugget|tender|wing|hot ?dog|gyro|lamb|crab|lobster|anchov|duck|pastrami|salami|prosciutto)\b"
JUNK_RE = re.compile(r"gift ?card|gift (?:box|set|basket|pack)|t-?shirt|hoodie|plush|\btoy\b|\bmerch|sticker|keychain|magnet|dog food|cat food|pet food|\bposter\b|\btote\b|\bcap\b|\bhat\b|fridge|bottle opener|souvenir|logo|^\W*$")

# Generic first words that should not be stripped as a brand prefix on their own
FIRST_WORD_STOP = {"the", "pizza", "papa", "big", "golden", "green", "red", "white", "black", "little", "round", "original",
                   "famous", "great", "sweet", "fresh", "healthy", "hot", "old", "new", "el", "la", "las", "los", "le", "san",
                   "cafe", "café", "house", "home", "mr", "mrs", "ms", "sir", "captain", "jersey", "corner", "village", "burger",
                   "taco", "pollo", "china", "china", "blue", "blue", "pink", "silver", "star", "sun", "moon", "royal", "royal",
                   "united", "american", "national", "city", "country", "town", "fire", "ice", "sea", "ocean", "island", "islands"}


def norm(s):
    s = str(s or "").lower().replace("\u2019", "'").replace("\u2018", "'")
    return re.sub(r"\s+", " ", s).strip()


def key_norm(s):
    """Normaliser for whole-word brand matching: lowercase, & -> and, drop apostrophes, punctuation -> space."""
    s = str(s or "").lower().replace("\u2019", "'").replace("\u2018", "'").replace("`", "'")
    s = s.replace("&", " and ")
    s = s.replace("'", "")
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def jnorm(s):
    """Mirror of api.js normText() for matchKnownChain keys."""
    s = str(s or "").lower().replace("\u2018", "").replace("\u2019", "").replace("'", "").replace("`", "")
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return s.strip()


def auto_keys(label):
    base = key_norm(label)
    keys = set()
    cands = {base, jnorm(label), jnorm(label.replace("&", " and "))}
    if base.startswith("the "):
        cands.add(base[4:])
        cands.add(jnorm(label[4:]))
    for c in list(cands):
        words = c.split()
        if words and words[-1].endswith("s") and len(words[-1]) > 4 and not words[-1].endswith("ss"):
            cands.add(" ".join(words[:-1] + [words[-1][:-1]]))
    for c in cands:
        if len(c.replace(" ", "")) >= 2:
            keys.add(c)
    return sorted(keys)


def title_case(s):
    if s and s == s.upper() and any(c.isalpha() for c in s):
        return s.title()
    return s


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


def clean_name(name, chain):
    n = html.unescape(str(name or "")).strip()
    if not n:
        return ""
    # normalise curly apostrophes so "Papa John’s …" strips like "Papa John's …"
    n = n.replace("\u2019", "'").replace("\u2018", "'")
    n = re.sub(r"^[a-z]{2}:\s*", "", n, flags=re.I)
    chain_parts = [re.escape(p.strip()) for p in re.split(r"[/&]", chain) if p.strip()]
    # brands often drop the apostrophe ("Braums ..." vs "Braum's") — strip that form too
    no_apos = re.sub(r"['\u2019]", "", chain).strip()
    if no_apos and no_apos != chain.strip():
        chain_parts.append(re.escape(no_apos))
    if chain_parts:
        alt = "|".join(chain_parts)
        n = re.sub(r"^" + re.escape(chain.strip()) + r"[\s,\-:]+", "", n, flags=re.I)
        n = re.sub(r"^(?:" + alt + r")[\s,\-:]+", "", n, flags=re.I)
        n = re.sub(r"^&\s*(?:" + alt + r")?[\s,\-:]+", "", n, flags=re.I)
        n = re.sub(r"^&\s+", "", n)
        n = re.sub(r"[\s,\-:]+(?:" + alt + r")$", "", n, flags=re.I)
        # leading first brand word on multi-word chains ("Panera Blue Cheese" -> "Blue Cheese")
        first = chain.strip().split()[0].strip("&,.")
        if len(chain.strip().split()) > 1 and len(first) >= 5 and first.lower() not in FIRST_WORD_STOP and first.lower() != "frisch's":
            n = re.sub(r"^" + re.escape(first) + r"[\s,\-:]+", "", n, flags=re.I)
    n = re.sub(r"\s+", " ", n).strip(" ,-\u2013\u2014|&")
    if n.lower() == chain.strip().lower():
        return ""  # product is literally just the brand name, not a dish
    n = title_case(n)
    return n


def parse_grams(text):
    t = str(text or "").lower()
    m = re.search(r"(\d+(?:[.,]\d+)?)\s*(kg|g|grams?)\b", t)
    if not m:
        return None
    val = float(m.group(1).replace(",", "."))
    if m.group(2) == "kg":
        val *= 1000
    return val


def infer_category(name):
    n = name.lower()
    for pattern, cat in CATEGORY_RULES:
        if re.search(pattern, n):
            return cat
    return "Entrees"


def infer_tags(name, kcal, protein, carbs, fat, sugar=None):
    tags = []
    n = name.lower()
    if protein >= 25 and kcal > 0:
        tags.append("High Protein")
    if protein >= 15 and carbs <= 15 and kcal > 0:
        tags.append("Low Carb")
    if protein >= 15 and carbs <= 8 and fat >= 8:
        tags.append("Keto")
    if 0 < kcal <= 400:
        tags.append("Low Calorie")
    if sugar is not None and sugar <= LOW_SUGAR_MAX:
        tags.append("Low Sugar")
    if not re.search(MEAT_WORDS, n) and not re.search(r"fish|shrimp|gelatin|lard|tallow", n):
        if not re.search(r"\b(cheese|milk|cream|butter|yogurt|egg|ranch|mayo|parmesan|cheddar|mozzarella)\b", n):
            tags.append("Vegan")
        if not re.search(r"\b(beef|chicken|pork|steak)\b", n):
            tags.append("Vegetarian")
    # Keep "Low Sugar" when it is present (one extra slot), otherwise the historical 5-tag cap.
    return tags[:6] if "Low Sugar" in tags else tags[:5]


def normalize_hit(hit, chain):
    name = clean_name(hit.get("product_name"), chain)
    if not name or len(name) < 3 or len(name) > 90:
        return None
    if JUNK_RE.search(name.lower()):
        return None
    n = hit.get("nutriments") or {}
    kcal = to_float(n.get("energy-kcal_100g"))
    if kcal is None:
        kj = to_float(n.get("energy-kj_100g")) or to_float(n.get("energy_100g"))
        if kj is not None:
            kcal = kj / 4.184
    protein = to_float(n.get("proteins_100g"))
    carbs = to_float(n.get("carbohydrates_100g"))
    fat = to_float(n.get("fat_100g"))
    # Total sugars (g per 100 g) as published by Open Food Facts; None when absent (never 0 by default).
    sugar = to_float(n.get("sugars_100g"))
    if sugar is not None and not (0 <= sugar <= 100):
        sugar = None

    if (protein or 0) > 100 or (carbs or 0) > 100 or (fat or 0) > 100 or (kcal or 0) > 950:
        if (kcal or 0) > 950 and (protein or 0) > 100:
            kcal = kcal / 100 if kcal else kcal
            protein = protein / 100 if protein else protein
            carbs = carbs / 100 if carbs else carbs
            fat = fat / 100 if fat else fat
        elif (kcal or 0) > 950:
            kcal = kcal / 4.184 if kcal else kcal

    if kcal is None and protein and carbs and fat:
        kcal = protein * 4 + carbs * 4 + fat * 9
    if kcal is None or kcal <= 0 or kcal > 900:
        return None
    protein = max(0.0, min(100.0, protein or 0.0))
    carbs = max(0.0, min(100.0, carbs or 0.0))
    fat = max(0.0, min(100.0, fat or 0.0))

    calc_kcal = protein * 4 + carbs * 4 + fat * 9
    if calc_kcal > 40 and (kcal < calc_kcal * 0.45 or kcal > calc_kcal * 1.9):
        kcal = calc_kcal

    grams = parse_grams(hit.get("serving_size")) or parse_grams(hit.get("quantity"))
    if grams and 20 <= grams <= 800:
        factor = grams / 100.0
        serving = "Per 100 g" if round(grams) == 100 else f"1 serving ({round(grams)} g)"
    else:
        factor = 1.0
        serving = "Per 100 g"

    kcal_s = round(kcal * factor)
    if kcal_s <= 0 or kcal_s > 2000:
        return None
    protein_s = round(protein * factor, 1)
    carbs_s = round(carbs * factor, 1)
    fat_s = round(fat * factor, 1)
    if protein_s == int(protein_s):
        protein_s = int(protein_s)
    if carbs_s == int(carbs_s):
        carbs_s = int(carbs_s)
    if fat_s == int(fat_s):
        fat_s = int(fat_s)
    sugar_s = None
    if sugar is not None:
        sugar_s = round(sugar * factor, 1)
        if sugar_s == int(sugar_s):
            sugar_s = int(sugar_s)
        # Total sugars cannot exceed total carbohydrate; an OFF row that says so (beyond rounding)
        # is inconsistent, so its sugar value is treated as not published.
        if sugar_s > carbs_s + 1.0:
            sugar_s = None

    ing_text = str(hit.get("ingredients_text") or "").strip()
    ingredients = []
    if ing_text:
        parts = [p.strip(" .;") for p in re.split(r"[,;]", ing_text) if p.strip(" .;")]
        for p in parts[:6]:
            if len(p) <= 60:
                ingredients.append({"name": p[:1].upper() + p[1:]})
    if not ingredients:
        ingredients = [{"name": name}]

    category = infer_category(name)
    tags = infer_tags(name, kcal_s, protein_s, carbs_s, fat_s, sugar_s)

    code = str(hit.get("code") or "")
    slug = re.sub(r"[^a-z0-9]+", "-", chain.lower()).strip("-")
    item = {
        "id": f"off-{slug}-{code or abs(hash((chain, name.lower())))}",
        "chain": chain,
        "name": name,
        "category": category,
        "serving": serving,
        "image": None,
        "ingredients": ingredients,
        "kcal": kcal_s,
        "protein": protein_s,
        "carbs": carbs_s,
        "fat": fat_s,
        "tags": tags,
        "source": "Open Food Facts",
    }
    if sugar_s is not None:
        item["sugar"] = sugar_s
    return item


def fetch_page(query, page, page_size=100):
    params = {"q": query, "page_size": str(page_size), "page": str(page), "fields": FIELDS}
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=UA)
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            if e.code == 400:
                return None  # query syntax rejected (e.g. "Hot 'n Now") -> caller retries with a cleaned term
            if attempt == 3:
                print("  ! fetch failed", query, page, e)
                return {"hits": []}
            time.sleep(1.2 * (attempt + 1))
        except Exception as e:
            if attempt == 3:
                print("  ! fetch failed", query, page, e)
                return {"hits": []}
            time.sleep(1.2 * (attempt + 1))


def hit_matches(hit, chain):
    """Return True when the OFF hit belongs to this chain."""
    brand_vals = hit.get("brands") or []
    if isinstance(brand_vals, str):
        brand_vals = [brand_vals]
    raw_brand = " ".join(norm(b.replace("xx:", "")) for b in brand_vals)
    name_text = norm(hit.get("product_name"))
    if chain["mode"] == "legacy":
        return any(bk in raw_brand for bk in chain["brand_keys"]) or any(name_text.startswith(bk) for bk in chain["brand_keys"])
    btxt = " " + key_norm(raw_brand) + " "
    ntxt = key_norm(name_text)
    for k in chain["brand_keys"]:
        if (" " + k + " ") in btxt:
            return True
        # brand_only chains (short/generic names) only trust the brand field, never a product title
        if not chain.get("brand_only") and (ntxt == k or ntxt.startswith(k + " ")):
            return True
    return False


def strip_item_prefixes(name, prefixes):
    """Drop leftover store words from an item name ("General Store, Taco Pizza" -> "Taco Pizza")."""
    out = name
    for p in prefixes or []:
        p = str(p or "").strip()
        if p and out.lower().startswith(p.lower()):
            rest = out[len(p):].lstrip(" ,-:;&").strip()
            if len(rest) >= 3:
                out = title_case(rest)
    return out


def collect_chain(chain):
    raw = []
    terms = list(chain["terms"])
    tried = set()
    i = 0
    while i < len(terms):
        term = terms[i]
        i += 1
        if term in tried:
            continue
        tried.add(term)
        for page in (1, 2):
            d = fetch_page(term, page)
            if d is None:
                # Lucene rejected the query (often an apostrophe); retry a cleaned spelling
                cleaned = re.sub(r"['\u2019]", " ", term)
                cleaned = re.sub(r"\s+", " ", cleaned).strip()
                if cleaned and cleaned not in tried:
                    terms.append(cleaned)
                break
            hits = d.get("hits") or []
            if not hits:
                break
            raw.extend(hits)
            if len(hits) < 100:
                break
    items = {}
    for h in raw:
        if not hit_matches(h, chain):
            continue
        item = normalize_hit(h, chain["label"])
        if not item:
            continue
        if chain.get("strip_prefix"):
            item["name"] = strip_item_prefixes(item["name"], chain["strip_prefix"])
            if len(item["name"]) < 3 or JUNK_RE.search(item["name"].lower()):
                continue
        key = norm(item["name"])
        if key not in items:
            items[key] = item
        else:
            if items[key]["serving"] == "Per 100 g" and item["serving"] != "Per 100 g":
                items[key] = item
    out = list(items.values())
    out.sort(key=lambda x: x["name"].lower())
    return chain["label"], out


def build_chain_list():
    chains = []
    seen = set()
    for label, terms, keys in LEGACY_CHAINS:
        seen.add(key_norm(label))
        chains.append({"label": label, "terms": terms, "brand_keys": keys, "def_keys": auto_keys(label), "mode": "legacy", "origin": "legacy"})
    cands = json.load(open(CANDIDATES, encoding="utf-8"))
    added = 0
    for c in cands:
        raw_name = re.sub(r"\s+", " ", c["name"]).strip()
        label = ALIASES.get(raw_name, raw_name)
        k = key_norm(label)
        if not k or k in seen:
            continue
        seen.add(k)
        chains.append({"label": label, "terms": [label], "brand_keys": auto_keys(label), "def_keys": auto_keys(label), "mode": "auto", "origin": "wikipedia:" + c.get("section", "")})
        added += 1
    added += apply_user_chains(chains)
    return chains, added


def load_user_chains():
    """Curated list of user-requested restaurants (tools/user_chains.json).

    Entry kinds:
      {"name", "category"}                       chain already known -> just tag it with the category
      {"name", "alias_of", "category"}           short name / variant of an existing chain -> add its keys to that chain
      {"name", "category", "terms", "keys",      new chain. "keys" are the search/recognition keys written to CHAIN_DEFS,
       "brand_keys", "brand_only",               "brand_keys" are the OFF brand-matching keys (curated - generic words never
       "strip_prefix"}                           match), "brand_only" trusts only the brand field, "strip_prefix" tidies names
    """
    if not os.path.exists(USER_CHAINS):
        return []
    with open(USER_CHAINS, encoding="utf-8") as f:
        return json.load(f)


def apply_user_chains(chains):
    by_label = {c["label"]: c for c in chains}
    by_key = {key_norm(c["label"]): c for c in chains}
    added = 0
    for u in load_user_chains():
        name = re.sub(r"\s+", " ", str(u.get("name") or "").strip())
        if not name:
            continue
        cat = str(u.get("category") or "").strip()
        extra = [key_norm(k) for k in (u.get("keys") or [])]
        target = u.get("alias_of")
        if target:
            ch = by_label.get(target)
            if not ch:
                print("  ! user_chains: alias target not found:", target, "(for", name + ")")
                continue
            if ch["mode"] == "legacy":
                # legacy chains match brand substrings of the raw lowercased brand ("rally's"), not key_norm tokens
                brand_add = [norm(name).lower(), re.sub(r"['\u2019]", "", norm(name).lower())]
            else:
                brand_add = u.get("keys") or auto_keys(name)
            for k in brand_add:
                if k and k not in ch["brand_keys"]:
                    ch["brand_keys"].append(k)
            for k in (u.get("keys") or auto_keys(name)) + extra:
                if k and k not in ch["def_keys"]:
                    ch["def_keys"].append(k)
            if cat and not ch.get("category"):
                ch["category"] = cat
            continue
        ch = by_label.get(name) or by_key.get(key_norm(name))
        if ch is None:
            # whole-word key lookup ("Tubby's Sub Shops" -> chain keyed "tubbys")
            padded = " " + key_norm(name) + " "
            for c in chains:
                if any(len(k) >= 3 and (" " + k + " ") in padded for k in c["brand_keys"] if c["mode"] == "auto"):
                    ch = c
                    break
        if ch is not None:
            if cat and not ch.get("category"):
                ch["category"] = cat
            for k in extra:
                if k not in ch["def_keys"]:
                    ch["def_keys"].append(k)
            continue
        keys = [key_norm(k) for k in (u.get("keys") or [])] or auto_keys(name)
        brand_keys = [key_norm(k) for k in (u.get("brand_keys") or [])] or keys
        chains.append({
            "label": name,
            "terms": u.get("terms") or [name],
            "brand_keys": brand_keys,
            "def_keys": keys,
            "mode": "auto",
            "origin": "user-list:" + (cat or "other"),
            "category": cat,
            "brand_only": bool(u.get("brand_only")),
            "strip_prefix": u.get("strip_prefix") or [],
        })
        by_label[name] = chains[-1]
        by_key[key_norm(name)] = chains[-1]
        added += 1
    return added


if __name__ == "__main__":
    pilot = len(sys.argv) > 1 and sys.argv[1] == "pilot"
    chains, added = build_chain_list()
    print("chains to query:", len(chains), "(legacy", len(LEGACY_CHAINS), "+ new", added, ")")
    if pilot:
        picks = [c for c in chains if c["origin"] != "legacy"][:: max(1, added // 36)][:36]
        chains = picks
        print("PILOT on", len(chains), "new chains:", [c["label"] for c in chains])

    all_menus = {}
    t0 = time.time()
    with ThreadPoolExecutor(max_workers=6) as ex:
        futs = {ex.submit(collect_chain, c): c for c in chains}
        for fut in as_completed(futs):
            c = futs[fut]
            try:
                label, items = fut.result()
            except Exception as e:
                print("  ! error", c["label"], e)
                label, items = c["label"], []
            all_menus[label] = items
            if pilot or c["mode"] == "legacy":
                print(f"{label:34s} -> {len(items):4d} items  ({time.time()-t0:.1f}s)")
    if pilot:
        print("pilot total:", sum(len(v) for v in all_menus.values()), "items across", sum(1 for v in all_menus.values() if v), "of", len(all_menus), "chains")
        for label, items in all_menus.items():
            if items:
                print("  ", label, "|", "; ".join(i["name"] for i in items[:5]))
        raise SystemExit(0)

    ordered = {c["label"]: all_menus.get(c["label"], []) for c in chains}
    total = sum(len(v) for v in ordered.values())
    empty = [k for k, v in ordered.items() if not v]
    payload = json.dumps(ordered, ensure_ascii=False, separators=(",", ":"))
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// Auto-generated from live Open Food Facts Search-a-licious API (real branded products + nutrition)\n")
        f.write("// Loaded after data.js. Every item uses image: null until a user uploads an approved food photo.\n")
        f.write("window.OFF_CHAIN_MENUS = " + payload + ";\n")
    final = [{"label": c["label"], "keys": c.get("def_keys") or auto_keys(c["label"]), "origin": c["origin"], "category": c.get("category", ""), "items": len(ordered[c["label"]])} for c in chains]
    json.dump(final, open(OUT_CHAINS, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print("TOTAL", total, "items across", sum(1 for v in ordered.values() if v), "chains with items /", len(ordered), "chains defined;", len(empty), "empty")
    print("js bytes:", os.path.getsize(OUT_JS), "| wrote", OUT_JS, "and", OUT_CHAINS)
