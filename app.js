// Shared state, account sync (Supabase), header renderer, and UI helpers for NutriQuest

const STORAGE_KEY = "nutriquest_state_v1";
// The app was called MealMatch before; read the old key once so local preferences carry over.
const LEGACY_STORAGE_KEY = "mealmatch_state_v1";

const DEFAULT_STATE = {
  user: null, // { id, email, name, mode: "supabase" | "demo" }
  connections: {
    // Restaurant delivery apps
    doordash: false,
    ubereats: false,
    grubhub: false,
    // Grocery apps (used for the grocery ordering hand-off)
    instacart: false,
    kroger: false,
    walmart: false,
    target: false,
    amazon: false
  },
  deliveryAddress: {
    line1: "",
    line2: "",
    city: "",
    state: "",
    zip: "",
    notes: ""
  },
  pendingOrder: null, // meal the user pressed "Order This Meal" on, waiting for confirmation on order.html
  lastOrder: null, // last confirmed hand-off { mealId, name, chain, provider, providerName, address, handoffUrl, confirmedAt }
  preferences: {
    likes: ["Chicken", "Avocado", "Bowls"],
    dislikes: ["Mushrooms"],
    calories: 600,
    protein: 40,
    diets: ["High Protein"]
  },
  location: {
    zip: "",
    city: "",
    state: "",
    lat: null,
    lon: null,
    selectedRestaurant: null // { id, name, cuisine, distance, rating, eta, doordash, ubereats, source }
  },
  favorites: [],
  uploadedImages: {}, // { [mealId]: { dataUrl, label, confidence, approvedAt } }
  localMenus: {}, // { [restaurantKey]: { name, items, sourceLabel, found, checkedAt } } — only successful lookups are cached
  // Pro plan — read-only for the browser: it comes from the `subscriptions` table, which only
  // the Stripe webhook (service role) can write. Never synced from the editable profile below.
  subscription: { plan: "free", status: "inactive", interval: null, renewsAt: null, cancelAtPeriodEnd: false },
  // Pro meal planner settings + saved plans (synced with the account profile).
  planner: { days: 7, mealsPerDay: 3, dailyKcal: 2000, dailyProtein: 150 },
  mealPlans: [] // [{ id, name, createdAt, days, mealsPerDay, dailyKcal, dailyProtein, targets, slots: [[{ mealId, name, chain, kcal, protein, carbs, fat, serving, source, category }]] }]
};

function getSupabaseConfig() {
  const cfg = window.NUTRIQUEST_SUPABASE;
  return cfg && cfg.url && cfg.publishableKey ? cfg : null;
}

function friendlyAuthError(error) {
  const code = String((error && (error.code || error.error_code)) || "");
  const msg = String((error && error.message) || "").toLowerCase();
  if (code === "invalid_credentials" || msg.includes("invalid login credentials")) {
    return "Email or password is incorrect. If you just signed up, confirm your email first — check your inbox, or use \"Resend confirmation email\" below.";
  }
  if (code === "email_not_confirmed" || msg.includes("email not confirmed")) {
    return "Please confirm your email first — check your inbox and spam folder for the link. Still nothing? Use \"Resend confirmation email\" below, or ask the app owner to confirm your account.";
  }
  if (code === "user_already_exists" || code === "email_exists" || msg.includes("already registered")) {
    return "That email already has an account. Try signing in instead.";
  }
  if (code === "over_email_send_rate_limit" || msg.includes("email rate limit")) {
    // Supabase's built-in sender: 2 emails an hour for the whole project, until a custom SMTP is connected.
    return "Supabase can't send the confirmation email right now: its built-in sender allows only 2 emails an hour for the whole project. Wait up to an hour before trying again, or ask the app owner to confirm your account in the Supabase dashboard (Authentication → Users).";
  }
  if (code === "email_address_not_authorized" || msg.includes("email address not authorized")) {
    // Built-in sender only delivers to the project owner's team members.
    return "Confirmation emails can't reach this address yet: Supabase's built-in sender only delivers to the project owner's team. Ask the app owner to confirm your account in the Supabase dashboard (Authentication → Users), or to connect a custom email sender.";
  }
  if (code === "over_request_rate_limit" || msg.includes("request rate limit") || msg.includes("too many")) {
    return "Too many attempts in a short time — wait a few minutes and try again.";
  }
  if (code === "weak_password" || msg.includes("password should be")) {
    return "That password is too weak — use at least 6 characters.";
  }
  if (code === "email_address_invalid" || code === "validation_failed" || msg.includes("invalid email") || msg.includes("unable to validate email")) {
    return "That email address doesn't look valid — check it and try again.";
  }
  if (msg.includes("failed to fetch") || msg.includes("networkerror") || msg.includes("load failed")) {
    return "Couldn't reach the account service. Check your connection and try again.";
  }
  return msg ? `Couldn't complete that: ${error.message || msg}` : "Something went wrong. Please try again.";
}

