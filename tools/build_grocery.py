"""Build grocery-data.js from USDA FoodData Central (Foundation Foods + SR Legacy).

Every number comes straight from the official USDA CSV downloads (per 100 g). Nothing is
estimated: an item is skipped if USDA has no energy value for it. Display names and the
short "searchTerm" used for the grocery-app hand-off are curated here; nutrition is not.

Usage:
    python tools/build_grocery.py [--zips DIR] [--out grocery-data.js]

The two USDA zips are downloaded into --zips (default: tools/_fdc_cache) when missing.
Sources:
    https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_foundation_food_csv_2026-10-29.zip
    https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip
"""
import csv
import io
import os
import sys
import urllib.request
import zipfile

sys.stdout.reconfigure(encoding="utf-8")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
FDC_URLS = [
    ("foundation.zip", "https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_foundation_food_csv_2026-10-29.zip"),
    ("sr_legacy.zip", "https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip"),
]
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

# USDA nutrient ids: 1008 energy kcal, 1003 protein, 1005 carbohydrate, 1004 fat, 1079 fiber,
# 1062 energy kJ, 2047/2048 Atwater energy kcal, 2000 total sugars incl. NLEA, 1063 total sugars.
# (All per 100 g.)  Sugar is written only when USDA publishes a value — never assumed to be 0.
WANT = {"1008", "1003", "1005", "1004", "1079", "1062", "2047", "2048", "2000", "1063"}

# "Low Sugar" tag: 5 g or less of total sugars per serving — the FDA "low" nutrient level
# (5 g or less per reference amount). Grocery items are shown per 100 g, so per 100 g here.
LOW_SUGAR_MAX = 5.0

