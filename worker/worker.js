/**
 * GOAT Spaces — Cloudflare Worker (v5.1)
 * Backend for goatcharge.com — Bajie/ChargeNow OpenAPI + Stripe
 *
 * v5.1 changes:
 *   - POST /checkout now verifies the machine is online (Bajie query) BEFORE
 *     creating a Stripe customer or PaymentIntent. Returns 503 machine_offline
 *     if the machine is unreachable, so users never reach the payment screen
 *     for an offline cabinet.
 *   - POST /webhook/bajie now stores CABINET_OFFLINE / CABINET_ONLINE events
 *     in KV (key: status:<deviceId>) so GET /cabinet/:qr reads the cached
 *     status first (fast path) and only calls Bajie when the cache is fresh.
 *
 * Billing model (unchanged):
 *   - Deposit hold of 5€ on checkout (Stripe manual capture PI)
 *   - When cabinet dispenses: capture the full 5€ deposit (covers hours 1–2),
 *     save the card for off-session reuse, store rental in KV.
 *   - Cron: from hour 3, off-session PI of 2,00€ per started hour.
 *   - On return: refund the unused part of the deposit, or bill any
 *     remainder off-session. Hard cap 20€ per rental. Bajie times = UTC+8.
 *   - Cap total per rental at DAILY_MAX_CENTS (20€/day = ~20 hours).
 *   - When cabinet returns (status=2): remove rental from KV, done.
 *
 * REQUIRED CLOUDFLARE BINDINGS:
 *   - KV namespace bound as `RENTALS`  (dashboard → Workers → Settings → Bindings)
 *   - Cron trigger every 5 minutes (dashboard → Triggers → Add Cron → "Every 5 minutes")
 *
 * REQUIRED SECRETS:
 *   BAJIE_ACCOUNT, BAJIE_PASSWORD, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET,
 *   ADMIN_TOKEN
 */

const BAJIE_BASE  = "https://developer.chargenow.top/cdb-open-api/v1";
const STRIPE_BASE = "https://api.stripe.com/v1";

const BAJIE_PUSH_POST_PATHS = [
  "/cabinet/eventPush/config",
  "/agent/cabinet/eventPushConfig",
];
const BAJIE_PUSH_GET_PATHS = [
  "/cabinet/eventPush/config/get",
  "/cabinet/eventPush/config",
  "/agent/cabinet/eventPushConfig",
];

const ALL_EVENTS = [
  "CABINET_ONLINE", "CABINET_OFFLINE", "CABINET_STATUS",
  "BATTERY_IN", "BATTERY_BORROW_OUT", "BATTERY_ABNORMAL_WARNING",
  "BATTERY_POPUP", "ADMIN_RENTAL_ORDER", "POS_INFO_STATUS",
];

const QR_TO_DEVICE = {
  "1644825217": "BJM12610",
  "1644825216": "BJM12614",
};

// Pricing (cents, EUR)
const DEPOSIT_CENTS       = 500;    // 5,00€ hold at checkout
const RATE_CENTS_PER_HOUR = 200;    // 2,00€ per started hour
const DAILY_MAX_CENTS     = 2000;   // 20,00€ safety cap per rental

// Cron: charge again this many seconds after the last charge.
// (Set to 3600 for real hourly. Keep some slack in case cron drifts.)
const CHARGE_INTERVAL_SEC = 3600;

// How long (seconds) to trust the KV-cached machine status before re-querying Bajie.
// Set low enough that a machine that comes back online isn't blocked for long.
const STATUS_CACHE_TTL_SEC = 120;

const CORS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Stripe-Signature",
};

// ─── Helpers ──────────────────────────────────────────────────────────────

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

function bajieAuthHeader(env) {
  return "Basic " + btoa(`${env.BAJIE_ACCOUNT}:${env.BAJIE_PASSWORD}`);
}

async function bajieCall(env, path, opts = {}) {
  const ctl = new AbortController();
  const tid = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(`${BAJIE_BASE}${path}`, {
      method:  opts.method || "GET",
      headers: {
        "Authorization": bajieAuthHeader(env),
        "Content-Type":  "application/json",
        ...(opts.headers || {}),
      },
      body:   opts.body ? JSON.stringify(opts.body) : undefined,
      signal: ctl.signal,
    });
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    return { status: r.status, data };
  } catch (e) {
    return { status: 504, data: { msg: "Bajie unreachable: " + e.message, code: 5040 } };
  } finally {
    clearTimeout(tid);
  }
}