window.NutriQuest = {
  // ------------------------------------------------------------------ accounts
  auth: {
    client: null,
    _ready: null,
    _activeStep: null,
    _lastSynced: null,
    _syncTimer: null,
    _profileLoaded: false, // only push changes after the account's saved profile loaded OK

    // "demo"        — no Supabase settings on the page: local-only sign-in, nothing leaves the browser.
    // "ready"       — Supabase settings present and the supabase-js library loaded.
    // "unavailable" — settings present but the library didn't load (offline / CDN blocked).
    mode() {
      if (!getSupabaseConfig()) return "demo";
      return window.supabase && typeof window.supabase.createClient === "function" ? "ready" : "unavailable";
    },

    unavailableMessage() {
      return "Accounts are unavailable right now — check your connection and reload the page.";
    },

    ensureClient() {
      if (this.client) return this.client;
      if (this.mode() !== "ready") return null;
      const cfg = getSupabaseConfig();
      this.client = window.supabase.createClient(cfg.url, cfg.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      return this.client;
    },

    // Checks for an existing Supabase session (and picks up the tokens in the URL
    // right after the user clicks the "confirm your email" link). Safe to call
    // from several places: it only does the work once per page.
    init() {
      if (!this._ready) this._ready = this._boot();
      return this._ready;
    },

    async _boot() {
      const client = this.ensureClient();
      if (!client) {
        return {
          ok: false,
          signedIn: false,
          reason: this.mode() === "unavailable" ? this.unavailableMessage() : ""
        };
      }
      client.auth.onAuthStateChange((event) => {
        // Runs inside the Supabase client's lock — keep it synchronous and light.
        if (event === "SIGNED_OUT") this._forgetLocalUser();
      });
      try {
        const { data, error } = await client.auth.getSession();
        if (error) throw error;
        const session = data && data.session;
        if (session && session.user) {
          await this.adoptSession(session);
          return { ok: true, signedIn: true };
        }
        this._forgetLocalUser();
        return { ok: true, signedIn: false };
      } catch (err) {
        return {
          ok: false,
          signedIn: false,
          reason: "Couldn't reach the account service. Check your connection and try again."
        };
      }
    },

    // Make the signed-in session the active NutriQuest user and load their profile.
    async adoptSession(session) {
      const user = session.user;
      const state = NutriQuest.loadState();
      state.user = {
        id: user.id,
        email: user.email,
        name: (user.user_metadata && user.user_metadata.name) || String(user.email || "").split("@")[0],
        mode: "supabase"
      };
      this._lastSynced = null;
      this._profileLoaded = false;
      // Never carry a previous account's Pro status over to the next sign-in.
      state.subscription = { ...DEFAULT_STATE.subscription };
      NutriQuest.saveState(state, { skipSync: true });
      await this.pullProfile(user);
      await this.pullSubscription(state.user);
      NutriQuest.renderHeader(this._activeStep);
    },

    // What gets stored in the profiles row. localMenus and uploaded images stay
    // on this device (cache / photos are too big for a profile row).
    profileFromState(state) {
      return {
        prefs: {
          v: 1,
          preferences: state.preferences,
          connections: state.connections,
          deliveryAddress: state.deliveryAddress,
          location: state.location,
          planner: state.planner,
          mealPlans: state.mealPlans
        },
        favorites: state.favorites
      };
    },

    // Reads this account's Pro row. Row level security only lets a signed-in user read their
    // own row; nobody can write it from the browser. Missing table / offline -> stays "free".
    async pullSubscription(user) {
      const client = this.client;
      if (!client || !user || user.mode !== "supabase" || !user.id) return null;
      const state = NutriQuest.loadState();
      let sub = { ...DEFAULT_STATE.subscription };
      try {
        const res = await client
          .from("subscriptions")
          .select("plan, status, billing_interval, renews_at, cancel_at_period_end")
          .eq("id", user.id)
          .maybeSingle();
        if (res.error) throw res.error;
        if (res.data) {
          sub = {
            plan: res.data.plan === "pro" ? "pro" : "free",
            status: res.data.status || "inactive",
            interval: res.data.billing_interval || null,
            renewsAt: res.data.renews_at || null,
            cancelAtPeriodEnd: Boolean(res.data.cancel_at_period_end)
          };
        }
      } catch (err) {
        // Billing table not created yet (owner hasn't run the billing SQL) or offline.
        console.warn("NutriQuest: couldn't load the Pro plan", err);
      }
      const latest = NutriQuest.loadState();
      latest.subscription = sub;
      NutriQuest.saveState(latest, { skipSync: true });
      NutriQuest.renderHeader(this._activeStep);
      // Let the open page redraw Pro-only UI as soon as the plan is known or changes.
      try {
        if (typeof CustomEvent === "function" && typeof document.dispatchEvent === "function") {
          document.dispatchEvent(new CustomEvent("nutriquest:plan", { detail: sub }));
        }
      } catch (_) {}
      return sub;
    },

    async pullProfile(user) {
      const client = this.client;
      if (!client) return;
      let row = null;
      try {
        const res = await client.from("profiles").select("prefs, favorites").eq("id", user.id).maybeSingle();
        if (res.error) throw res.error;
        row = res.data;
      } catch (err) {
        // Leave sync off until a later page load manages to read the profile, so this
        // device's copy can never overwrite what's saved on the account.
        console.warn("NutriQuest: couldn't load the saved profile", err);
        return;
      }
      const state = NutriQuest.loadState();
      const prefs = row && row.prefs && typeof row.prefs === "object" ? row.prefs : {};
      const favorites = row && Array.isArray(row.favorites) ? row.favorites : [];
      const serverHasData = Object.keys(prefs).length > 0 || favorites.length > 0;
      if (!serverHasData) {
        // New account (the signup trigger created an empty row): upload what's on this device.
        this._profileLoaded = true;
        await this.pushProfile(true);
        return;
      }
      // Returning account: the saved profile wins and replaces this device's copy.
      state.preferences = { ...DEFAULT_STATE.preferences, ...(prefs.preferences || {}) };
      state.connections = { ...DEFAULT_STATE.connections, ...(prefs.connections || {}) };
      state.deliveryAddress = { ...DEFAULT_STATE.deliveryAddress, ...(prefs.deliveryAddress || {}) };
      state.location = { ...DEFAULT_STATE.location, ...(prefs.location || {}) };
      state.planner = { ...DEFAULT_STATE.planner, ...(prefs.planner || {}) };
      state.mealPlans = Array.isArray(prefs.mealPlans) ? prefs.mealPlans : [];
      state.favorites = favorites;
      NutriQuest.saveState(state, { skipSync: true });
      this._lastSynced = JSON.stringify(this.profileFromState(state));
      this._profileLoaded = true;
    },

    async pushProfile(force = false) {
      const client = this.client;
      const state = NutriQuest.loadState();
      const user = state.user;
      if (!client || !user || user.mode !== "supabase" || !user.id) return false;
      const payload = this.profileFromState(state);
      const serialized = JSON.stringify(payload);
      if (!force && serialized === this._lastSynced) return true;
      try {
        const { error } = await client.from("profiles").upsert(
          {
            id: user.id,
            prefs: payload.prefs,
            favorites: payload.favorites,
            updated_at: new Date().toISOString()
          },
          { onConflict: "id" }
        );
        if (error) throw error;
        this._lastSynced = serialized;
        return true;
      } catch (err) {
        // Keep the local copy; the next change or page load tries again. No toast spam.
        console.warn("NutriQuest: couldn't save the profile", err);
        return false;
      }
    },

    scheduleSync() {
      const user = NutriQuest.loadState().user;
      if (!this.client || !this._profileLoaded || !user || user.mode !== "supabase") return;
      clearTimeout(this._syncTimer);
      this._syncTimer = setTimeout(() => { this.pushProfile(); }, 700);
    },

    // -> { ok: true, signedIn: true }                       account created and signed in (confirmation off)
    // -> { ok: true, signedIn: false, needsEmailConfirmation: true }  confirmation link sent
    // -> { ok: false, error: "message for the user" }
    async signUp(email, password) {
      const client = this.ensureClient();
      if (!client) return { ok: false, error: this.unavailableMessage() };
      try {
        const { data, error } = await client.auth.signUp({ email, password });
        if (error) return { ok: false, error: friendlyAuthError(error) };
        if (data && data.session && data.user) {
          await this.adoptSession(data.session);
          return { ok: true, signedIn: true };
        }
        // With "Confirm email" on (Supabase's default) there is no session until the link is clicked.
        const identities = data && data.user && Array.isArray(data.user.identities) ? data.user.identities : null;
        if (identities && identities.length === 0) {
          // Supabase hides "email already registered" behind a user with no identities.
          return {
            ok: false,
            error: "That email already has an account. Try signing in instead — if it says the email isn't confirmed, use \"Resend confirmation email\" under the form.",
            unconfirmed: true
          };
        }
        return { ok: true, signedIn: false, needsEmailConfirmation: true };
      } catch (err) {
        return { ok: false, error: "Couldn't reach the account service. Check your connection and try again." };
      }
    },

    async signIn(email, password) {
      const client = this.ensureClient();
      if (!client) return { ok: false, error: this.unavailableMessage() };
      try {
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) {
          // Signing in never sends an email, so a failed attempt on an account that was
          // never confirmed (or has the wrong password) is where "resend" helps.
          const code = String((error && (error.code || error.error_code)) || "");
          const msg = String((error && error.message) || "").toLowerCase();
          const maybeUnconfirmed = code === "invalid_credentials" || code === "email_not_confirmed" ||
            code === "email_address_not_authorized" || msg.includes("invalid login credentials") ||
            msg.includes("email not confirmed") || msg.includes("email address not authorized");
          return { ok: false, error: friendlyAuthError(error), unconfirmed: maybeUnconfirmed };
        }
        if (!data || !data.session) return { ok: false, error: "Sign-in didn't complete. Please try again." };
        await this.adoptSession(data.session);
        return { ok: true, signedIn: true };
      } catch (err) {
        return { ok: false, error: "Couldn't reach the account service. Check your connection and try again." };
      }
    },

    // Sends a fresh "confirm your email" link for an account that was never confirmed.
    // -> { ok: true } | { ok: false, error: "message for the user" }
    async resendConfirmation(email) {
      const client = this.ensureClient();
      if (!client) return { ok: false, error: this.unavailableMessage() };
      try {
        const { error } = await client.auth.resend({ type: "signup", email });
        if (error) return { ok: false, error: friendlyAuthError(error) };
        return { ok: true };
      } catch (err) {
        return { ok: false, error: "Couldn't reach the account service. Check your connection and try again." };
      }
    },

    async signOut() {
      try {
        if (this.client) await this.client.auth.signOut();
      } catch (err) {
        console.warn("NutriQuest: sign-out request failed", err);
      }
      this._wipeLocalAccount();
    },

    // Cached user only — used when Supabase reports there is no live session.
    _forgetLocalUser() {
      const state = NutriQuest.loadState();
      if (!state.user) return;
      state.user = null;
      state.subscription = { ...DEFAULT_STATE.subscription };
      NutriQuest.saveState(state, { skipSync: true });
      this._lastSynced = null;
      this._profileLoaded = false;
      NutriQuest.renderHeader(this._activeStep);
    },

    // Explicit sign-out: take this account's preferences, favourites, address and
    // photos off the device so the next person who signs in here starts clean.
    // Public menu caches (localMenus) are kept.
    _wipeLocalAccount() {
      const state = NutriQuest.loadState();
      const fresh = structuredClone(DEFAULT_STATE);
      fresh.localMenus = state.localMenus || {};
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      this._lastSynced = null;
      this._profileLoaded = false;
      clearTimeout(this._syncTimer);
      NutriQuest.renderHeader(this._activeStep);
    }
  },

  // ------------------------------------------------------------------ state
  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        connections: { ...DEFAULT_STATE.connections, ...(parsed.connections || {}) },
        deliveryAddress: { ...DEFAULT_STATE.deliveryAddress, ...(parsed.deliveryAddress || {}) },
        preferences: { ...DEFAULT_STATE.preferences, ...(parsed.preferences || {}) },
        location: { ...DEFAULT_STATE.location, ...(parsed.location || {}) },
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        uploadedImages: parsed.uploadedImages && typeof parsed.uploadedImages === "object" ? parsed.uploadedImages : {},
        localMenus: parsed.localMenus && typeof parsed.localMenus === "object" ? parsed.localMenus : {},
        subscription: { ...DEFAULT_STATE.subscription, ...(parsed.subscription || {}) },
        planner: { ...DEFAULT_STATE.planner, ...(parsed.planner || {}) },
        mealPlans: Array.isArray(parsed.mealPlans) ? parsed.mealPlans : []
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  },

  // options.skipSync: don't push to the account profile (used while adopting/pulling).
  saveState(state, options = {}) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!options.skipSync) this.auth.scheduleSync();
  },

  updateState(mutator) {
    const state = this.loadState();
    mutator(state);
    this.saveState(state);
    return state;
  },

  toast(message) {
    let el = document.getElementById("nq-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "nq-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  },

  renderHeader(activeStep) {
    if (activeStep) this.auth._activeStep = activeStep;
    const target = document.getElementById("site-header");
    if (!target) return;

    const state = this.loadState();
    const steps = [
      { key: "signin", label: "Sign In", href: "index.html", num: 1 },
      { key: "preferences", label: "Preferences", href: "preferences.html", num: 2 },
      { key: "location", label: "Location", href: "location.html", num: 3 },
      { key: "meals", label: "Find Meals", href: "meals.html", num: 4 }
    ];

    const activeIdx = steps.findIndex((s) => s.key === activeStep);

    const stepHtml = steps
      .map((s, idx) => {
        const cls = s.key === activeStep ? "active" : idx < activeIdx ? "done" : "";
        return `
          <a class="step-link ${cls}" href="${s.href}">
            <span class="step-num">${idx < activeIdx ? "✓" : s.num}</span>
            <span>${s.label}</span>
          </a>
        `;
      })
      .join("");

    const isPro = Boolean(state.user && state.subscription && state.subscription.plan === "pro");
    const accountHtml = state.user
      ? `
        <div class="account-pill" title="${this.escapeHtml(state.user.email)}">
          <span class="account-dot"></span>
          <span class="email-text">${this.escapeHtml(state.user.email)}</span>
        </div>
        ${isPro
          ? `<a class="pro-pill" href="upgrade.html" title="NutriQuest Pro — view or manage your plan">★ PRO</a>`
          : `<a class="btn btn-go-pro btn-sm" href="upgrade.html" title="See what NutriQuest Pro includes">Go Pro ✨</a>`}
        <button class="btn btn-soft btn-sm" id="nq-signout-btn" type="button">Sign out</button>
      `
      : `<a class="btn btn-ghost btn-sm" href="index.html">Sign in</a>`;

    // Compact one-tap shortcuts shown on phones/tablets (where the stepper above is hidden).
    const quickLinks = [
      { key: "meals", label: "🍽️ Meals", href: "meals.html", cls: "" },
      { key: "plan", label: "🗓️ Planner", href: "plan.html", cls: "" },
      { key: "compare", label: "⚖️ Compare", href: "compare.html", cls: "" },
      { key: "upgrade", label: "✨ Pro", href: "upgrade.html", cls: "pro" },
      { key: "preferences", label: "🎯 Goals", href: "preferences.html", cls: "" },
      { key: "location", label: "📍 Spots", href: "location.html", cls: "" }
    ];
    const quickHtml = quickLinks
      .map((q) => `<a class="quick-link${q.cls ? " " + q.cls : ""}${q.key === activeStep ? " active" : ""}" href="${q.href}">${q.label}</a>`)
      .join("");

    target.className = "site-header";
    target.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="index.html">
          <span class="brand-mark">🥗</span>
          <span>NutriQuest</span>
        </a>
        <nav class="stepper" aria-label="Progress">
          ${stepHtml}
        </nav>
        <div class="header-account">
          ${accountHtml}
        </div>
      </div>
      <nav class="quick-nav" aria-label="Shortcuts">
        ${quickHtml}
      </nav>
    `;

    const signOutBtn = document.getElementById("nq-signout-btn");
    if (signOutBtn) {
      signOutBtn.addEventListener("click", async () => {
        signOutBtn.disabled = true;
        await this.auth.signOut();
        this.toast("Signed out");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 250);
      });
    }
  },

  escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  },

  // Smooth fade-out navigation helper
  go(url) {
    document.body.style.transition = "opacity 0.22s ease";
    document.body.style.opacity = "0";
    setTimeout(() => {
      window.location.href = url;
    }, 180);
  }
};

// Start checking for a signed-in account as soon as the page loads (no-op in the
// local-only demo mode). Pages can `await NutriQuest.auth.init()` when they care
// about the result; everyone else just gets the header refreshed in place.
if (window.NutriQuest.auth.mode() !== "demo") {
  window.NutriQuest.auth.init();
}