# Curated list: (fdc_id, display name, hand-off search term, grocery category, diet flags, extra tags)
# Diet flags: v=vegan, g=vegetarian (not vegan), f=gluten-free, d=dairy-free, n=contains nuts,
#             s=seafood, p=pork. Flags are only set when the plain USDA food itself qualifies
#             (no brand recipe assumptions for packaged snacks/breads).
# "High Protein", "Low Carb", "Keto" and "Low Calorie" are derived from the USDA numbers below.
G = "Gluten-Free"
ITEMS = [
    # ---------------- Produce ----------------
    (173944, "Bananas", "bananas", "Produce", "vf", []),
    (171688, "Apples", "apples", "Produce", "vf", []),
    (169097, "Oranges", "oranges", "Produce", "vf", []),
    (167762, "Strawberries", "strawberries", "Produce", "vf", []),
    (171711, "Blueberries", "blueberries", "Produce", "vf", []),
    (174683, "Grapes", "grapes", "Produce", "vf", []),
    (171705, "Avocado", "avocado", "Produce", "vf", []),
    (170457, "Tomatoes", "tomatoes", "Produce", "vf", []),
    (170379, "Broccoli", "broccoli", "Produce", "vf", []),
    (168462, "Spinach", "spinach", "Produce", "vf", []),
    (170393, "Carrots", "carrots", "Produce", "vf", []),
    (168482, "Sweet Potato", "sweet potato", "Produce", "vf", []),
    (170027, "Russet Potatoes", "russet potatoes", "Produce", "vf", []),
    (170000, "Onions", "onions", "Produce", "vf", []),
    (170427, "Green Bell Pepper", "green bell pepper", "Produce", "vf", []),
    (168409, "Cucumber", "cucumber", "Produce", "vf", []),
    (2346389, "Romaine Lettuce", "romaine lettuce", "Produce", "vf", []),
    (169251, "White Mushrooms", "mushrooms", "Produce", "vf", []),
    (167765, "Watermelon", "watermelon", "Produce", "vf", []),
    (169124, "Pineapple", "pineapple", "Produce", "vf", []),
    (169910, "Mango", "mango", "Produce", "vf", []),
    (169928, "Peaches", "peaches", "Produce", "vf", []),
    (169118, "Pears", "pears", "Produce", "vf", []),
    (167746, "Lemons", "lemons", "Produce", "vf", []),
    (169998, "Corn on the Cob", "corn on the cob", "Produce", "vf", []),
    (169961, "Green Beans", "green beans", "Produce", "vf", []),
    (169986, "Cauliflower", "cauliflower", "Produce", "vf", []),
    (168421, "Kale", "kale", "Produce", "vf", []),
    (167755, "Raspberries", "raspberries", "Produce", "vf", []),
    (171719, "Cherries", "cherries", "Produce", "vf", []),
    (168153, "Kiwi", "kiwi", "Produce", "vf", []),
    (169975, "Cabbage", "cabbage", "Produce", "vf", []),
    (169291, "Zucchini", "zucchini", "Produce", "vf", []),
    # ---------------- Meat & Seafood ----------------
    (171077, "Chicken Breast, Boneless Skinless (raw)", "chicken breast", "Meat & Seafood", "fd", ["Poultry"]),
    (173627, "Chicken Thigh, Meat Only (raw)", "chicken thigh", "Meat & Seafood", "fd", ["Poultry"]),
    (173614, "Chicken Drumsticks (raw)", "chicken drumsticks", "Meat & Seafood", "fd", ["Poultry"]),
    (171116, "Ground Chicken (raw)", "ground chicken", "Meat & Seafood", "fd", ["Poultry"]),
    (2514743, "Ground Beef 90/10 (raw)", "ground beef 90 lean", "Meat & Seafood", "fd", ["Beef"]),
    (171796, "Ground Beef 85/15 (raw)", "ground beef 85 lean", "Meat & Seafood", "fd", ["Beef"]),
    (173110, "Ground Beef 93/7 (raw)", "ground beef 93 lean", "Meat & Seafood", "fd", ["Beef"]),
    (168249, "Pork Tenderloin (raw)", "pork tenderloin", "Meat & Seafood", "fdp", ["Pork"]),
    (172850, "Ground Turkey 93/7 (raw)", "ground turkey", "Meat & Seafood", "fd", ["Poultry"]),
    (175167, "Atlantic Salmon Fillet (raw)", "atlantic salmon fillet", "Meat & Seafood", "fds", ["Seafood"]),
    (175175, "Canned Pink Salmon (drained)", "canned salmon", "Meat & Seafood", "fds", ["Seafood"]),
    (334194, "Canned Tuna in Water (drained)", "canned tuna in water", "Meat & Seafood", "fds", ["Seafood"]),
    (174191, "Cod Fillet (raw)", "cod fillet", "Meat & Seafood", "fds", ["Seafood"]),
    (175176, "Tilapia Fillet (raw)", "tilapia fillet", "Meat & Seafood", "fds", ["Seafood"]),
    (174210, "Shrimp (raw)", "raw shrimp", "Meat & Seafood", "fds", ["Seafood"]),
    (171964, "Haddock Fillet (raw)", "haddock fillet", "Meat & Seafood", "fds", ["Seafood"]),
    (171287, "Eggs, Whole (raw)", "eggs", "Dairy & Eggs", "gfd", []),
    (172183, "Egg Whites (raw)", "egg whites", "Dairy & Eggs", "gfd", []),
    (172184, "Egg Yolks (raw)", "egg yolks", "Dairy & Eggs", "gfd", []),
    (168277, "Bacon (unprepared)", "bacon", "Meat & Seafood", "fdp", ["Pork"]),
    # ---------------- Dairy & Eggs ----------------
    (171265, "Whole Milk", "whole milk", "Dairy & Eggs", "gf", ["Dairy"]),
    (171267, "2% Reduced-Fat Milk", "2% milk", "Dairy & Eggs", "gf", ["Dairy"]),
    (170872, "1% Low-Fat Milk", "1% milk", "Dairy & Eggs", "gf", ["Dairy"]),
    (171269, "Skim Milk", "skim milk", "Dairy & Eggs", "gf", ["Dairy"]),
    (330137, "Nonfat Greek Yogurt, Plain", "nonfat greek yogurt", "Dairy & Eggs", "gf", ["Dairy"]),
    (170903, "Low-Fat Greek Yogurt, Plain", "lowfat greek yogurt", "Dairy & Eggs", "gf", ["Dairy"]),
    (171284, "Whole Milk Yogurt, Plain", "plain whole milk yogurt", "Dairy & Eggs", "gf", ["Dairy"]),
    (328637, "Cheddar Cheese", "cheddar cheese", "Dairy & Eggs", "gf", ["Dairy"]),
    (170847, "Part-Skim Mozzarella Cheese", "mozzarella cheese", "Dairy & Eggs", "gf", ["Dairy"]),
    (172182, "Cottage Cheese, 2%", "cottage cheese 2%", "Dairy & Eggs", "gf", ["Dairy"]),
    (171247, "Parmesan Cheese, Grated", "grated parmesan cheese", "Dairy & Eggs", "gf", ["Dairy"]),
    (173410, "Salted Butter", "salted butter", "Dairy & Eggs", "gf", ["Dairy"]),
    (173418, "Cream Cheese", "cream cheese", "Dairy & Eggs", "gf", ["Dairy"]),
    (171255, "Half & Half", "half and half", "Dairy & Eggs", "gf", ["Dairy"]),
    (170859, "Heavy Whipping Cream", "heavy whipping cream", "Dairy & Eggs", "gf", ["Dairy"]),
    # ---------------- Bread & Grains ----------------
    (172688, "Whole-Wheat Bread", "whole wheat bread", "Bread & Grains", "g", ["Whole Grain"]),
    (174924, "White Bread", "white bread", "Bread & Grains", "g", []),
    (174899, "Plain Bagels", "plain bagels", "Bread & Grains", "g", []),
    (167535, "Flour Tortillas", "flour tortillas", "Bread & Grains", "g", []),
    (169704, "Brown Rice, Cooked", "brown rice", "Bread & Grains", "vf", ["Whole Grain"]),
    (168878, "White Rice, Cooked", "white rice", "Bread & Grains", "vf", []),
    (168917, "Quinoa, Cooked", "quinoa", "Bread & Grains", "vf", ["Whole Grain"]),
    (2346396, "Rolled Oats, Old-Fashioned (dry)", "old fashioned rolled oats", "Bread & Grains", "v", ["Whole Grain"]),
    (169737, "Pasta, Cooked", "pasta", "Bread & Grains", "v", []),
    (169736, "Pasta, Dry", "pasta", "Bread & Grains", "v", []),
    (169700, "Couscous, Cooked", "couscous", "Bread & Grains", "v", []),
    (172684, "Rye Bread", "rye bread", "Bread & Grains", "g", []),
    (175063, "English Muffins", "english muffins", "Bread & Grains", "g", []),
    (170285, "Pearl Barley, Cooked", "barley", "Bread & Grains", "v", ["Whole Grain"]),
    # ---------------- Pantry ----------------
    (173735, "Black Beans, Cooked", "black beans", "Pantry", "vf", ["Beans"]),
    (175194, "Kidney Beans, Cooked", "kidney beans", "Pantry", "vf", ["Beans"]),
    (173757, "Chickpeas, Cooked", "chickpeas", "Pantry", "vf", ["Beans"]),
    (172421, "Lentils, Cooked", "lentils", "Pantry", "vf", []),
    (324860, "Peanut Butter, Smooth", "peanut butter", "Pantry", "vfn", ["Nuts"]),
    (2262074, "Almond Butter, Creamy", "almond butter", "Pantry", "vfn", ["Nuts"]),
    (171413, "Olive Oil", "olive oil", "Pantry", "vf", []),
    (172336, "Canola Oil", "canola oil", "Pantry", "vf", []),
    (170054, "Tomato Sauce, Canned", "canned tomato sauce", "Pantry", "vf", []),
    (169640, "Honey", "honey", "Pantry", "f", []),
    (170567, "Almonds", "almonds", "Pantry", "vfn", ["Nuts"]),
    (170187, "Walnuts", "walnuts", "Pantry", "vfn", ["Nuts"]),
    (170162, "Cashews", "cashews", "Pantry", "vfn", ["Nuts"]),
    (170554, "Chia Seeds", "chia seeds", "Pantry", "vf", []),
    (170562, "Sunflower Seed Kernels", "sunflower seeds", "Pantry", "vf", []),
    (321358, "Hummus", "hummus", "Pantry", "vf", []),
    (172475, "Firm Tofu", "firm tofu", "Pantry", "vf", []),
    (174272, "Tempeh", "tempeh", "Pantry", "vf", []),
    (170148, "Hemp Seeds, Hulled", "hemp seeds", "Pantry", "vf", []),
    (169661, "Maple Syrup", "maple syrup", "Pantry", "vf", []),
    (171893, "Instant Coffee (dry)", "instant coffee", "Drinks", "vf", []),
    # ---------------- Frozen ----------------
    (170472, "Mixed Vegetables, Frozen (cooked)", "frozen mixed vegetables", "Frozen", "vf", []),
    (169968, "Broccoli, Frozen", "frozen broccoli", "Frozen", "vf", []),
    (173950, "Blueberries, Frozen (unsweetened)", "frozen blueberries", "Frozen", "vf", []),
    (168173, "Strawberries, Frozen (unsweetened)", "frozen strawberries", "Frozen", "vf", []),
    (170016, "Green Peas, Frozen", "frozen peas", "Frozen", "vf", []),
    (168398, "Corn, Frozen", "frozen corn", "Frozen", "vf", []),
    (169287, "Spinach, Frozen", "frozen spinach", "Frozen", "vf", []),
    (169962, "Green Beans, Frozen", "frozen green beans", "Frozen", "vf", []),
    # ---------------- Snacks ----------------
    (167542, "Granola Bars, Plain", "granola bars", "Snacks", "g", []),
    (169681, "Granola Bars, Peanut Butter", "peanut butter granola bars", "Snacks", "gn", ["Nuts"]),
    (172746, "Saltine Crackers", "saltine crackers", "Snacks", "g", []),
    (172749, "Whole-Wheat Crackers", "whole wheat crackers", "Snacks", "g", ["Whole Grain"]),
    (173141, "Microwave Popcorn, Butter Flavor", "microwave popcorn", "Snacks", "gf", []),
    (169677, "Potato Chips, Plain Salted", "potato chips", "Snacks", "gf", []),
    (170273, "Dark Chocolate, 70-85% Cacao", "dark chocolate 70%", "Snacks", "g", []),
    (167555, "Pretzels, Hard", "pretzels", "Snacks", "g", []),
    (170250, "Rice Cakes, Plain", "rice cakes", "Snacks", "vf", []),
    (167969, "Trail Mix with Chocolate Chips & Nuts", "trail mix", "Snacks", "gn", ["Nuts"]),
    # ---------------- Drinks ----------------
    (169098, "Orange Juice", "orange juice", "Drinks", "vf", []),
    (173933, "Apple Juice, Unsweetened", "apple juice", "Drinks", "vf", []),
    (172456, "Soy Milk", "soy milk", "Drinks", "vf", []),
    (174832, "Almond Milk, Unsweetened", "unsweetened almond milk", "Drinks", "vfn", ["Nuts"]),
    (2257046, "Oat Milk, Unsweetened", "unsweetened oat milk", "Drinks", "v", []),
    (168117, "Cranberry Juice, Unsweetened", "cranberry juice", "Drinks", "vf", []),
    (173042, "Grape Juice, Unsweetened", "grape juice", "Drinks", "vf", []),
    (167575, "Vanilla Ice Cream", "vanilla ice cream", "Frozen", "g", []),
]

