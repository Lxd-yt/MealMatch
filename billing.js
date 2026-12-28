// NutriQuest Pro — plan checks and Stripe billing (Checkout + customer portal).
//
// The browser never sees a Stripe key. The "billing" Supabase Edge Function (supabase/functions/billing)
// creates Checkout / portal sessions with the user's Supabase session, and Stripe's webhook writes
// the result into the read-only `subscriptions` table. This file only reads that table's copy
// (through NutriQuest.auth.pullSubscription) and asks the function for links.

(function () {
  const DEFAULT_PRICES = { monthly: "$4.99", yearly: "$39.99" };
  const NOT_CONFIGURED =
    "Payments aren't switched on yet — the site owner still has to finish the Stripe setup. Your plan hasn't changed.";
  const DEFAULT_SUB = { plan: "free", status: "inactive", interval: null, renewsAt: null, cancelAtPeriodEnd: false };

  function fmtDate(value) {
    if (!value) return "";
    const d = new Date(value);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  window.NutriQuest.pro = {
    subscription() {
      const state = NutriQuest.loadState();
      return { ...DEFAULT_SUB, ...(state.subscription || {}) };
    },

    // Pro features are on only for a signed-in Supabase account whose read-only row says pro.
    isPro() {
      const state = NutriQuest.loadState();
      return Boolean(
        state.user && state.user.mode === "supabase" && state.subscription && state.subscription.plan === "pro"
      );
    },

    prices() {
      const cfg = (window.NUTRIQUEST_SUPABASE && window.NUTRIQUEST_SUPABASE.billing) || {};
      return { monthly: cfg.monthly || DEFAULT_PRICES.monthly, yearly: cfg.yearly || DEFAULT_PRICES.yearly };
    },

    // Human-readable plan summary for the billing page.
    describe() {
      const state = NutriQuest.loadState();
      const sub = { ...DEFAULT_SUB, ...(state.subscription || {}) };
      if (!state.user) return { label: "Not signed in", detail: "Sign in to see or change your plan." };
      if (state.user.mode !== "supabase") {
        return { label: "Demo mode", detail: "Demo sign-in is local-only, so Pro plans aren't available. Create a real account to go Pro." };
      }
      if (sub.plan !== "pro") {
        return {
          label: "Free",
          detail: sub.status && sub.status !== "inactive" ? `Free plan (last billing status: ${sub.status}).` : "You're on the Free plan."
        };
      }
      const when = fmtDate(sub.renewsAt);
      if (sub.status === "trialing") return { label: "Pro trial", detail: when ? `Trial ends ${when}.` : "Pro trial." };
      if (sub.status === "past_due") {
        return { label: "Pro", detail: when ? `Payment is past due — update your card in Manage billing. Access continues to ${when}.` : "Payment is past due — update your card in Manage billing." };
      }
      if (sub.cancelAtPeriodEnd) {
        return { label: "Pro", detail: when ? `Pro until ${when} — it won't renew.` : "Pro until the end of this billing period — it won't renew." };
      }
      const interval = sub.interval === "year" ? "Yearly" : sub.interval === "month" ? "Monthly" : "";
      return { label: "Pro", detail: `${interval ? interval + " plan" : "Active"}${when ? ` · renews ${when}` : ""}.` };
    }
  };

  window.NutriQuest.billing = {
    // Calls the single "billing" Edge Function with the signed-in user's session.
    // -> { ok: true, url } | { ok: true, alreadySubscribed: true } | { ok: false, error }
    async invoke(payload) {
      const state = NutriQuest.loadState();
      if (!state.user || state.user.mode !== "supabase") {
        return { ok: false, error: "Sign in with a NutriQuest account first — Pro plans are tied to your account." };
      }
      const client = NutriQuest.auth.ensureClient();
      if (!client) return { ok: false, error: NutriQuest.auth.unavailableMessage() };
      if (!client.functions || typeof client.functions.invoke !== "function") {
        return { ok: false, error: "Payments need the Supabase library to be loaded — check your connection and reload." };
      }
      try {
        const { data, error } = await client.functions.invoke("billing", { body: payload });
        if (error) {
          let body = null;
          try {
            body = await error.context.json();
          } catch (_) {}
          const code = String((body && (body.error || body.code)) || "");
          const detail = String((body && body.message) || error.message || "");
          if (code === "not_configured") return { ok: false, error: NOT_CONFIGURED };
          if (code === "already_subscribed") return { ok: true, alreadySubscribed: true };
          if (code === "no_customer" || code === "no_subscription") {
            return { ok: false, error: "There's no paid plan on this account yet — choose a plan to start one." };
          }
          if (code === "unauthorized") return { ok: false, error: "Your session has expired — sign in again and retry." };
          // Function not deployed yet (gateway 404 "Function not found") or network/gateway failure.
          if (/not found|not deployed|failed to send a request/i.test(detail + " " + code)) {
            return { ok: false, error: NOT_CONFIGURED };
          }
          console.warn("NutriQuest: billing function error", code, detail);
          return { ok: false, error: detail || "Couldn't reach the payment service. Please try again." };
        }
        return { ok: true, ...(data || {}) };
      } catch (err) {
        console.warn("NutriQuest: billing request failed", err);
        return { ok: false, error: NOT_CONFIGURED };
      }
    },

    // Starts a Stripe Checkout subscription. On success the browser is sent to Stripe's
    // hosted page; the plan only changes after Stripe confirms the payment (webhook).
    async startCheckout(interval) {
      if (interval !== "month" && interval !== "year") {
        return { ok: false, error: "Pick a monthly or yearly plan." };
      }
      const res = await this.invoke({ action: "checkout", interval });
      if (!res.ok) return res;
      if (res.alreadySubscribed) return this.openPortal();
      if (!res.url) return { ok: false, error: "The payment service didn't return a checkout link. Please try again." };
      window.location.href = res.url;
      return { ok: true, redirected: true };
    },

    // Opens Stripe's customer portal (update card, cancel or resume the plan).
    async openPortal() {
      const res = await this.invoke({ action: "portal" });
      if (!res.ok) return res;
      if (!res.url) return { ok: false, error: "The payment service didn't return a billing link. Please try again." };
      window.location.href = res.url;
      return { ok: true, redirected: true };
    },

    // Re-reads the read-only subscriptions row for the signed-in user.
    async refresh() {
      const state = NutriQuest.loadState();
      if (!state.user) return null;
      return NutriQuest.auth.pullSubscription(state.user);
    }
  };
})();
