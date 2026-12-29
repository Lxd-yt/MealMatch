// NutriQuest Pro — side-by-side meal comparison helpers (no DOM).
//
// The chosen meal ids live in this browser only (localStorage key below), so they don't
// touch the account profile. compare.html resolves those ids against the real menu data.

(function () {
  const KEY = "nutriquest_compare_v1";
  const LEGACY_KEY = "mealmatch_compare_v1"; // pre-rename key, read so old picks carry over
  const MAX = 3;

  function read() {
    try {
      const raw = localStorage.getItem(KEY) || localStorage.getItem(LEGACY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      // Same rules as write(): strings only, no duplicates, at most MAX entries.
      const out = [];
      for (const x of parsed) {
        if (typeof x === "string" && !out.includes(x)) out.push(x);
        if (out.length >= MAX) break;
      }
      return out;
    } catch {
      return [];
    }
  }

  function write(ids) {
    const clean = Array.from(new Set(ids.filter((x) => typeof x === "string"))).slice(0, MAX);
    try {
      localStorage.setItem(KEY, JSON.stringify(clean));
    } catch {}
    return clean;
  }

  // Grams of protein per 100 kcal — higher means more protein for the calories.
  function proteinPer100Kcal(meal) {
    const kcal = Number(meal && meal.kcal);
    const protein = Number(meal && meal.protein);
    if (!(kcal > 0) || !Number.isFinite(protein)) return 0;
    return Math.round((protein / kcal) * 1000) / 10;
  }

  // Table rows for the comparison. `best` is "high", "low" or null.
  function rows(meals) {
    const list = (meals || []).filter(Boolean);
    const base = [
      { key: "kcal", label: "Calories", unit: "kcal", best: "low", value: (m) => Number(m.kcal) || 0 },
      { key: "protein", label: "Protein", unit: "g", best: "high", value: (m) => Number(m.protein) || 0 },
      { key: "density", label: "Protein per 100 kcal", unit: "g", best: "high", value: (m) => proteinPer100Kcal(m) },
      { key: "carbs", label: "Carbs", unit: "g", best: "low", value: (m) => Number(m.carbs) || 0 },
      { key: "fat", label: "Fat", unit: "g", best: "low", value: (m) => Number(m.fat) || 0 }
    ].map((row) => {
      const values = list.map((m) => row.value(m));
      let bestIndex = -1;
      if (list.length >= 2 && values.some((v) => v > 0)) {
        let bestVal = row.best === "high" ? -Infinity : Infinity;
        values.forEach((v, i) => {
          if (v <= 0) return;
          if (row.best === "high" ? v > bestVal : v < bestVal) {
            bestVal = v;
            bestIndex = i;
          }
        });
        // Only mark a winner when it's strictly better than every other meal.
        const tied = values.filter((v) => v === bestVal).length > 1;
        if (tied) bestIndex = -1;
      }
      return { key: row.key, label: row.label, unit: row.unit, best: row.best, values, bestIndex };
    });

    // Sugar (grams per serving) is only shown for meals whose source publishes a value; a
    // missing value is null (displayed as "Not published") and never counted as 0. A "lowest"
    // winner is only marked when every compared meal has a published value.
    const sugarValues = list.map((m) =>
      typeof m.sugar === "number" && Number.isFinite(m.sugar) && m.sugar >= 0 ? m.sugar : null
    );
    let sugarBest = -1;
    if (list.length >= 2 && sugarValues.every((v) => v != null)) {
      const min = Math.min(...sugarValues);
      if (sugarValues.filter((v) => v === min).length === 1) sugarBest = sugarValues.indexOf(min);
    }
    base.push({ key: "sugar", label: "Sugar", unit: "g", best: "low", values: sugarValues, bestIndex: sugarBest });
    return base;
  }

  // Short "why this one wins" lines for the summary strip.
  function highlights(meals) {
    const list = (meals || []).filter(Boolean);
    if (list.length < 2) return [];
    const out = [];
    const lines = rows(list);
    for (const row of lines) {
      if (row.bestIndex < 0) continue;
      const m = list[row.bestIndex];
      const v = row.values[row.bestIndex];
      out.push({ meal: m.name, chain: m.chain || m.source || "", label: row.label, value: v, unit: row.unit, best: row.best });
    }
    return out;
  }

  window.MealCompare = {
    KEY,
    MAX,
    list: read,
    has(id) {
      return read().includes(id);
    },
    toggle(id) {
      const cur = read();
      if (cur.includes(id)) return { ok: true, ids: write(cur.filter((x) => x !== id)), added: false };
      if (cur.length >= MAX) return { ok: false, full: true, ids: cur, added: false };
      return { ok: true, ids: write([...cur, id]), added: true };
    },
    remove(id) {
      return write(read().filter((x) => x !== id));
    },
    clear() {
      return write([]);
    },
    proteinPer100Kcal,
    rows,
    highlights
  };
  // Also reachable under the NutriQuest namespace (meals.html reads NutriQuest.compare).
  if (window.NutriQuest) window.NutriQuest.compare = window.MealCompare;
})();
