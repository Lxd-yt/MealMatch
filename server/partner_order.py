#!/usr/bin/env python3
"""NutriQuest partner-order hook (placeholder server).

NutriQuest is a static site: the browser builds the confirmed order and opens the
delivery app for the user to finish. This file is the "for later" server side.

What it is
----------
A tiny standard-library HTTP server that defines the contract NutriQuest would
use if you ever get access to a provider's *official partner ordering API*
(DoorDash Developer Platform, Grubhub partner APIs, Uber Eats Marketplace API).

What it is NOT
--------------
It does not place real orders, and it cannot until you have:
  1. a business agreement with the provider,
  2. credentials they issued to you, and
  3. an adapter written from their private partner documentation
     (endpoint URLs, auth flow and payload shapes are not public).

Until an adapter exists, every order request is answered with HTTP 501 and a
JSON explanation. No card numbers or delivery-app passwords are ever accepted
or stored here.

Run
---
    python server/partner_order.py            # listens on http://localhost:8787

Environment variables (all optional)
------------------------------------
    PARTNER_ORDER_PORT             port to listen on (default 8787)
    NUTRIQUEST_ALLOWED_ORIGIN       CORS origin allowed to call this server
                                   (default "*"; set to e.g. http://localhost:8000)
    NUTRIQUEST_PARTNER_DOORDASH_KEY
    NUTRIQUEST_PARTNER_GRUBHUB_KEY
    NUTRIQUEST_PARTNER_UBEREATS_KEY  presence is only checked, values are never
                                    printed, logged or returned

Endpoints
---------
    GET  /health              -> {"ok": true, "providers": {...}}
    POST /api/partner-order   -> body: {
                                   "provider": "doordash" | "grubhub" | "ubereats",
                                   "meal": {"name": "...", "chain": "..."},
                                   "address": {"line1": "...", "line2": "",
                                               "city": "...", "state": "NY",
                                               "zip": "10001", "notes": ""}
                                 }
                                 -> 501 {"error": "partner_not_configured" | "adapter_not_implemented", ...}
"""

import json
import os
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

# Restaurant delivery partners only. Grocery orders (Instacart, Kroger, Walmart, ...) are handed
# off to each grocery app's public search page from the browser (see GROCERY_HANDOFF_PROVIDERS in
# api.js) and are deliberately not covered by this placeholder server.
PROVIDERS = {
    "doordash": {"name": "DoorDash", "env": "NUTRIQUEST_PARTNER_DOORDASH_KEY"},
    "grubhub": {"name": "Grubhub", "env": "NUTRIQUEST_PARTNER_GRUBHUB_KEY"},
    "ubereats": {"name": "Uber Eats", "env": "NUTRIQUEST_PARTNER_UBEREATS_KEY"},
}

MAX_BODY_BYTES = 16_384
ALLOWED_ORIGIN = os.environ.get("NUTRIQUEST_ALLOWED_ORIGIN", "*")


def credentials_configured(provider_key):
    """True when a non-empty credential is present in the environment. Never reveals it."""
    return bool(os.environ.get(PROVIDERS[provider_key]["env"], "").strip())


def validate_order(body):
    """Return a list of human-readable problems with the order payload."""
    problems = []
    if not isinstance(body, dict):
        return ["Request body must be a JSON object."]
    if body.get("provider") not in PROVIDERS:
        problems.append("provider must be one of: " + ", ".join(PROVIDERS))
    meal = body.get("meal") if isinstance(body.get("meal"), dict) else {}
    if not str(meal.get("name", "")).strip():
        problems.append("meal.name is required.")
    address = body.get("address") if isinstance(body.get("address"), dict) else {}
    for field in ("line1", "city", "state", "zip"):
        if not str(address.get(field, "")).strip():
            problems.append(f"address.{field} is required.")
    if len(str(address.get("state", "")).strip()) != 2:
        problems.append("address.state must be a 2-letter state code.")
    zip_code = str(address.get("zip", "")).strip()
    if len(zip_code) != 5 or not zip_code.isdigit():
        problems.append("address.zip must be a 5-digit ZIP code.")
    return problems


def order_response(body):
    """Return (status, payload) for a POST /api/partner-order request."""
    problems = validate_order(body)
    if problems:
        return 400, {"error": "invalid_request", "details": problems}

    provider_key = body["provider"]
    provider = PROVIDERS[provider_key]

    if not credentials_configured(provider_key):
        return 501, {
            "error": "partner_not_configured",
            "provider": provider_key,
            "message": (
                f"No {provider['name']} partner credentials are configured. "
                "Real ordering needs an approved partner agreement; until then, "
                "NutriQuest hands the order off to the provider's own site or app."
            ),
        }

    # Credentials exist, but this placeholder has no provider adapter. That is
    # intentional: the real request format lives in each provider's private
    # partner documentation. Implement it here (server-side only) when you have
    # that access, then return the provider's order id, status and checkout link.
    return 501, {
        "error": "adapter_not_implemented",
        "provider": provider_key,
        "message": (
            f"{provider['name']} partner credentials are present, but no ordering adapter "
            "is implemented in this placeholder. Add the provider's documented request "
            "in order_response() and return its order id and checkout link."
        ),
    }


class Handler(BaseHTTPRequestHandler):
    server_version = "NutriQuestPartnerHook/0.1"

    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def _send_json(self, status, payload):
        raw = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self._cors()
        self.end_headers()
        self.wfile.write(raw)

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self):
        if self.path == "/health":
            self._send_json(200, {
                "ok": True,
                "service": "nutriquest-partner-order-hook",
                "notice": "Placeholder only: no real orders are placed.",
                "providers": {
                    key: {
                        "name": info["name"],
                        "credentialsConfigured": credentials_configured(key),
                        "adapterImplemented": False,
                    }
                    for key, info in PROVIDERS.items()
                },
            })
            return
        self._send_json(404, {"error": "not_found"})

    def do_POST(self):
        if self.path != "/api/partner-order":
            self._send_json(404, {"error": "not_found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = -1
        if length < 0 or length > MAX_BODY_BYTES:
            self._send_json(413, {"error": "payload_too_large", "maxBytes": MAX_BODY_BYTES})
            return

        # Only the fields in validate_order() are read. If a client sends card
        # numbers or passwords anyway, they are ignored and never stored.
        try:
            body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(400, {"error": "invalid_json"})
            return

        status, payload = order_response(body)
        self._send_json(status, payload)

    def log_message(self, fmt, *args):  # keep request logs quiet and free of payloads
        sys.stderr.write("[partner-hook] " + (fmt % args) + "\n")


def main():
    port = int(os.environ.get("PARTNER_ORDER_PORT", "8787"))
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"NutriQuest partner-order hook (placeholder, no real orders) on http://localhost:{port}")
    print("  GET  /health")
    print("  POST /api/partner-order")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
