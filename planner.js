// NutriQuest Pro — meal planner logic (pure functions, no DOM). Loaded on plan.html.
//
// Builds multi-day plans ONLY from real items already in the verified menu data: every meal in a
// plan is an actual item with its published kcal/protein/carbs/fat. No estimates, no invented foods.

(function () {
  const EXCLUDED_CATEGORIES = new Set(["sauces & dips", "drinks", "sauce", "dip", "condiments"]);
  const LIGHT_CATEGORIES = new Set(["sides", "desserts"]);
  const MAX_SAVED_PLANS = 5;

  function slotNames(mealsPerDay) {
    switch (Number(mealsPerDay)) {
      case 2:
        return ["Lunch", "Dinner"];
      case 4:
        return ["Breakfast", "Lunch", "Dinner", "Snack"];
      case 5:
        return ["Breakfast", "Morning snack", "Lunch", "Afternoon snack", "Dinner"];
      default:
        return ["Breakfast", "Lunch", "Dinner"];
    }
  }

  function normalizeList(values) {
    return (values || []).map((v) => String(v || "").trim().toLowerCase()).filter(Boolean);
  }

  function searchableText(item) {
    return [item.name, item.chain, item.cuisine, item.category, ...(item.tags || []), ...(item.ingredients || []).map((i) => i && i.name)]
      .join(" ")
      .toLowerCase();
  }

  // The same rules the matcher uses: dislikes are matched as text, diets as tags.
  function itemDislikes(item, dislikes) {
    const text = searchableText(item);
    return dislikes.filter((d) => text.includes(d));
  }

  function itemMatchesDiets(item, diets) {
    const tags = (item.tags || []).map((t) => String(t).toLowerCase());
    return diets.every((d) => tags.includes(d));
  }

  function itemLikes(item, likes) {
    const text = searchableText(item);
    return likes.filter((l) => text.includes(l)).length;
  }

  // Real items that are allowed in a plan for these preferences:
  //   - must have usable nutrition
  //   - must NOT contain any disliked ingredient (hard filter, unlike the browse list which only flags)
  //   - must carry every selected diet tag
  //   - not a sauce/dip/drink
  function candidatePool(items, preferences) {
    const prefs = preferences || {};
    const dislikes = normalizeList(prefs.dislikes);
    const diets = normalizeList((prefs.diets || []).filter((d) => d && d !== "Anything"));
    const out = [];
    for (const item of items || []) {
      if (!item || !item.name) continue;
      const kcal = Number(item.kcal);
      const protein = Number(item.protein);
      const carbs = Number(item.carbs);
      const fat = Number(item.fat);
      if (!(kcal > 0) || kcal > 2000) continue;
      if (![protein, carbs, fat].every((v) => Number.isFinite(v) && v >= 0)) continue;
      const cat = String(item.category || "").toLowerCase();
      if (EXCLUDED_CATEGORIES.has(cat)) continue;
      if (dislikes.length && itemDislikes(item, dislikes).length) continue;
      if (diets.length && !itemMatchesDiets(item, diets)) continue;
      out.push(item);
    }
    return out;
  }

  // Small deterministic PRNG so the same seed + inputs give the same plan (and "Regenerate"
  // just uses a new seed).
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function mealFromItem(item) {
    return {
      mealId: item.id,
      name: item.name,
      chain: item.chain || "",
      category: item.category || "",
      serving: item.serving || "",
      kcal: Number(item.kcal) || 0,
      protein: Number(item.protein) || 0,
      carbs: Number(item.carbs) || 0,
      fat: Number(item.fat) || 0,
      source: item.source || ""
    };
  }

  function dayTotals(day) {
    const t = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
    for (const meal of day || []) {
      if (!meal) continue;
      t.kcal += Number(meal.kcal) || 0;
      t.protein += Number(meal.protein) || 0;
      t.carbs += Number(meal.carbs) || 0;
      t.fat += Number(meal.fat) || 0;
    }
    return t;
  }

  // How much a candidate suits one slot, given what the slot should hit and what's already used.
  // Lower is better.
  function slotCost(item, ctx) {
    const slot = ctx.slot.toLowerCase();
    const isSnack = slot.includes("snack");
    const isBreakfast = slot === "breakfast";
    const cat = String(item.category || "").toLowerCase();
    const kcal = Math.max(1, Number(item.kcal) || 0);
    const protein = Number(item.protein) || 0;
    const targetKcal = Math.max(120, ctx.targetKcal);
    const targetProtein = Math.max(5, ctx.targetProtein);

    // 1) Energy: how far from this slot's share of what's left in the day.
    let cost = Math.abs(kcal - targetKcal) / targetKcal;
    // 2) Protein: a shortfall hurts more than an overshoot (overshoot is capped and mild).
    if (protein < targetProtein) cost += ((targetProtein - protein) / targetProtein) * 1.5;
    else cost += Math.min(0.25, (protein - targetProtein) / targetProtein) * 0.3;

    // 3) Slot character.
    if (isSnack) {
      if (kcal > 350) cost += 0.7;
      if (!LIGHT_CATEGORIES.has(cat) && kcal > 450) cost += 0.4;
    } else {
      if (LIGHT_CATEGORIES.has(cat)) cost += 0.8;
      if (isBreakfast && cat === "breakfast") cost -= 0.12;
      if (!isBreakfast && cat === "breakfast") cost += 0.1;
    }

    // 4) Variety: avoid repeating an item (more so within a day), spread across chains.
    const inDay = ctx.dayItems.some((m) => m.mealId === item.id);
    if (inDay) cost += 2.5; // only when nothing else fits should a day repeat an item
    const usedBefore = ctx.usedIds.get(item.id) || 0;
    if (usedBefore > 0) cost += 0.5 + 0.35 * Math.min(usedBefore, 4);
    const chain = String(item.chain || "").toLowerCase();
    if (chain) {
      if (ctx.dayChains.has(chain)) cost += 0.3;
      const chainUses = ctx.chainUses.get(chain) || 0;
      cost += Math.min(0.6, chainUses * 0.06);
    }

    // 5) Likes: a small nudge, never enough to override nutrition fit or dislikes.
    if (ctx.likes.length) cost -= Math.min(0.2, itemLikes(item, ctx.likes) * 0.05);

    // 6) Tiny seeded jitter so "Regenerate" produces different (but sensible) picks.
    cost += ctx.rng() * 0.1;
    return cost;
  }

  function buildContext(plan, pool, seed) {
    const usedIds = new Map();
    const chainUses = new Map();
    for (const day of plan.slots) {
      for (const meal of day) {
        if (!meal) continue;
        usedIds.set(meal.mealId, (usedIds.get(meal.mealId) || 0) + 1);
        const ch = String(meal.chain || "").toLowerCase();
        if (ch) chainUses.set(ch, (chainUses.get(ch) || 0) + 1);
      }
    }
    return { usedIds, chainUses, pool, likes: normalizeList(plan.prefs.likes), rng: mulberry32(seed || 1) };
  }

  // Picks the best item for slot index `slotIdx` of `dayIdx`, assuming every other slot of that
  // day stays as it is. `excludeIds` = ids already placed in this day's other slots.
  function pickForSlot(plan, dayIdx, slotIdx, shared) {
    const names = slotNames(plan.mealsPerDay);
    const day = plan.slots[dayIdx] || [];
    const others = day.filter((_, i) => i !== slotIdx && day[i]);
    const otherTotals = dayTotals(others);
    const slotsLeft = Math.max(1, names.length - (day.filter(Boolean).length - (day[slotIdx] ? 1 : 0)));
    const remKcal = plan.dailyKcal - otherTotals.kcal;
    const remProtein = plan.dailyProtein - otherTotals.protein;
    const ctx = {
      slot: names[slotIdx] || "Meal",
      targetKcal: Math.max(150, remKcal / slotsLeft),
      targetProtein: Math.max(8, remProtein / slotsLeft),
      dayItems: others,
      dayChains: new Set(others.map((m) => String(m.chain || "").toLowerCase()).filter(Boolean)),
      usedIds: shared.usedIds,
      chainUses: shared.chainUses,
      likes: shared.likes,
      rng: shared.rng
    };
    // If the current item in this slot is still in the day, don't count it as used elsewhere.
    const current = day[slotIdx];
    if (current) {
      const n = (ctx.usedIds.get(current.mealId) || 1) - 1;
      if (n <= 0) ctx.usedIds.delete(current.mealId);
      else ctx.usedIds.set(current.mealId, n);
      const ch = String(current.chain || "").toLowerCase();
      if (ch) {
        const c = (ctx.chainUses.get(ch) || 1) - 1;
        if (c <= 0) ctx.chainUses.delete(ch);
        else ctx.chainUses.set(ch, c);
      }
    }
    let best = null;
    let bestCost = Infinity;
    const excludeIds = new Set(others.map((m) => m.mealId));
    for (const item of shared.pool) {
      if (excludeIds.has(item.id)) continue;
      const cost = slotCost(item, ctx);
      if (cost < bestCost) {
        bestCost = cost;
        best = item;
      }
    }
    return best;
  }

  function recount(plan) {
    const usedIds = new Map();
    const chainUses = new Map();
    for (const day of plan.slots) {
      for (const meal of day) {
        if (!meal) continue;
        usedIds.set(meal.mealId, (usedIds.get(meal.mealId) || 0) + 1);
        const ch = String(meal.chain || "").toLowerCase();
        if (ch) chainUses.set(ch, (chainUses.get(ch) || 0) + 1);
      }
    }
    return { usedIds, chainUses };
  }

  // opts: { items, preferences, days, mealsPerDay, dailyKcal, dailyProtein, seed }
  // -> { ok: true, plan } | { ok: false, error }
  function generatePlan(opts) {
    const prefs = opts.preferences || {};
    const days = Math.max(1, Math.min(14, Math.round(Number(opts.days) || 7)));
    const mealsPerDay = [2, 3, 4, 5].includes(Number(opts.mealsPerDay)) ? Number(opts.mealsPerDay) : 3;
    const dailyKcal = Math.max(800, Math.min(6000, Math.round(Number(opts.dailyKcal) || 2000)));
    const dailyProtein = Math.max(30, Math.min(400, Math.round(Number(opts.dailyProtein) || 150)));
    const pool = candidatePool(opts.items, prefs);
    const needed = days * mealsPerDay;
    if (pool.length < Math.max(12, mealsPerDay * 3)) {
      const dislikes = (prefs.dislikes || []).join(", ");
      const diets = (prefs.diets || []).filter((d) => d && d !== "Anything").join(", ");
      return {
        ok: false,
        error:
          "Not enough real menu items match all your rules to build a plan (" +
          pool.length +
          " suitable item" + (pool.length === 1 ? "" : "s") + "). " +
          (diets ? "Try fewer diet tags (" + diets + ") or " : "Try ") +
          (dislikes ? "fewer dislikes (" + dislikes + ")" : "fewer dislikes") +
          " in Preferences."
      };
    }

    const plan = {
      id: "plan-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36),
      name: "",
      createdAt: new Date().toISOString(),
      seed: Number(opts.seed) || Math.floor(Math.random() * 2 ** 31),
      days,
      mealsPerDay,
      dailyKcal,
      dailyProtein,
      prefs: {
        likes: normalizeList(prefs.likes),
        dislikes: normalizeList(prefs.dislikes),
        diets: normalizeList((prefs.diets || []).filter((d) => d && d !== "Anything"))
      },
      slots: Array.from({ length: days }, () => Array(mealsPerDay).fill(null))
    };

    const shared = { pool, likes: plan.prefs.likes, usedIds: new Map(), chainUses: new Map(), rng: mulberry32(plan.seed) };
    for (let d = 0; d < days; d++) {
      for (let s = 0; s < mealsPerDay; s++) {
        const item = pickForSlot(plan, d, s, shared);
        if (!item) {
          return { ok: false, error: "Couldn't find enough suitable items to fill day " + (d + 1) + ". Try fewer rules in Preferences." };
        }
        plan.slots[d][s] = mealFromItem(item);
        shared.usedIds.set(item.id, (shared.usedIds.get(item.id) || 0) + 1);
        const ch = String(item.chain || "").toLowerCase();
        if (ch) shared.chainUses.set(ch, (shared.chainUses.get(ch) || 0) + 1);
      }
    }
    return { ok: true, plan, poolSize: pool.length, needed };
  }

  // Replaces one slot with the next-best real item for the same rules and day budget.
  // opts: { items, preferences, seed } -> { ok: true, plan } | { ok: false, error }
  function swapSlot(plan, dayIdx, slotIdx, opts) {
    if (!plan || !plan.slots || !plan.slots[dayIdx] || slotIdx < 0 || slotIdx >= plan.slots[dayIdx].length) {
      return { ok: false, error: "That meal isn't part of the plan." };
    }
    const pool = candidatePool(opts.items, opts.preferences || plan.prefs || {});
    const next = JSON.parse(JSON.stringify(plan));
    const seed = (Number(opts.seed) || Date.now()) >>> 0;
    const shared = { pool, likes: normalizeList(next.prefs.likes), ...recount(next), rng: mulberry32(seed) };
    const item = pickForSlot(next, dayIdx, slotIdx, shared);
    if (!item) return { ok: false, error: "No other suitable item was found for that slot." };
    const old = next.slots[dayIdx][slotIdx];
    next.slots[dayIdx][slotIdx] = mealFromItem(item);
    return { ok: true, plan: next, replaced: old ? old.name : "" };
  }

  // Removes (nulls) a slot — the UI shows "empty" and offers Swap/Add to fill it again.
  function clearSlot(plan, dayIdx, slotIdx) {
    const next = JSON.parse(JSON.stringify(plan));
    if (next.slots[dayIdx]) next.slots[dayIdx][slotIdx] = null;
    return next;
  }

  // Plain-text version of the plan for pasting into notes / messages.
  function planSummaryText(plan, fmtDate) {
    const names = slotNames(plan.mealsPerDay);
    const lines = [];
    lines.push("NutriQuest Pro meal plan" + (plan.name ? " — " + plan.name : ""));
    lines.push(
      plan.days + " days · " + plan.mealsPerDay + " meals a day · target " + plan.dailyKcal + " kcal and " + plan.dailyProtein + "g+ protein per day"
    );
    lines.push("");
    for (let d = 0; d < plan.slots.length; d++) {
      const t = dayTotals(plan.slots[d]);
      lines.push("Day " + (d + 1) + " — " + Math.round(t.kcal) + " kcal · " + round1(t.protein) + "g protein");
      plan.slots[d].forEach((meal, s) => {
        if (!meal) lines.push("  " + (names[s] || "Meal") + ": (empty)");
        else
          lines.push(
            "  " + (names[s] || "Meal") + ": " + meal.chain + " " + meal.name + " — " + meal.kcal + " kcal · " + round1(meal.protein) + "g protein"
          );
      });
      lines.push("");
    }
    lines.push("Nutrition comes from each item's published data (menus-data.js / curated menus).");
    return lines.join("\n");
  }

  function round1(n) {
    return Math.round((Number(n) || 0) * 10) / 10;
  }

  window.MealPlanner = {
    MAX_SAVED_PLANS,
    DEFAULT_SETTINGS: { days: 7, mealsPerDay: 3, dailyKcal: 2000, dailyProtein: 150 },
    slotNames,
    candidatePool,
    generatePlan,
    swapSlot,
    clearSlot,
    dayTotals,
    planSummaryText,
    mulberry32
  };
})();