# The list above is the source of truth; drop an accidental duplicate id if one slips in.
_seen_ids = set()
_deduped = []
for _entry in ITEMS:
    if _entry[0] in _seen_ids:
        continue
    _seen_ids.add(_entry[0])
    _deduped.append(_entry)
ITEMS = _deduped


def ensure_zips(zip_dir):
    os.makedirs(zip_dir, exist_ok=True)
    paths = []
    for name, url in FDC_URLS:
        path = os.path.join(zip_dir, name)
        if not os.path.exists(path) or os.path.getsize(path) < 100000:
            print(f"Downloading {url} ...")
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=180) as r, open(path, "wb") as out:
                out.write(r.read())
        paths.append(path)
    return paths


def open_member(zf, suffix):
    for n in zf.namelist():
        low = n.lower()
        if low.endswith("/" + suffix.lower()) or low == suffix.lower():
            return zf.open(n)
    return None


def load_nutrients(zip_paths):
    """fdc_id -> {nutrient_id: amount} for every Foundation / SR Legacy food."""
    want_ids = {str(e[0]) for e in ITEMS}
    data = {}
    for zp in zip_paths:
        with zipfile.ZipFile(zp) as zf:
            foods = {}
            fh = open_member(zf, "food.csv")
            for row in csv.DictReader(io.TextIOWrapper(fh, encoding="utf-8-sig")):
                if row.get("data_type", "") in ("foundation_food", "sr_legacy_food") and row["fdc_id"] in want_ids:
                    foods[row["fdc_id"]] = row.get("description", "")
            fh = open_member(zf, "food_nutrient.csv")
            for row in csv.DictReader(io.TextIOWrapper(fh, encoding="utf-8-sig")):
                fid = row["fdc_id"]
                if fid not in foods or row["nutrient_id"] not in WANT:
                    continue
                try:
                    amt = float(row["amount"])
                except (TypeError, ValueError):
                    continue
                rec = data.setdefault(fid, {"_desc": foods[fid]})
                # Keep the first value seen (Foundation file is read first; SR Legacy fills gaps).
                rec.setdefault(row["nutrient_id"], amt)
                rec["_desc"] = foods[fid]
    return data