function stripeForm(obj, prefix = "") {
  const out = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v == null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object" && !Array.isArray(v)) out.push(stripeForm(v, key));
    else out.push(`${encodeURIComponent(key)}=${encodeURIComponent(v)}`);
  }
  return out.join("&");
}

async function stripeCall(env, path, body, method = "POST", idemKey = null) {
  const r = await fetch(`${STRIPE_BASE}${path}`, {
    method,
    headers: {
      "Authorization": "Bearer " + env.STRIPE_SECRET_KEY,
      "Content-Type":  "application/x-www-form-urlencoded",
      ...(idemKey ? { "Idempotency-Key": idemKey } : {}),
    },
    body: body ? stripeForm(body) : undefined,
  });
  const data = await r.json();
  return { status: r.status, data };
}

async function stripeGet(env, path) {
  const r = await fetch(`${STRIPE_BASE}${path}`, {
    headers: { "Authorization": "Bearer " + env.STRIPE_SECRET_KEY },
  });
  const data = await r.json();
  return { status: r.status, data };
}

async function findPIByOrderId(env, orderId) {
  const q = encodeURIComponent(`metadata['orderId']:'${orderId}'`);
  const r = await stripeGet(env, `/payment_intents/search?query=${q}&limit=1`);
  return r.data?.data?.[0] || null;
}

function newOrderId(qr) {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `GS-${qr}-${ts}-${rand}`.toUpperCase();
}

// ─── Machine status cache (KV) ────────────────────────────────────────────
// Key: status:<deviceId>
// Value: { online: bool, ts: unixSec, source: "webhook"|"query" }
//
// Written by the CABINET_ONLINE/CABINET_OFFLINE webhook handler so that
// GET /cabinet/:qr and POST /checkout can answer fast without an extra
// Bajie round-trip when the cache is fresh.

async function getCachedStatus(env, deviceId) {
  if (!env.RENTALS) return null;
  return await env.RENTALS.get(`status:${deviceId}`, "json");
}

async function setCachedStatus(env, deviceId, online, source = "webhook") {
  if (!env.RENTALS) return;
  await env.RENTALS.put(
    `status:${deviceId}`,
    JSON.stringify({ online, ts: Math.floor(Date.now() / 1000), source }),
    { expirationTtl: 3600 }, // auto-expire after 1h so stale entries don't linger
  );
}

// Returns { online: bool, fromCache: bool, bajieCode?, bajieMsg? }
async function checkMachineOnline(env, deviceId) {
  // Fast path: trust a fresh webhook-sourced status.
  const cached = await getCachedStatus(env, deviceId);
  const age = cached ? Math.floor(Date.now() / 1000) - cached.ts : Infinity;
  if (cached && age < STATUS_CACHE_TTL_SEC) {
    return { online: cached.online, fromCache: true };
  }
  // Slow path: ask Bajie directly.
  const r = await bajieCall(env, `/rent/cabinet/query?deviceId=${encodeURIComponent(deviceId)}`);
  const online = r.data?.code === 0 || r.data?.code === "0";
  await setCachedStatus(env, deviceId, online, "query");
  return { online, fromCache: false, bajieCode: r.data?.code, bajieMsg: r.data?.msg };
}

// ─── Rental store (KV) ────────────────────────────────────────────────────
// Key format:   rental:GS-XXXX-YYYY-ZZZZ
// Value:        { orderId, piId, customerId, paymentMethodId, deviceId,
//                 startTs, lastChargeTs, chargedCents, currency: "eur" }

async function saveRental(env, rental) {
  await env.RENTALS.put(`rental:${rental.orderId}`, JSON.stringify(rental));
}
async function loadRental(env, orderId) {
  const v = await env.RENTALS.get(`rental:${orderId}`, "json");
  return v || null;
}
async function deleteRental(env, orderId) {
  await env.RENTALS.delete(`rental:${orderId}`);
}
async function listRentals(env) {
  const out = [];
  const list = await env.RENTALS.list({ prefix: "rental:" });
  for (const key of list.keys) {
    const v = await env.RENTALS.get(key.name, "json");
    if (v) out.push(v);
  }
  return out;
}

// History: written once a rental ends, so start/end times survive after
// the active rental record is deleted. Key format: history:GS-XXXX-YYYY-ZZZZ
async function saveHistory(env, record) {
  await env.RENTALS.put(`history:${record.orderId}`, JSON.stringify(record));
}
async function listHistory(env) {
  const out = [];
  const list = await env.RENTALS.list({ prefix: "history:" });
  for (const key of list.keys) {
    const v = await env.RENTALS.get(key.name, "json");
    if (v) out.push(v);
  }
  out.sort((a, b) => (b.endTs || 0) - (a.endTs || 0));
  return out;
}

// Create an off-session PaymentIntent for one billed hour.
async function chargeOffSession(env, rental, amount, label) {
  // Absolute safety net: total taken from a rental can never exceed 20€.
  amount = Math.min(amount, DAILY_MAX_CENTS - (rental.chargedCents || 0) - (rental.holdOpen ? (rental.holdCents || 0) : 0));
  if (amount <= 0) { console.log("charge skipped (20€ cap) →", rental.orderId); return { ok: false, capped: true }; }
  const pi = await stripeCall(env, "/payment_intents", {
    amount, currency: "eur", customer: rental.customerId, payment_method: rental.paymentMethodId,
    off_session: "true", confirm: "true",
    description: `GoatCharge ${label} · ${rental.deviceId}`, statement_descriptor_suffix: "GOATCHARGE",
    metadata: { parentOrderId: rental.orderId, deviceId: rental.deviceId || "", hourlyBill: "1" },
  });
  const ok = pi.status < 400 && pi.data?.status === "succeeded";
  if (ok) {
    rental.chargedCents += amount;
    rental.lastChargeTs = Math.floor(Date.now() / 1000);
    rental.lastPi = pi.data.id;
    rental.lastFailTs = null;
  } else {
    rental.lastFailTs = Math.floor(Date.now() / 1000);
    rental.lastFailReason = pi.data?.error?.decline_code || pi.data?.error?.code || pi.data?.status || "unknown";
  }
  await saveRental(env, rental);
  console.log("charge →", rental.orderId, label, amount, ok ? "OK" : "FAIL", pi.data?.status || pi.data);
  return { ok };
}

// ─── Rental lifecycle (shared by callbacks + cron polling) ───────────────

async function orderDetail(env, tradeNo) {
  const r = await bajieCall(env, `/rent/order/detail?tradeNo=${encodeURIComponent(tradeNo)}`);
  return r.data?.code === 0 ? r.data.data : null;
}

async function savePending(env, rec) {
  await env.RENTALS.put(`pending:${rec.orderId}`, JSON.stringify(rec));
}
async function listPending(env) {
  const out = [];
  const list = await env.RENTALS.list({ prefix: "pending:" });
  for (const k of list.keys) { const v = await env.RENTALS.get(k.name, "json"); if (v) out.push(v); }
  return out;
}

async function startRental(env, orderId, tradeNo, borrowTime, piObj) {
  if (!env.RENTALS) { console.log("startRental: no RENTALS KV"); return; }
  if (await loadRental(env, orderId)) return; // already started
  // Stripe search can lag ~1 min, so prefer the PI passed in from the webhook.
  const pi = piObj?.id ? piObj : await findPIByOrderId(env, orderId);
  console.log("startRental →", orderId, pi?.id, pi?.status);
  if (!pi || pi.status !== "requires_capture") return;
  // Always start the clock on our own server time (Bajie times are China time).
  const nowTs = Math.floor(Date.now() / 1000);
  const bt = parseBajieTime(borrowTime);
  const startTs = bt && bt <= nowTs && nowTs - bt < 3600 ? bt : nowTs;
  // Capture the full 5€ deposit up front (shows as "Succeeded" in Stripe).
  // On return, the unused part is refunded automatically.
  const holdCents = pi.amount_capturable || pi.amount || DEPOSIT_CENTS;
  const cap = await stripeCall(env, `/payment_intents/${pi.id}/capture`, { amount_to_capture: holdCents });
  console.log("Stripe capture deposit →", pi.id, holdCents, cap.status);
  if (cap.status >= 400) return;
  await saveRental(env, {
    orderId, piId: pi.id, customerId: pi.customer, paymentMethodId: pi.payment_method,
    deviceId: pi.metadata?.deviceId || null, tradeNo: tradeNo || null,
    startTs, lastChargeTs: startTs, chargedCents: holdCents, depositCents: holdCents, currency: "eur",
    holdOpen: false,
  });
  await env.RENTALS.delete(`pending:${orderId}`);
  console.log("Rental started →", orderId, tradeNo);
}

async function failRental(env, orderId) {
  const pi = await findPIByOrderId(env, orderId);
  if (pi && pi.status === "requires_capture") await stripeCall(env, `/payment_intents/${pi.id}/cancel`, {});
  else if (pi && pi.status === "succeeded") await stripeCall(env, "/refunds", { payment_intent: pi.id });
  if (env.RENTALS) { await deleteRental(env, orderId); await env.RENTALS.delete(`pending:${orderId}`); }
  console.log("Rental failed / hold released →", orderId);
}