def round1(v):
    return round(float(v) + 1e-9, 1)


DIET_LABEL = {"v": ("Vegan", "Vegetarian"), "g": ("Vegetarian",), "f": ("Gluten-Free",), "d": ("Dairy-Free",)}


def build_item(entry, rec):
    fdc_id, name, search, category, flags, extras = entry
    kcal = rec.get("1008")
    if kcal is None:
        kcal = rec.get("2048") if rec.get("2048") is not None else rec.get("2047")
    if kcal is None and rec.get("1062") is not None:
        kcal = rec["1062"] / 4.184
    if kcal is None or kcal < 0:
        return None, f"no energy value in USDA data for {fdc_id} {name}"
    protein = float(rec.get("1003") or 0)
    carbs = float(rec.get("1005") or 0)
    fat = float(rec.get("1004") or 0)
    fiber = rec.get("1079")
    # Total sugars (g per 100 g): "Sugars, total including NLEA" (2000) first, else "Sugars, Total" (1063).
    # Missing in USDA → the item simply has no sugar value; it is never treated as 0.
    sugar = rec.get("2000")
    if sugar is None:
        sugar = rec.get("1063")
    if sugar is not None and not (0 <= float(sugar) <= 100):
        sugar = None

    kcal_r = round1(kcal)
    protein_r, carbs_r, fat_r = round1(protein), round1(carbs), round1(fat)

    tags = []
    for ch in flags:
        for label in DIET_LABEL.get(ch, ()):
            if label not in tags:
                tags.append(label)
    # Derived from the per-100 g numbers (same thresholds as the rest of NutriQuest, scaled to 100 g).
    if protein_r >= 10:
        tags.append("High Protein")
    if carbs_r <= 5 and category != "Drinks":
        tags.append("Low Carb")
    if carbs_r <= 5 and fat_r >= 8 and category != "Drinks":
        tags.append("Keto")
    if 0 < kcal_r <= 100:
        tags.append("Low Calorie")
    if sugar is not None and round1(sugar) <= LOW_SUGAR_MAX:
        tags.append("Low Sugar")
    if "s" in flags:
        tags.append("Seafood")
    if "p" in flags and "Pork" not in extras:
        tags.append("Pork")
    if "n" in flags:
        tags.append("Nuts")
    for t in extras:
        if t not in tags:
            tags.append(t)
    if category in ("Produce", "Frozen"):
        tags.append("Fruit" if category == "Produce" and _is_fruit(name) else ("Vegetable" if category == "Produce" else "Frozen"))

    serving = "Per 100 g (USDA standard)"
    item = {
        "id": f"grocery-{fdc_id}",
        "fdcId": fdc_id,
        "chain": "Grocery",
        "name": name,
        "searchTerm": search,
        "cuisine": category,
        "category": category,
        "storeType": "grocery",
        "serving": serving,
        "image": None,
        "ingredients": [{"name": name, "measure": serving}],
        "kcal": int(round(kcal_r)),
        "protein": protein_r,
        "carbs": carbs_r,
        "fat": fat_r,
        "tags": tags,
        "source": "USDA FoodData Central",
        "usdaDescription": rec.get("_desc", ""),
    }
    if fiber is not None:
        item["fiber"] = round1(fiber)
    if sugar is not None:
        item["sugar"] = round1(sugar)
    return item, None