// Bajie returns "YYYY-MM-DD HH:mm:ss" in China time (UTC+8) with no timezone.
// Parsing it as UTC made rentals look 8h longer than they were.
function parseBajieTime(v) {
  if (v == null || v === "") return null;
  if (typeof v === "number" || /^\d+$/.test(String(v))) {
    const n = Number(v); return Math.floor(n > 1e12 ? n / 1000 : n);
  }
  let s = String(v).trim();
  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(s)) s = s.replace(" ", "T") + "+08:00";
  const t = new Date(s).getTime();
  return Number.isFinite(t) ? Math.floor(t / 1000) : null;
}

// What's already covered: money taken + the open hold (if any).
function coveredCents(r) {
  return (r.chargedCents || 0) + (r.holdOpen ? (r.holdCents || 0) : 0);
}

// Capture up to `max` from the open hold; the rest of the hold is released.
async function captureHold(env, r, max) {
  if (!r.holdOpen) return 0;
  const amt = Math.min(max, r.holdCents);
  let ok = false;
  if (amt > 0) {
    const cap = await stripeCall(env, `/payment_intents/${r.piId}/capture`, { amount_to_capture: amt });
    ok = cap.status < 400;
    console.log("capture hold →", r.orderId, amt, ok ? "OK" : "FAIL", cap.data?.error?.code || "");
  } else {
    await stripeCall(env, `/payment_intents/${r.piId}/cancel`, {});
  }
  r.holdOpen = false;
  if (ok) r.chargedCents += amt;
  await saveRental(env, r);
  return ok ? amt : 0;
}

// Price: 2€ per started hour, hard cap of 20€ per rental (never more, any duration).
function rentalPrice(startTs, endTs) {
  const hours = Math.max(1, Math.ceil((endTs - startTs) / 3600));
  return Math.min(hours * RATE_CENTS_PER_HOUR, DAILY_MAX_CENTS);
}

async function endRental(env, orderId, info = {}) {
  if (!env.RENTALS) return;
  const r = await loadRental(env, orderId);
  if (!r) return;
  // Lock: the return can be detected by the cron and the Bajie event at the
  // same moment. Only the first one closes the rental.
  const lockKey = `ending:${orderId}`;
  if (await env.RENTALS.get(lockKey)) { console.log("endRental already running →", orderId); return; }
  await env.RENTALS.put(lockKey, "1", { expirationTtl: 300 });
  // Return time is clamped between rental start and now, so a bad timestamp can never inflate the bill.
  const nowTs = Math.floor(Date.now() / 1000);
  const rt = parseBajieTime(info.returnTime);
  const endTs = rt ? Math.min(nowTs, Math.max(r.startTs, rt)) : nowTs;
  const due = rentalPrice(r.startTs, endTs);
  console.log("endRental →", orderId, "raw returnTime:", info.returnTime, "minutes:", Math.round((endTs - r.startTs) / 60), "due:", due, "charged:", r.chargedCents);
  // Take what's due from the hold first (older rentals), then bill any remainder.
  if (r.holdOpen) await captureHold(env, r, due);
  // Paid more than due (e.g. 5€ deposit, 1h used) → refund the difference.
  if (r.chargedCents > due && r.piId) {
    const diff = Math.min(r.chargedCents - due, r.depositCents || DEPOSIT_CENTS);
    // Idempotency key: Stripe creates only ONE refund per rental, even if called twice.
    const rf = await stripeCall(env, "/refunds", { payment_intent: r.piId, amount: diff, reason: "requested_by_customer" }, "POST", `refund-${orderId}`);
    const ok = rf.status < 400;
    console.log("refund →", orderId, diff, ok ? "OK" : "FAIL", rf.data?.error?.code || "");
    if (ok) r.chargedCents -= diff;
  }
  if (r.chargedCents < due && r.customerId && r.paymentMethodId) {
    await chargeOffSession(env, r, due - r.chargedCents, "final");
  }
  await saveHistory(env, {
    orderId, deviceId: r.deviceId, tradeNo: r.tradeNo || info.tradeNo || null,
    startTs: r.startTs, endTs, priceCents: due, chargedCents: r.chargedCents,
    bajieOrderAmount: info.orderAmount ?? null, returnCabinet: info.returnCabinnetId || null,
  });
  if (r.piId) {
    const orig = await stripeGet(env, `/payment_intents/${r.piId}`);
    await stripeCall(env, `/payment_intents/${r.piId}`, {
      metadata: { ...(orig.data?.metadata || {}), returnedAt: new Date(endTs * 1000).toISOString(), totalChargedCents: String(r.chargedCents) },
    });
  }
  await deleteRental(env, orderId);
  console.log("Rental ended →", orderId, "charged:", r.chargedCents);
}