FRUITS = {
    "Bananas", "Apples", "Oranges", "Strawberries", "Blueberries", "Grapes", "Avocado", "Watermelon",
    "Pineapple", "Mango", "Peaches", "Pears", "Lemons", "Raspberries", "Cherries", "Kiwi",
}


def _is_fruit(name):
    return name in FRUITS


def main():
    args = sys.argv[1:]
    zip_dir = os.path.join(HERE, "_fdc_cache")
    out_path = os.path.join(ROOT, "grocery-data.js")
    i = 0
    while i < len(args):
        if args[i] == "--zips" and i + 1 < len(args):
            zip_dir = args[i + 1]
            i += 2
        elif args[i] == "--out" and i + 1 < len(args):
            out_path = args[i + 1]
            i += 2
        else:
            i += 1

    zip_paths = ensure_zips(zip_dir)
    data = load_nutrients(zip_paths)

    items, problems = [], []
    for entry in ITEMS:
        fid = str(entry[0])
        rec = data.get(fid)
        if not rec:
            problems.append(f"fdc_id {fid} ({entry[1]}) not found in USDA CSV files")
            continue
        item, problem = build_item(entry, rec)
        if problem:
            problems.append(problem)
        else:
            items.append(item)

    order = ["Produce", "Meat & Seafood", "Dairy & Eggs", "Bread & Grains", "Pantry", "Frozen", "Snacks", "Drinks"]
    items.sort(key=lambda it: (order.index(it["category"]) if it["category"] in order else 99, it["name"].lower()))

    header = (
        "// Grocery items — generated by tools/build_grocery.py from USDA FoodData Central\n"
        "// (Foundation Foods 2026-10-29 + SR Legacy 2018-04). Every nutrition value is per 100 g as\n"
        "// published by USDA; display names and hand-off search terms are curated in that script.\n"
        "// Do not edit by hand — change tools/build_grocery.py and re-run it.\n"
    )
    body = "window.GROCERY_ITEMS = " + _js_json(items) + ";\n"
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(header + body)

    cats = {}
    for it in items:
        cats[it["category"]] = cats.get(it["category"], 0) + 1
    print(f"Wrote {len(items)} grocery items -> {out_path}")
    print("By category:", ", ".join(f"{k} {v}" for k, v in cats.items()))
    if problems:
        print("PROBLEMS:")
        for p in problems:
            print("  -", p)
        sys.exit(1)


def _js_json(obj):
    """Compact, readable JSON (one item per line)."""
    import json

    lines = ["["]
    for idx, it in enumerate(obj):
        lines.append("  " + json.dumps(it, ensure_ascii=False) + ("," if idx < len(obj) - 1 else ""))
    lines.append("]")
    return "\n".join(lines)


if __name__ == "__main__":
    main()