// ─── Stripe webhook signature verification ────────────────────────────────

async function verifyStripeSig(rawBody, sigHeader, secret) {
  if (!secret) return true;
  if (!sigHeader) return false;
  const parts = Object.fromEntries(sigHeader.split(",").map(p => p.split("=")));
  if (!parts.t || !parts.v1) return false;
  const signed = `${parts.t}.${rawBody}`;
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signed));
  const hex = [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
  return hex === parts.v1;
}

// ─── Cron handler ─────────────────────────────────────────────────────────

async function tick(env) {
  if (!env.RENTALS) { console.log("no RENTALS KV bound"); return; }
  const rentals = await listRentals(env);
  const now = Math.floor(Date.now() / 1000);
  const summary = { active: rentals.length, started: 0, ended: 0, charged: 0, failed: 0 };

  for (const pnd of await listPending(env)) {
    if (!pnd.tradeNo) continue;
    const d = await orderDetail(env, pnd.tradeNo);
    if (d?.borrowTime) { await startRental(env, pnd.orderId, pnd.tradeNo, d.borrowTime); summary.started++; }
    else if (now - pnd.createdTs > 600) { await failRental(env, pnd.orderId); }
  }

  for (const r of rentals) {
    // Never bill without confirming with Bajie that the powerbank is still out.
    if (!r.tradeNo) { console.log("no tradeNo, skip billing →", r.orderId); continue; }
    const d = await orderDetail(env, r.tradeNo);
    if (!d) { console.log("Bajie unreachable, skip billing →", r.orderId); continue; }
    if (d.returnTime) { await endRental(env, r.orderId, d); summary.ended++; continue; }
    // Powerbank never left the cabinet → cancel and refund.
    if (!d.borrowTime && now - r.startTs > 600) { await failRental(env, r.orderId); summary.ended++; continue; }
    // Card holds expire after ~7 days: capture it before that.
    if (r.holdOpen && now - r.startTs > 6 * 86400) await captureHold(env, r, r.holdCents);
    // Still in use: bill 2€ per started hour beyond what the hold covers.
    // After a decline, wait an hour before retrying (avoids spamming the bank).
    const due = rentalPrice(r.startTs, now);
    if (r.lastFailTs && now - r.lastFailTs < 3600) continue;
    if (coveredCents(r) < due) {
      const res = await chargeOffSession(env, r, RATE_CENTS_PER_HOUR, "hourly");
      res.ok ? summary.charged++ : summary.failed++;
    }
  }
  console.log("cron tick →", JSON.stringify(summary));
}

// ─── Main fetch handler ───────────────────────────────────────────────────

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(tick(env));
  },

  async fetch(req, env, ctx) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });

    const url = new URL(req.url);
    let p = url.pathname.replace(/^\/api(?=\/|$)/, "");
    if (p === "") p = "/";

    if (p === "/" && req.method === "GET")
      return json({ ok: true, name: "goatcharge-api", version: "5.1" });

    if (p === "/status" && req.method === "GET")
      return json({
        ok: true,
        bajie_base: BAJIE_BASE,
        bindings: {
          BAJIE_ACCOUNT:         !!env.BAJIE_ACCOUNT,
          BAJIE_PASSWORD:        !!env.BAJIE_PASSWORD,
          STRIPE_SECRET_KEY:     !!env.STRIPE_SECRET_KEY,
          STRIPE_WEBHOOK_SECRET: !!env.STRIPE_WEBHOOK_SECRET,
          ADMIN_TOKEN:           !!env.ADMIN_TOKEN,
          RENTALS_KV:            !!env.RENTALS,
        },
        pricing: {
          deposit_cents:         DEPOSIT_CENTS,
          hourly_rate_cents:     RATE_CENTS_PER_HOUR,
          daily_cap_cents:       DAILY_MAX_CENTS,
          charge_interval_sec:   CHARGE_INTERVAL_SEC,
        },
      });

    const needsBajie  = p.startsWith("/cabinet/") || p === "/checkout" ||
                        p.startsWith("/order/")  || p === "/webhook/bajie" ||
                        p.startsWith("/admin/bajie");
    const needsStripe = p === "/checkout" || p === "/webhook/stripe" ||
                        p === "/webhook/bajie" || p === "/webhook/bajie-rent" ||
                        p === "/admin/capture" || p === "/admin/tick";

    if (needsBajie && (!env.BAJIE_ACCOUNT || !env.BAJIE_PASSWORD))
      return json({ error: "Bajie credentials not set. See /status." }, 503);
    if (needsStripe && !env.STRIPE_SECRET_KEY)
      return json({ error: "Stripe key not set. See /status." }, 503);

    if (p.startsWith("/admin/")) {
      const supplied = url.searchParams.get("t") || req.headers.get("x-admin-token");
      if (!env.ADMIN_TOKEN || supplied !== env.ADMIN_TOKEN)
        return json({ error: "unauthorized" }, 401);
    }

    try {
      let m;

      // ── GET /cabinet/:qr ─────────────────────────────────────────────
      if ((m = p.match(/^\/cabinet\/([^/]+)$/)) && req.method === "GET") {
        const qr = m[1];
        const deviceId = QR_TO_DEVICE[qr];
        if (!deviceId) return json({ ok: false, error: "unknown_qr", qr }, 404);
        const { online, fromCache, bajieCode, bajieMsg } = await checkMachineOnline(env, deviceId);
        return json({
          ok: online, qr, deviceId, venue: "Goat Space",
          status:    online ? "online" : "offline",
          fromCache,
          bajieMsg:  bajieMsg || null,
          bajieCode: bajieCode ?? null,
        });
      }

      // ── POST /checkout ───────────────────────────────────────────────
      // Creates: Customer + PaymentIntent (5€ hold, manual capture,
      // setup_future_usage='off_session' so we can bill the card later).
      if (p === "/checkout" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const qr = String(body.qr || "");
        const deviceId = QR_TO_DEVICE[qr];
        if (!deviceId) return json({ error: "unknown_qr", qr }, 400);

        // ── v5.1: verify machine is online BEFORE creating a PaymentIntent ──
        // This prevents the user from going through the entire payment flow
        // only for Bajie to reject the rent at the end (code 2004 / "Device not online").
        const { online, bajieCode, bajieMsg } = await checkMachineOnline(env, deviceId);
        if (!online) {
          console.log("checkout blocked — machine offline →", deviceId, bajieCode, bajieMsg);
          return json({
            error:    "machine_offline",
            message:  "Esta máquina está offline. Por favor tenta noutra.",
            deviceId,
            bajieCode: bajieCode ?? null,
            bajieMsg:  bajieMsg || null,
          }, 503);
        }

        // Create a Customer so we can attach a saved payment method later.
        const cust = await stripeCall(env, "/customers", {
          description: `GoatCharge · ${qr}`,
          metadata:    { qr, deviceId },
        });
        if (cust.status >= 400)
          return json({ error: "stripe_customer_failed", details: cust.data }, cust.status);

        const orderId = newOrderId(qr);
        const pi = await stripeCall(env, "/payment_intents", {
          amount:                  DEPOSIT_CENTS,
          currency:                "eur",
          capture_method:          "manual",
          customer:                cust.data.id,
          setup_future_usage:      "off_session",
          payment_method_types:    { 0: "card" },
          description:             `GoatCharge hourly · ${deviceId}`,
          statement_descriptor_suffix: "GOATCHARGE",
          metadata: {
            qr, deviceId, orderId,
            lang:       body.lang  || "pt",
            phone:      body.phone || "",
            hourlyRate: String(RATE_CENTS_PER_HOUR),
          },
        });
        if (pi.status >= 400)
          return json({ error: "stripe_error", details: pi.data }, pi.status);

        return json({
          ok: true,
          orderId,
          clientSecret: pi.data.client_secret,
          paymentIntentId: pi.data.id,
          customerId: cust.data.id,
          deposit:    DEPOSIT_CENTS,
          hourlyRate: RATE_CENTS_PER_HOUR,
          deviceId,
        });
      }

      // ── POST /webhook/stripe ─────────────────────────────────────────
      // On payment_intent.amount_capturable_updated → tell Bajie to eject.
      if (p === "/webhook/stripe" && req.method === "POST") {
        const raw = await req.text();
        const sig = req.headers.get("stripe-signature");
        const ok = await verifyStripeSig(raw, sig, env.STRIPE_WEBHOOK_SECRET);
        if (!ok) return json({ error: "invalid_signature" }, 400);
        let evt;
        try { evt = JSON.parse(raw); } catch { return json({ error: "bad_json" }, 400); }

        if (evt.type === "payment_intent.amount_capturable_updated") {
          const pi = evt.data?.object || {};
          const md = pi.metadata || {};
          if (md.deviceId && md.orderId) {
            const cb  = `${new URL(req.url).origin}/webhook/bajie-rent?orderId=${encodeURIComponent(md.orderId)}`;
            const qs = `deviceId=${encodeURIComponent(md.deviceId)}` +
                       `&callbackURL=${encodeURIComponent(cb)}`;
            const r = await bajieCall(env, `/rent/order/create?${qs}`, { method: "POST" });
            console.log("Bajie rent →", md.orderId, JSON.stringify(r.data));
            const tradeNo = r.data?.data?.tradeNo || null;
            if (r.data?.code === 0) {
              // Bajie accepted the rental → bill hour 1 right away and start the clock.
              await startRental(env, md.orderId, tradeNo, null, pi);
            } else {
              await failRental(env, md.orderId);
            }
          }
        }
        return json({ received: true });
      }

      // ── POST /webhook/bajie-rent ─────────────────────────────────────
      // Rent order callback from Bajie. Params: status (0/1/2), tradeNo.
      if (p === "/webhook/bajie-rent" && (req.method === "POST" || req.method === "GET")) {
        const orderId = url.searchParams.get("orderId");
        let form = {};
        if (req.method === "POST") {
          const text = await req.text();
          form = Object.fromEntries(new URLSearchParams(text));
        }
        const status  = form.status  || url.searchParams.get("status");
        const tradeNo = form.tradeNo || url.searchParams.get("tradeNo");
        console.log("Bajie rent callback →", { orderId, status, tradeNo });

        if (status === "1" && orderId) await startRental(env, orderId, tradeNo);
        if (status === "0" && orderId) await failRental(env, orderId);
        if (status === "2" && orderId) {
          const d = tradeNo ? await orderDetail(env, tradeNo) : null;
          await endRental(env, orderId, { ...(d || {}), tradeNo });
        }

        return json({ received: true, orderId, status, tradeNo });
      }

      // ── POST /webhook/bajie ──────────────────────────────────────────
      // Broad event push (BATTERY_IN, CABINET_OFFLINE, etc).
      // v5.1: CABINET_ONLINE/OFFLINE now updates the KV status cache so that
      // GET /cabinet/:qr and POST /checkout can answer immediately without an
      // extra Bajie round-trip.
      if (p === "/webhook/bajie" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const eventData = body.eventData || {};
        console.log("Bajie event →", body.event, JSON.stringify(eventData));

        if (body.event === "CABINET_OFFLINE" && eventData.cabinetId) {
          await setCachedStatus(env, eventData.cabinetId, false, "webhook");
          console.log("machine marked offline in KV →", eventData.cabinetId);
        }
        if (body.event === "CABINET_ONLINE" && eventData.cabinetId) {
          await setCachedStatus(env, eventData.cabinetId, true, "webhook");
          console.log("machine marked online in KV →", eventData.cabinetId);
        }

        // A powerbank went back in (or out): sync rentals right away instead of waiting for the cron.
        if ((body.event === "BATTERY_IN" || body.event === "BATTERY_BORROW_OUT") && env.RENTALS) {
          ctx.waitUntil(tick(env));
        }
        return json({ received: true, event: body.event });
      }

      // ── Admin: register the Bajie webhook ────────────────────────────
      if (p === "/admin/bajie/register" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const pushUrl = b.pushUrl || `${url.origin}/webhook/bajie`;
        const payload = {
          pushUrl,
          eventSubscriptions: ALL_EVENTS.map(e => ({ event: e, pushUrl: "", enable: true })),
        };
        const attempts = [];
        for (const path of BAJIE_PUSH_POST_PATHS) {
          const r = await bajieCall(env, path, { method: "POST", body: payload });
          attempts.push({ path, status: r.status, code: r.data?.code, msg: r.data?.msg });
          if (r.status < 400 && (r.data?.code === 0 || r.data?.code === "0"))
            return json({ ok: true, registeredAt: path, pushUrl, response: r.data, attempts });
        }
        return json({ ok: false, error: "no path worked", pushUrl, payload, attempts }, 502);
      }

      // ── Admin: read current push config ──────────────────────────────
      if (p === "/admin/bajie/config" && req.method === "GET") {
        const attempts = [];
        for (const path of BAJIE_PUSH_GET_PATHS) {
          const r = await bajieCall(env, path, { method: "GET" });
          attempts.push({ path, status: r.status, code: r.data?.code, msg: r.data?.msg, data: r.data?.data });
          if (r.status < 400 && (r.data?.code === 0 || r.data?.code === "0"))
            return json({ ok: true, foundAt: path, data: r.data.data, attempts });
        }
        return json({ ok: false, error: "no path worked", attempts }, 502);
      }

      // ── Admin: raw Bajie call ────────────────────────────────────────
      if (p === "/admin/bajie/call" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const r = await bajieCall(env, b.path, { method: b.method || "GET", body: b.body });
        return json({ path: b.path, method: b.method || "GET", ...r });
      }

      // ── Admin: manual capture (testing) ──────────────────────────────
      if (p === "/admin/capture" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (!b.orderId) return json({ error: "orderId required" }, 400);
        const pi = await findPIByOrderId(env, b.orderId);
        if (!pi) return json({ error: "PI not found" }, 404);
        if (pi.status !== "requires_capture") return json({ error: "status " + pi.status }, 409);
        const amount = b.amount || RATE_CENTS_PER_HOUR;
        const cap = await stripeCall(env, `/payment_intents/${pi.id}/capture`, {
          amount_to_capture: amount,
        });
        return json({ ok: true, captured: amount, pi: cap.data });
      }

      // ── Admin: list active rentals (with human-readable start time) ──
      if (p === "/admin/rentals" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const rentals = await listRentals(env);
        const now = Math.floor(Date.now() / 1000);
        const withDates = rentals.map(r => ({
          ...r,
          startedAt:       r.startTs ? new Date(r.startTs * 1000).toISOString() : null,
          lastChargeAt:    r.lastChargeTs ? new Date(r.lastChargeTs * 1000).toISOString() : null,
          elapsedSec:      r.startTs ? now - r.startTs : null,
          nextChargeInSec: r.lastChargeTs ? Math.max(0, CHARGE_INTERVAL_SEC - (now - r.lastChargeTs)) : null,
        }));
        return json({ ok: true, count: withDates.length, rentals: withDates });
      }

      // ── Admin: rental history — start + end time of finished rentals ──
      if (p === "/admin/history" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const history = await listHistory(env);
        const withDates = history.map(h => ({
          ...h,
          startedAt: h.startTs ? new Date(h.startTs * 1000).toISOString() : null,
          endedAt:   h.endTs   ? new Date(h.endTs   * 1000).toISOString() : null,
        }));
        return json({ ok: true, count: withDates.length, history: withDates });
      }

      // ── Admin: force-run the hourly cron now ─────────────────────────
      if (p === "/admin/tick" && req.method === "POST") {
        await tick(env);
        return json({ ok: true, note: "tick executed. Check Cloudflare logs." });
      }

      // ── Admin: test an off-session charge right now (diagnostic) ─────
      if (p === "/admin/test-charge" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (!b.customerId || !b.paymentMethodId)
          return json({ error: "customerId and paymentMethodId required" }, 400);
        const pi = await stripeCall(env, "/payment_intents", {
          amount:         b.amount || RATE_CENTS_PER_HOUR,
          currency:       "eur",
          customer:       b.customerId,
          payment_method: b.paymentMethodId,
          off_session:    "true",
          confirm:        "true",
          description:    "GoatCharge test off-session charge",
          metadata: { test: "1" },
        });
        return json({ ok: pi.status < 400 && pi.data?.status === "succeeded", status: pi.status, stripe: pi.data });
      }

      // ── Admin: force a charge on one rental now ──────────────────────
      if (p === "/admin/rental/charge-now" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (!b.orderId) return json({ error: "orderId required" }, 400);
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const rental = await loadRental(env, b.orderId);
        if (!rental) return json({ error: "rental not found" }, 404);
        const res = await chargeOffSession(env, rental, RATE_CENTS_PER_HOUR, "manual");
        return json({ ok: !!res.ok, result: res });
      }

      // ── Admin: manually end a rental (release hold, delete from KV) ─
      if (p === "/admin/rental/end" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (!b.orderId) return json({ error: "orderId required" }, 400);
        if (env.RENTALS) await deleteRental(env, b.orderId);
        return json({ ok: true, ended: b.orderId });
      }

      // ── Admin: machine status cache (diagnostic) ─────────────────────
      if (p === "/admin/machine-status" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const statuses = [];
        const list = await env.RENTALS.list({ prefix: "status:" });
        for (const key of list.keys) {
          const v = await env.RENTALS.get(key.name, "json");
          if (v) statuses.push({ deviceId: key.name.replace("status:", ""), ...v,
            age: Math.floor(Date.now() / 1000) - v.ts });
        }
        return json({ ok: true, statuses });
      }

      return json({ error: "not_found", path: p }, 404);
    } catch (e) {
      return json({ error: "internal", message: String(e.message || e) }, 500);
    }
  },
};
