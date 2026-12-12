/**
 * GOAT Spaces — Cloudflare Worker (v6.4)
 * Backend for goatcharge.com — Bajie/ChargeNow OpenAPI + Stripe
 *
 * v6.4 — partner payouts with Stripe Connect (Express):
 *   - POST /partner/stripe?k=… creates the partner's Express account (once)
 *     and returns a Stripe onboarding link; Stripe collects IBAN and ID.
 *   - GET /partner reports stripe.status (none / incomplete / pending / active),
 *     re-read from Stripe at most once a minute until the account is active.
 *   - "Pedir saldo" with an active account sends a Stripe transfer straight
 *     away (up to PAYOUT_AUTO_MAX_CENTS); Stripe then pays it to the bank.
 *     If the transfer fails (e.g. not enough available balance) it falls back
 *     to the manual request + email, as before.
 *   - POST /partner/stripe-claim?k=… "Já criei conta": the partner says they
 *     already have a Stripe account (optional email); GOAT Charge gets an email.
 *
 * v6.2 — /checkout abuse protection (card testing):
 *   - Rate limit per IP: at most CHECKOUT_RL_MAX checkouts per 10 min.
 *   - Cloudflare Turnstile: when the TURNSTILE_SECRET secret is set, every
 *     checkout must carry a valid token (body.ts). Without the secret the
 *     check is skipped, so the site keeps working until it is configured.
 *
 * v6.1 — audit follow-up:
 *   - Card hold is now 10€ (covers up to 5 h), so fewer rentals depend on an
 *     off-session charge at return.
 *   - Cron: every pending order and every rental is processed in its own
 *     try/catch (one bad record can't stop the others), oldest first.
 *   - History keeps the PaymentIntent id, the ids of extra charges and a
 *     timeline of what happened (events), for manual recovery.
 *   - Releasing the hold (cancel) is checked: if Stripe didn't cancel it, the
 *     rental stays open, an alert is emailed once and the cron retries.
 *
 * v6.0 — audit fixes (KV is not atomic, so money must never depend on a lock):
 *   - Return processed twice at once (Bajie callback + BATTERY_IN tick): a
 *     failed capture is re-read from Stripe and the amount actually captured
 *     is used, so the customer is never charged a second time. endRental also
 *     skips rentals that already have a history record.
 *   - Capture done at Stripe but the worker died before saving: same fix.
 *   - Bajie status=0 never cancels a rental whose powerbank is out (checked
 *     with Bajie first). status=2 only accepts this rental's own tradeNo and
 *     only ends it if Bajie confirms the return.
 *   - Cron reconciliation: a paid hold (requires_capture) older than 20 min
 *     with no rental / pending / history (Stripe webhook lost) is cancelled.
 *   - Stripe calls have a timeout; the Stripe webhook answers right away and
 *     ejects in the background.
 *   - KV lists are paginated (no silent cut at 1000 keys).
 *   - Critical alerts are emailed; the Bajie tradeNo is written to Stripe.
 *   - Price leftovers of 2€/h removed (1€ per 30 min everywhere).
 *
 * v5.3 — simpler billing (fixes "charged but the powerbank didn't come out"):
 *   - The 5€ is only RESERVED (card hold) while the powerbank is out. Nothing
 *     is charged when the rental starts.
 *   - On return we capture only the time used from the hold; the rest is
 *     released automatically. No refunds needed.
 *   - Returned within FREE_SECONDS (60 s) → hold cancelled, customer pays 0.
 *     Covers "machine tried to eject, nobody could take it, it took it back".
 *   - Powerbank never taken → hold cancelled, customer pays 0.
 *   - No hourly charges any more: one extra charge at return if the price is
 *     above 5€ (max 20€ in total).
 *   - Not returned after 6 days (hold expires at 7) → charge 20€ and close.
 *
 * v5.2 changes (audit fixes, kept deliberately simple):
 *   - Stripe webhook: signature is mandatory, the PaymentIntent is re-read from
 *     Stripe (body is never trusted) and each order is ejected at most once
 *     (KV lock eject:<orderId>), so Stripe retries can't release 2 powerbanks.
 *   - Bajie timeout on eject no longer cancels the payment blindly: the order
 *     stays "pending" and the cron resolves it (or cancels after 15 min + alert).
 *   - Bajie rent callback is signed (&k=HMAC) so nobody can fake a
 *     "failed"/"returned" callback to get a refund or end a rental early.
 *   - Every off-session charge uses a Stripe Idempotency-Key, so the cron and
 *     the Bajie event running at the same time can't double-bill an hour.
 *   - Failed refunds / failed final charges / stuck orders are written to KV
 *     (alert:*) and visible at GET /admin/alerts.
 *   - New public GET /rental/:orderId so the app shows the real server state
 *     (a ejetar / ativa / devolvida / falhou) and survives a page reload.
 *   - /admin/rental/end now closes the rental properly (bill + refund).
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
const DEPOSIT_CENTS       = 1000;   // 10,00€ hold at checkout (v6.1, was 5€)
// v5.9: billed per started half hour: 1,00€ every 30 min.
const BLOCK_SEC           = 30 * 60;
const RATE_CENTS_PER_BLOCK = 100;
const DAILY_MAX_CENTS     = 2000;   // 20,00€ safety cap per rental
// Returned within this time = free (failed / not-taken ejection, or changed mind).
const FREE_SECONDS        = 60;
// PROMO until Fri 4 Dec 2026 (inclusive): 2€ flat per rental, any duration,
// with a 10€ hold as guarantee (8€ released at return). Applies to rentals
// STARTED before Sat 5 Dec 00:00 Lisbon (= UTC in winter). Ends by itself,
// no redeploy needed. Set PROMO_UNTIL to 0 to disable.
const PROMO_UNTIL         = Date.UTC(2026, 11, 5, 0, 0, 0) / 1000;
const PROMO_PRICE_CENTS   = 200;    // flat price per rental during the promo
const PROMO_DEPOSIT_CENTS = 1000;   // hold during the promo
const promoAt = (ts) => ts < PROMO_UNTIL;
const depositNow = () => (promoAt(nowSec()) ? PROMO_DEPOSIT_CENTS : DEPOSIT_CENTS);
// Card holds expire after 7 days: close unreturned rentals before that.
const LOST_AFTER_SEC      = 6 * 86400;
// v5.8: if Bajie said OK but the powerbank didn't come out, ask the machine
// once more after EJECT_RETRY_AFTER_SEC (the app polls /rental/:id meanwhile).
const EJECT_RETRY_AFTER_SEC = 30;
const EJECT_MAX_TRIES       = 2;
const WORKER_ORIGIN         = "https://worker.goatcharge.com";


// How long (seconds) to trust the KV-cached machine status before re-querying Bajie.
// Set low enough that a machine that comes back online isn't blocked for long.
const STATUS_CACHE_TTL_SEC = 120;

// v6.2: /checkout protection.
const CHECKOUT_RL_MAX    = 30;    // per IP per window (a busy café shares one IP)
const CHECKOUT_RL_WINDOW = 600;   // seconds
const TURNSTILE_VERIFY   = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const CORS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Stripe-Signature, X-Pin",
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

// Every Stripe call has a timeout. A timed-out call returns status 504 and
// callers treat it as "unknown": money calls use idempotency keys or re-read
// the PaymentIntent, so retrying never charges twice.
const STRIPE_TIMEOUT_MS = 15000;
async function stripeFetch(path, init) {
  const ctl = new AbortController();
  const tid = setTimeout(() => ctl.abort(), STRIPE_TIMEOUT_MS);
  try {
    const r = await fetch(`${STRIPE_BASE}${path}`, { ...init, signal: ctl.signal });
    const data = await r.json().catch(() => ({}));
    return { status: r.status, data };
  } catch (e) {
    console.log("Stripe unreachable →", path, String(e.message || e));
    return { status: 504, data: { error: { code: "stripe_timeout", message: String(e.message || e) } } };
  } finally {
    clearTimeout(tid);
  }
}

async function stripeCall(env, path, body, method = "POST", idemKey = null) {
  return stripeFetch(path, {
    method,
    headers: {
      "Authorization": "Bearer " + env.STRIPE_SECRET_KEY,
      "Content-Type":  "application/x-www-form-urlencoded",
      ...(idemKey ? { "Idempotency-Key": idemKey } : {}),
    },
    body: body ? stripeForm(body) : undefined,
  });
}

async function stripeGet(env, path) {
  return stripeFetch(path, { headers: { "Authorization": "Bearer " + env.STRIPE_SECRET_KEY } });
}

async function findPIByOrderId(env, orderId) {
  const q = encodeURIComponent(`metadata['orderId']:'${orderId}'`);
  const r = await stripeGet(env, `/payment_intents/search?query=${q}&limit=1`);
  return r.data?.data?.[0] || null;
}

// The orderId is also the "key" the app uses to read its own rental status,
// so it must be unguessable (crypto random, not Math.random).
function newOrderId(qr) {
  const ts = Date.now().toString(36);
  const rand = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, "0")).join("");
  return `GS-${qr}-${ts}-${rand}`.toUpperCase();
}

const nowSec = () => Math.floor(Date.now() / 1000);

async function hmacHex(secret, text) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

// Token put in the Bajie rent callback URL, so the callback can't be faked.
async function callbackToken(env, orderId) {
  return (await hmacHex(env.STRIPE_WEBHOOK_SECRET || env.ADMIN_TOKEN || "goat", "cb:" + orderId)).slice(0, 32);
}

// Anything that needs a human (money not refunded, debt not collected,
// order stuck) is stored here and listed at GET /admin/alerts.
// Alerts that mean money or a powerbank may be lost are also emailed.
const EMAIL_ALERTS = new Set([
  "unpaid_balance", "refund_failed", "fail_refund_failed", "double_eject",
  "eject_unconfirmed", "powerbank_lost", "orphan_hold", "orphan_hold_cancel_failed",
  "capture_failed", "return_tradeNo_mismatch", "hold_cancel_failed", "tick_item_error",
]);

// v6.1: short timeline of what happened to a rental, copied to its history
// record so a failed rental can be resolved by hand (what, when, which ids).
const EVENTS_MAX = 40;
function logEvent(r, type, data = {}) {
  if (!r) return;
  r.events = [...(r.events || []), { t: nowSec(), type, ...data }].slice(-EVENTS_MAX);
}
async function alert(env, kind, data = {}) {
  console.error("ALERT", kind, JSON.stringify(data));
  if (!env.RENTALS) return;
  const id = `alert:${Date.now()}-${kind}-${data.orderId || ""}`;
  await env.RENTALS.put(id, JSON.stringify({ kind, ts: nowSec(), ...data }), { expirationTtl: 30 * 86400 });
  if (EMAIL_ALERTS.has(kind)) {
    try {
      await sendEmail(env, ALERT_EMAIL_TO, `GoatCharge alerta: ${kind}${data.orderId ? " · " + data.orderId : ""}`,
        [`Alerta: ${kind}`, `Hora: ${lisbonTime(nowSec())}`, "", JSON.stringify(data, null, 2), "",
         "Lista completa: GET https://worker.goatcharge.com/admin/alerts (com o token de admin)"].join("\n"));
    } catch (e) { console.log("alert email failed →", String(e)); }
  }
}

// ─── /checkout protection (v6.2) ─────────────────────────────────────────
// Fixed-window counter in KV. Not atomic (KV), but card-testing bots make
// hundreds of calls, so a few extra slipping through doesn't matter.
const LEAD_RL_MAX    = 5;      // contact form: 5 per IP per hour
const LEAD_RL_WINDOW = 3600;
async function rateLimitOk(env, key, max, windowSec) {
  if (!env.RENTALS) return true;
  const k = `rl:${key}:${Math.floor(nowSec() / windowSec)}`;
  const n = Number(await env.RENTALS.get(k)) || 0;
  if (n >= max) return false;
  await env.RENTALS.put(k, String(n + 1), { expirationTtl: windowSec + 60 });
  return true;
}

// Cloudflare Turnstile. No secret configured → skipped (ok). If Cloudflare
// itself can't be reached we let the customer through (logged): a bot can't
// cause that, and a blocked customer means a lost rental.
async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return { ok: true, skipped: true };
  if (!token) return { ok: false, error: "turnstile_missing" };
  const ctl = new AbortController();
  const tid = setTimeout(() => ctl.abort(), 8000);
  try {
    const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(token) });
    if (ip) body.set("remoteip", ip);
    const r = await fetch(TURNSTILE_VERIFY, { method: "POST", body, signal: ctl.signal });
    const d = await r.json().catch(() => ({}));
    if (d.success) return { ok: true };
    return { ok: false, error: "turnstile_failed", codes: d["error-codes"] || [] };
  } catch (e) {
    console.log("turnstile unreachable, letting through →", String(e.message || e));
    return { ok: true, unreachable: true };
  } finally {
    clearTimeout(tid);
  }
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
  // Don't cache a network failure on OUR side: it would block rentals for
  // 2 min even if the machine is fine. Only cache a real Bajie answer.
  if (r.status !== 504) await setCachedStatus(env, deviceId, online, "query");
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
// KV.list returns at most 1000 keys per call: always follow the cursor.
async function listKeys(env, prefix) {
  const keys = [];
  let cursor;
  for (let page = 0; page < 100; page++) {
    const res = await env.RENTALS.list({ prefix, cursor });
    keys.push(...res.keys);
    if (res.list_complete !== false || !res.cursor) break;
    cursor = res.cursor;
  }
  return keys;
}
async function listRentals(env) {
  const out = [];
  for (const key of await listKeys(env, "rental:")) {
    const v = await env.RENTALS.get(key.name, "json");
    if (v) out.push(v);
  }
  return out;
}

// History: written once a rental ends, so start/end times survive after
// the active rental record is deleted. Key format: history:GS-XXXX-YYYY-ZZZZ
async function saveHistory(env, record) {
  await env.RENTALS.put(`history:${record.orderId}`, JSON.stringify(record));
  try {
    await devlogPut(env, record.deviceId, record.orderId, devlogEntry(record, record.status === "failed" ? "failed" : "ended"));
  } catch (e) { console.log("devlog write failed →", record.orderId, String(e)); }
}
async function listHistory(env) {
  const out = [];
  for (const key of await listKeys(env, "history:")) {
    const v = await env.RENTALS.get(key.name, "json");
    if (v) out.push(v);
  }
  out.sort((a, b) => (b.endTs || 0) - (a.endTs || 0));
  return out;
}

// ─── Per-machine log (for the partner dashboard) ─────────────────────────
// One small KV key per machine: devlog:BJM12614 = { items: { orderId: {...} } }
// so the partner page costs a couple of KV reads instead of reading every
// history record. Written when a rental starts, ends or fails.
const DEVLOG_MAX = 5000;
async function devlogPut(env, deviceId, orderId, entry) {
  if (!env.RENTALS || !deviceId) return;
  const key = `devlog:${deviceId}`;
  const log = (await env.RENTALS.get(key, "json")) || { items: {} };
  log.items[orderId] = entry;
  const ids = Object.keys(log.items);
  if (ids.length > DEVLOG_MAX) {
    ids.sort((a, b) => (log.items[a].s || 0) - (log.items[b].s || 0));
    for (const id of ids.slice(0, ids.length - DEVLOG_MAX)) delete log.items[id];
  }
  await env.RENTALS.put(key, JSON.stringify(log));
}
// Compact summary of a rental for the log. st: active | ended | failed
function devlogEntry(rec, st) {
  return { st, s: rec.startTs || null, e: rec.endTs || null, c: rec.chargedCents || 0, lost: !!rec.lost };
}
// Rebuild every machine log from history + active rentals (admin, one-off).
async function rebuildDevlogs(env) {
  const logs = {};
  const add = (dev, id, e) => { if (!dev) return; (logs[dev] ||= { items: {} }).items[id] = e; };
  for (const h of await listHistory(env)) add(h.deviceId, h.orderId, devlogEntry(h, h.status === "failed" ? "failed" : "ended"));
  for (const r of await listRentals(env)) add(r.deviceId, r.orderId, devlogEntry(r, "active"));
  for (const [dev, log] of Object.entries(logs)) await env.RENTALS.put(`devlog:${dev}`, JSON.stringify(log));
  return Object.fromEntries(Object.entries(logs).map(([d, l]) => [d, Object.keys(l.items).length]));
}

// ─── Partner dashboard ────────────────────────────────────────────────────
// partner:<token> = { name, devices: ["BJM12614"], sharePct: 30, createdTs }
// The partner opens https://goatcharge.com/painel?k=<token> (no login).
const TZ = "Europe/Lisbon";
const dayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
const lisbonDay = (ts) => dayFmt.format(new Date(ts * 1000)); // "2026-12-08"

async function partnerData(env, partner) {
  const now = nowSec();
  const share = Number(partner.sharePct) || 0;
  const cut = (cents) => Math.round(cents * share / 100);
  const today = lisbonDay(now);
  const month = today.slice(0, 7);
  const weekDays = new Set(Array.from({ length: 7 }, (_, i) => lisbonDay(now - i * 86400)));
  const DAYS = 14;
  const dayList = Array.from({ length: DAYS }, (_, i) => lisbonDay(now - (DAYS - 1 - i) * 86400));
  const daily = Object.fromEntries(dayList.map(d => [d, { date: d, rentals: 0, grossCents: 0 }]));
  const periods = { today: { rentals: 0, grossCents: 0 }, week: { rentals: 0, grossCents: 0 },
                    month: { rentals: 0, grossCents: 0 }, all: { rentals: 0, grossCents: 0 } };
  const rows = [];
  const devices = [];
  let activeNow = 0;
  for (const deviceId of partner.devices || []) {
    const log = (await env.RENTALS.get(`devlog:${deviceId}`, "json")) || { items: {} };
    let active = 0;
    for (const e of Object.values(log.items)) {
      if (e.st === "failed") continue; // powerbank never came out, nothing billed
      if (e.st === "active") { active++; rows.push({ deviceId, ...e }); continue; }
      const day = lisbonDay(e.e || e.s || now);
      const add = (b) => { b.rentals++; b.grossCents += e.c; };
      add(periods.all);
      if (day.slice(0, 7) === month) add(periods.month);
      if (weekDays.has(day)) add(periods.week);
      if (day === today) add(periods.today);
      if (daily[day]) add(daily[day]);
      rows.push({ deviceId, ...e });
    }
    activeNow += active;
    let online = null, lastSeenTs = null;
    try {
      const st = await checkMachineOnline(env, deviceId);
      online = st.online;
      lastSeenTs = (await getCachedStatus(env, deviceId))?.ts || null;
    } catch (_) {}
    devices.push({ deviceId, online, lastSeenTs, activeNow: active });
  }
  for (const b of [...Object.values(periods), ...Object.values(daily)]) b.partnerCents = cut(b.grossCents);
  rows.sort((a, b) => (b.e || b.s || 0) - (a.e || a.s || 0) || (b.st === "active") - (a.st === "active"));
  const recent = rows.slice(0, 50).map(e => ({
    deviceId: e.deviceId, status: e.st, startTs: e.s, endTs: e.e, lost: e.lost,
    minutes: e.s ? Math.max(0, Math.round(((e.e || now) - e.s) / 60)) : null,
    grossCents: e.st === "active" ? null : e.c, partnerCents: e.st === "active" ? null : cut(e.c),
  }));
  // Balance = everything earned so far minus what GoatCharge already paid out.
  const paidCents = partner.paidCents || 0;
  return { ok: true, name: partner.name, sharePct: share, timezone: TZ, now,
           devices, activeNow, periods, daily: dayList.map(d => daily[d]), recent,
           paidCents, balanceCents: Math.max(0, periods.all.partnerCents - paidCents),
           payoutRequest: partner.payoutRequest || null,
           stripe: { status: partner.stripeAccount ? (partner.stripeStatus || "incomplete") : "none",
                     claimedTs: partner.stripeClaim?.ts || null } };
}

// ── Stripe Connect (v6.4) ──────────────────────────────────────────────
function stripeAccountStatus(a) {
  if (!a || !a.id) return "incomplete";
  if (a.payouts_enabled && a.capabilities?.transfers === "active") return "active";
  return a.details_submitted ? "pending" : "incomplete";
}

// Re-read the account from Stripe (at most once a minute) until it is active.
async function refreshStripeStatus(env, k, partner, force = false) {
  if (!partner.stripeAccount || !env.STRIPE_SECRET_KEY) return partner;
  if (partner.stripeStatus === "active") return partner;
  if (!force && nowSec() - (partner.stripeCheckedTs || 0) < 60) return partner;
  const r = await stripeGet(env, `/accounts/${partner.stripeAccount}`);
  partner.stripeCheckedTs = nowSec();
  if (r.status < 400) partner.stripeStatus = stripeAccountStatus(r.data);
  await env.RENTALS.put(`partner:${k}`, JSON.stringify(partner));
  return partner;
}

// "Já criei conta": the partner tells us they have a Stripe account. At most
// one email per partner every 12 hours.
async function partnerStripeClaim(env, k, partner, body) {
  const email = String(body?.email || "").trim().slice(0, 120);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, error: "bad_email" };
  const prev = partner.stripeClaim;
  if (prev && nowSec() - prev.ts < 12 * 3600) return { ok: true, already: true, claimedTs: prev.ts };
  partner.stripeClaim = { ts: nowSec(), email: email || null };
  await env.RENTALS.put(`partner:${k}`, JSON.stringify(partner));
  const text = [
    `O parceiro ${partner.name} diz que já criou conta na Stripe.`,
    "",
    `Email da conta Stripe: ${email || "(não indicado)"}`,
    `Avisou em: ${lisbonTime(partner.stripeClaim.ts)}`,
    `Máquinas: ${(partner.devices || []).join(", ")}`,
    "",
    "Até a Stripe estar ligada no painel, continua a pagar presencialmente.",
  ].join("\n");
  const emailed = await sendEmail(env, PAYOUT_EMAIL_TO, `Conta Stripe criada: ${partner.name}`, text);
  await alert(env, "stripe_claim", { partner: partner.name, k, email: email || null, emailed });
  return { ok: true, emailed, claimedTs: partner.stripeClaim.ts };
}

// Create the Express account once, then hand back a fresh onboarding link.
async function partnerStripeLink(env, k, partner) {
  if (!partner.stripeAccount) {
    const a = await stripeCall(env, "/accounts", {
      type: "express", country: "PT", default_currency: "eur",
      capabilities: { transfers: { requested: "true" } },
      business_profile: { product_description: "Parceiro GOAT Charge: comissões de aluguer de powerbanks" },
      metadata: { partnerName: partner.name },
    }, "POST", `acct-${k}`);
    if (a.status >= 400 || !a.data?.id) return { ok: false, error: "stripe_account_failed", detail: a.data?.error?.message || null };
    partner.stripeAccount = a.data.id;
    partner.stripeStatus = "incomplete";
    await env.RENTALS.put(`partner:${k}`, JSON.stringify(partner));
  }
  const l = await stripeCall(env, "/account_links", {
    account: partner.stripeAccount, type: "account_onboarding",
    refresh_url: `${PANEL_URL}?stripe=refresh`, return_url: `${PANEL_URL}?stripe=done`,
  });
  if (l.status >= 400 || !l.data?.url) return { ok: false, error: "stripe_link_failed", detail: l.data?.error?.message || null };
  return { ok: true, url: l.data.url };
}

// ─── Email (Cloudflare Email Routing "send_email" binding) ───────────────
// Binding name: SEND_EMAIL. The destination must be a verified address in
// Email Routing of goatcharge.com. Without the binding we only log + alert.
const PAYOUT_EMAIL_TO   = "goatenergypartners@gmail.com";
const PAYOUT_AUTO_MAX_CENTS = 50000;   // automatic Stripe transfers up to 500€; above that, manual
const PANEL_URL = "https://goatcharge.com/painel";
const PAYOUT_EMAIL_FROM = "painel@goatcharge.com";
const ALERT_EMAIL_TO    = "goatenergypartners@gmail.com";
const b64utf8 = (str) => btoa(String.fromCharCode(...new TextEncoder().encode(str)));
async function sendEmail(env, to, subject, text) {
  if (!env.SEND_EMAIL) { console.log("sendEmail: no SEND_EMAIL binding →", subject); return false; }
  const raw = [
    `From: GoatCharge Painel <${PAYOUT_EMAIL_FROM}>`,
    `To: ${to}`,
    `Subject: =?UTF-8?B?${b64utf8(subject)}?=`,
    `Message-ID: <${crypto.randomUUID()}@goatcharge.com>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64utf8(text).replace(/.{1,76}/g, "$&\r\n"),
  ].join("\r\n");
  // New Cloudflare Email Service API: send({ from, to, subject, text }).
  try {
    const res = await env.SEND_EMAIL.send({ from: PAYOUT_EMAIL_FROM, to, subject, text });
    console.log("sendEmail (object) →", to, JSON.stringify(res ?? null));
    sendEmail.last = { api: "object", result: res ?? null };
    return true;
  } catch (e) {
    console.log("sendEmail (object) failed →", String(e.message || e));
    sendEmail.last = { api: "object", error: String(e.message || e) };
  }
  // Older Email Routing API: send(new EmailMessage(from, to, rawMime)).
  try {
    const EmailMessage = env.__EmailMessage || (await import("cloudflare:email")).EmailMessage;
    const res = await env.SEND_EMAIL.send(new EmailMessage(PAYOUT_EMAIL_FROM, to, raw));
    sendEmail.last = { api: "raw", result: res ?? null, objectError: sendEmail.last?.error };
    return true;
  } catch (e) {
    console.log("sendEmail (raw) failed →", String(e.message || e));
    sendEmail.last = { api: "raw", error: String(e.message || e), objectError: sendEmail.last?.error };
    return false;
  }
}
const eurTxt = (c) => (c / 100).toFixed(2).replace(".", ",") + " €";
const lisbonTime = (ts) => new Date(ts * 1000).toLocaleString("pt-PT", { timeZone: TZ });

// ─── Partner access: private link + 6-digit PIN ──────────────────────────
// The PIN is sent in the X-Pin header. 10 wrong tries → locked 15 min.
const PIN_MAX_TRIES = 10;
const newPin = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
async function partnerAuth(env, url, req) {
  const k = url.searchParams.get("k") || "";
  const partner = /^[A-Za-z0-9]{16,64}$/.test(k) ? await env.RENTALS.get(`partner:${k}`, "json") : null;
  if (!partner) return { res: json({ ok: false, error: "invalid_link" }, 404) };
  if (!partner.pin) return { k, partner };            // old link without PIN: still open
  const failKey = `pinfail:${k}`;
  const fails = Number(await env.RENTALS.get(failKey)) || 0;
  if (fails >= PIN_MAX_TRIES) return { res: json({ ok: false, error: "pin_locked" }, 429) };
  const pin = req.headers.get("x-pin") || "";
  if (!pin) return { res: json({ ok: false, error: "pin_required" }, 401) };
  if (pin !== partner.pin) {
    await env.RENTALS.put(failKey, String(fails + 1), { expirationTtl: 900 });
    return { res: json({ ok: false, error: "pin_wrong", triesLeft: PIN_MAX_TRIES - fails - 1 }, 401) };
  }
  if (fails) await env.RENTALS.delete(failKey);
  return { k, partner };
}

// Partner asks to be paid. One open request at a time; you close it with
// POST /admin/partner/paid once the money is sent.
async function requestPayout(env, k, partner) {
  if (partner.payoutRequest) return { ok: true, already: true, payoutRequest: partner.payoutRequest };
  const d = await partnerData(env, partner);
  if (d.balanceCents <= 0) return { ok: false, error: "no_balance" };
  // v6.4: active Stripe account → pay now with a transfer.
  let autoError = null;
  if (partner.stripeAccount && partner.stripeStatus === "active" && env.STRIPE_SECRET_KEY) {
    if (d.balanceCents > PAYOUT_AUTO_MAX_CENTS) autoError = "above_auto_limit";
    else {
      const cents = d.balanceCents;
      const t = await stripeCall(env, "/transfers", {
        amount: cents, currency: "eur", destination: partner.stripeAccount,
        description: `GOAT Charge — comissões ${partner.name}`,
        metadata: { partner: partner.name },
      }, "POST", `payout-${k}-${partner.paidCents || 0}-${cents}`);
      if (t.status < 400 && t.data?.id) {
        partner.paidCents = (partner.paidCents || 0) + cents;
        partner.payouts = [...(partner.payouts || []), { ts: nowSec(), cents, transferId: t.data.id }];
        partner.payoutRequest = null;
        await env.RENTALS.put(`partner:${k}`, JSON.stringify(partner));
        await sendEmail(env, PAYOUT_EMAIL_TO, `Pagamento automático: ${partner.name} — ${eurTxt(cents)}`,
          `Foi transferido ${eurTxt(cents)} para a conta Stripe de ${partner.name} (${t.data.id}).`);
        await alert(env, "payout_auto", { partner: partner.name, k, cents, transferId: t.data.id });
        return { ok: true, paid: true, cents, paidCents: partner.paidCents };
      }
      autoError = t.data?.error?.code || t.data?.error?.message || "transfer_failed";
    }
  }
  const req = { ts: nowSec(), cents: d.balanceCents };
  partner.payoutRequest = req;
  await env.RENTALS.put(`partner:${k}`, JSON.stringify(partner));
  const subject = `Pedido de saldo: ${partner.name} — ${eurTxt(req.cents)}`;
  const text = [
    `O parceiro ${partner.name} pediu o pagamento do saldo.`,
    "",
    `Valor pedido: ${eurTxt(req.cents)}`,
    `Pedido em: ${lisbonTime(req.ts)}`,
    `Máquinas: ${(partner.devices || []).join(", ")}`,
    `Parte do parceiro: ${partner.sharePct}%`,
    `Total ganho até hoje: ${eurTxt(d.periods.all.partnerCents)}`,
    `Já pago antes: ${eurTxt(d.paidCents)}`,
    "",
    ...(autoError ? [`Transferência automática Stripe falhou: ${autoError}. Paga à mão.`] : []),
    `Painel: https://goatcharge.com/painel?k=${k}`,
    "",
    "Depois de pagares, marca como pago (PowerShell):",
    `Invoke-RestMethod -Method Post "https://worker.goatcharge.com/admin/partner/paid?t=SEU_TOKEN" -ContentType "application/json" -Body '{"k":"${k}","cents":${req.cents}}'`,
  ].join("\n");
  const emailed = await sendEmail(env, PAYOUT_EMAIL_TO, subject, text);
  await alert(env, "payout_request", { partner: partner.name, k, cents: req.cents, emailed });
  return { ok: true, emailed, payoutRequest: req };
}

// Create an off-session PaymentIntent for one billed hour.
// idemKey: same key = Stripe creates the charge only once, even if the cron and
// a Bajie event both try to bill the same hour at the same moment.
async function chargeOffSession(env, rental, amount, label, idemKey = null) {
  // Absolute safety net: total taken from a rental can never exceed 20€.
  amount = Math.min(amount, DAILY_MAX_CENTS - (rental.chargedCents || 0) - (rental.holdOpen ? (rental.holdCents || 0) : 0));
  if (amount <= 0) { console.log("charge skipped (20€ cap) →", rental.orderId); return { ok: false, capped: true }; }
  // A declined attempt is cached by Stripe under its key, so each retry after a
  // failure gets a new key (failCount), while concurrent duplicates share one.
  const key = idemKey ? `${idemKey}-a${rental.failCount || 0}` : null;
  const pi = await stripeCall(env, "/payment_intents", {
    amount, currency: "eur", customer: rental.customerId, payment_method: rental.paymentMethodId,
    off_session: "true", confirm: "true",
    description: `GoatCharge ${label} · ${rental.deviceId}`, statement_descriptor_suffix: "GOATCHARGE",
    metadata: { parentOrderId: rental.orderId, deviceId: rental.deviceId || "", tradeNo: rental.tradeNo || "", extraCharge: "1" },
  }, "POST", key);
  const ok = pi.status < 400 && pi.data?.status === "succeeded";
  if (ok && rental.lastPi === pi.data.id) {
    // Same PI returned by the idempotency key → already counted, don't add twice.
    return { ok: true, duplicate: true };
  }
  if (ok) {
    rental.chargedCents += amount;
    rental.lastChargeTs = Math.floor(Date.now() / 1000);
    rental.lastPi = pi.data.id;
    rental.lastFailTs = null;
    rental.extraPis = [...(rental.extraPis || []), pi.data.id];
    logEvent(rental, "extra_charge_ok", { label, amount, piId: pi.data.id });
  } else {
    logEvent(rental, "extra_charge_failed", { label, amount, piId: pi.data?.id || null, reason: pi.data?.error?.decline_code || pi.data?.error?.code || pi.data?.status || "unknown" });
    rental.lastFailTs = Math.floor(Date.now() / 1000);
    rental.failCount = (rental.failCount || 0) + 1;
    rental.lastFailReason = pi.data?.error?.decline_code || pi.data?.error?.code || pi.data?.status || "unknown";
    await alert(env, "charge_failed", { orderId: rental.orderId, label, amount, reason: rental.lastFailReason });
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

// Every Bajie order made for this rental (first try + retries).
const tradeNosOf = (r) => [...new Set([...(r.tries || []).map(t => t.tradeNo), r.tradeNo].filter(Boolean))];

async function rentOrder(env, orderId, deviceId, origin = WORKER_ORIGIN) {
  const k  = await callbackToken(env, orderId);
  const cb = `${origin}/webhook/bajie-rent?orderId=${encodeURIComponent(orderId)}&k=${k}`;
  const qs = `deviceId=${encodeURIComponent(deviceId)}&callbackURL=${encodeURIComponent(cb)}`;
  return await bajieCall(env, `/rent/order/create?${qs}`, { method: "POST" });
}

// Did a powerbank actually come out for this rental? Checks every try.
// If an earlier try ejected late, that's the order the customer holds.
async function confirmBorrow(env, r) {
  const borrowed = [];
  for (const t of tradeNosOf(r)) {
    const d = await orderDetail(env, t);
    if (d?.borrowTime) borrowed.push(t);
  }
  if (!borrowed.length) return false;
  let changed = false;
  if (!r.borrowConfirmed) { r.borrowConfirmed = true; changed = true; }
  if (!borrowed.includes(r.tradeNo)) { r.tradeNo = borrowed[0]; changed = true; }
  if (borrowed.length > 1 && !r.alertedDouble) {
    r.alertedDouble = true; changed = true;
    await alert(env, "double_eject", { orderId: r.orderId, deviceId: r.deviceId, tradeNos: borrowed });
  }
  if (changed) await saveRental(env, r);
  return true;
}

// Called while the customer waits (app polling). After 30 s without the
// powerbank leaving, ask the machine once more. Money is untouched: it's
// still one hold, captured only for the time actually used.
async function maybeRetryEject(env, r) {
  if (r.borrowConfirmed || !r.deviceId || !r.tradeNo) return;
  const tries = r.tries?.length ? r.tries : [{ tradeNo: r.tradeNo, ts: r.startTs }];
  const last = tries[tries.length - 1];
  // Ask Bajie at most every 10 s (the app polls more often than that).
  if (nowSec() - (r.lastCheckTs || 0) >= 10 || nowSec() - last.ts >= EJECT_RETRY_AFTER_SEC) {
    r.lastCheckTs = nowSec();
    if (await confirmBorrow(env, r)) return;
    await saveRental(env, r);
  }
  if (nowSec() - last.ts < EJECT_RETRY_AFTER_SEC) return;
  if (tries.length >= EJECT_MAX_TRIES) return;               // the cron fails it at 10 min
  const lock = `retry:${r.orderId}`;
  if (await env.RENTALS.get(lock)) return;                   // another poll is already on it
  await env.RENTALS.put(lock, "1", { expirationTtl: 60 });
  const res = await rentOrder(env, r.orderId, r.deviceId, r.cbOrigin || WORKER_ORIGIN);
  const code = res.data?.code;
  const tradeNo = res.data?.data?.tradeNo || null;
  console.log("eject retry →", r.orderId, res.status, JSON.stringify(res.data));
  r.tries = [...tries, { tradeNo, ts: nowSec(), code: code ?? res.status }];
  if ((code === 0 || code === "0") && tradeNo) r.tradeNo = tradeNo;
  r.ejectRetried = true;
  logEvent(r, "eject_retry", { tradeNo, bajieCode: code ?? res.status });
  await saveRental(env, r);
  await alert(env, "eject_retry", { orderId: r.orderId, deviceId: r.deviceId, firstTradeNo: last.tradeNo, newTradeNo: tradeNo, bajieCode: code ?? null });
}

async function savePending(env, rec) {
  await env.RENTALS.put(`pending:${rec.orderId}`, JSON.stringify(rec));
}
async function listPending(env) {
  const out = [];
  for (const k of await listKeys(env, "pending:")) { const v = await env.RENTALS.get(k.name, "json"); if (v) out.push(v); }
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
  // v5.3: DON'T charge now. The 5€ stays reserved on the card (hold) and we
  // only capture the time actually used when the powerbank comes back.
  const holdCents = pi.amount_capturable || pi.amount || DEPOSIT_CENTS;
  await saveRental(env, {
    orderId, piId: pi.id, customerId: pi.customer, paymentMethodId: pi.payment_method,
    deviceId: pi.metadata?.deviceId || null, tradeNo: tradeNo || null,
    startTs, lastChargeTs: startTs, chargedCents: 0, depositCents: holdCents, currency: "eur",
    holdOpen: true, holdCents,
    tries: tradeNo ? [{ tradeNo, ts: nowTs }] : [], borrowConfirmed: !!bt,
    events: [{ t: nowTs, type: "started", piId: pi.id, holdCents, tradeNo: tradeNo || null, borrowTime: borrowTime || null }],
  });
  try { await devlogPut(env, pi.metadata?.deviceId, orderId, { st: "active", s: startTs, e: null, c: 0, lost: false }); }
  catch (e) { console.log("devlog write failed →", orderId, String(e)); }
  await env.RENTALS.delete(`pending:${orderId}`);
  if (tradeNo) await tagPI(env, pi.id, { tradeNo });
  console.log("Rental started →", orderId, tradeNo);
}

// Add keys to a PaymentIntent's metadata (Stripe merges, other keys stay),
// so from the Stripe dashboard you can find the Bajie order.
async function tagPI(env, piId, md) {
  if (!piId) return;
  const r = await stripeCall(env, `/payment_intents/${piId}`, { metadata: md });
  if (r.status >= 400) console.log("tagPI failed →", piId, r.status);
}

// The powerbank never left the machine → give all the money back.
// `reason` is shown to the customer by GET /rental/:orderId.
async function failRental(env, orderId, reason = "eject_failed", piObj = null, extra = {}) {
  // Already closed (ended or failed) → never refund twice / refund a finished rental.
  if (env.RENTALS && await env.RENTALS.get(`history:${orderId}`)) { console.log("failRental skipped, already closed →", orderId); return; }
  const r = env.RENTALS ? await loadRental(env, orderId) : null;
  const pi = piObj?.id ? piObj : (r?.piId ? (await stripeGet(env, `/payment_intents/${r.piId}`)).data : await findPIByOrderId(env, orderId));
  let refundOk = true;
  if (pi && pi.status === "requires_capture") {
    const c = await stripeCall(env, `/payment_intents/${pi.id}/cancel`, {});
    refundOk = c.status < 400;
  } else if (pi && pi.status === "succeeded") {
    // Idempotency key: never two full refunds for the same order.
    const rf = await stripeCall(env, "/refunds", { payment_intent: pi.id }, "POST", `fail-${orderId}`);
    refundOk = rf.status < 400 || rf.data?.error?.code === "charge_already_refunded";
  }
  if (!refundOk) await alert(env, "fail_refund_failed", { orderId, piId: pi?.id });
  if (env.RENTALS) {
    await saveHistory(env, {
      orderId, status: "failed", reason, deviceId: r?.deviceId || pi?.metadata?.deviceId || null,
      tradeNo: r?.tradeNo || null, startTs: r?.startTs || null, endTs: nowSec(),
      priceCents: 0, chargedCents: refundOk ? 0 : (r?.chargedCents || 0), refundOk, ...extra,
      piId: pi?.id || r?.piId || null, piStatusBefore: pi?.status || null,
      events: [...(r?.events || []), { t: nowSec(), type: "failed", reason, refundOk }].slice(-EVENTS_MAX),
    });
    await deleteRental(env, orderId);
    await env.RENTALS.delete(`pending:${orderId}`);
  }
  console.log("Rental failed / money released →", orderId, reason);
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
  let taken = 0;
  if (amt > 0) {
    const cap = await stripeCall(env, `/payment_intents/${r.piId}/capture`, { amount_to_capture: amt });
    ok = cap.status < 400;
    console.log("capture hold →", r.orderId, amt, ok ? "OK" : "FAIL", cap.data?.error?.code || "");
    if (ok) { taken = amt; logEvent(r, "hold_captured", { amount: amt }); }
    else {
      // v6.0: the capture may already have happened (other worker running the
      // same return, or a timeout / crash after Stripe captured). Ask Stripe
      // what is really on this PaymentIntent instead of assuming 0, otherwise
      // we would bill the customer a second time off-session.
      const pi = (await stripeGet(env, `/payment_intents/${r.piId}`)).data || {};
      if (pi.status === "succeeded") {
        taken = Number(pi.amount_received ?? pi.captured ?? amt) || 0;
        logEvent(r, "hold_captured_earlier", { amount: taken });
        console.log("capture already done at Stripe →", r.orderId, taken);
      } else if (pi.status === "requires_capture") {
        // Really not captured (Stripe down?). Keep the hold open: a later run retries.
        await alert(env, "capture_failed", { orderId: r.orderId, piId: r.piId, amount: amt, error: cap.data?.error?.code || cap.status });
        return { taken: 0, retry: true };
      } else {
        // canceled / expired hold: nothing captured, the rest goes off-session.
        console.log("hold not capturable →", r.orderId, pi.status);
      }
    }
  } else {
    // v6.1: check the cancel. If the hold is still there, keep the rental
    // open so the cron tries again (and tell a human once).
    const c = await stripeCall(env, `/payment_intents/${r.piId}/cancel`, {});
    if (c.status >= 400) {
      const pi = (await stripeGet(env, `/payment_intents/${r.piId}`)).data || {};
      if (pi.status === "requires_capture" || !pi.status) {
        if (!r.alertedCancelFail) {
          r.alertedCancelFail = true; logEvent(r, "hold_cancel_failed", { error: c.data?.error?.code || c.status });
          await saveRental(env, r);
          await alert(env, "hold_cancel_failed", { orderId: r.orderId, piId: r.piId, error: c.data?.error?.code || c.status });
        }
        return { taken: 0, retry: true };
      }
    }
    logEvent(r, "hold_released");
  }
  r.holdOpen = false;
  // Absolute value, not "+=": the hold is the first money taken for a rental.
  r.chargedCents = Math.max(r.chargedCents || 0, taken);
  await saveRental(env, r);
  return { taken };
}

// Price: 1€ per started 30 min, hard cap of 20€ per rental (never more, any duration).
function rentalPrice(startTs, endTs) {
  const blocks = Math.max(1, Math.ceil((endTs - startTs) / BLOCK_SEC));
  return Math.min(blocks * RATE_CENTS_PER_BLOCK, DAILY_MAX_CENTS);
}

// What the customer pays for a rental that ran from startTs to endTs.
function finalPrice(startTs, endTs) {
  if (endTs - startTs <= FREE_SECONDS) return 0;
  if (promoAt(startTs)) return PROMO_PRICE_CENTS;
  return rentalPrice(startTs, endTs);
}

async function endRental(env, orderId, info = {}) {
  if (!env.RENTALS) return;
  // Already closed somewhere else → never bill it again.
  if (await env.RENTALS.get(`history:${orderId}`)) { console.log("endRental skipped, already closed →", orderId); return; }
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
  // Lost (not returned in 6 days): 20€ cap, or the 10€ guarantee in the promo.
  const lostDue = promoAt(r.startTs) ? (r.depositCents || PROMO_DEPOSIT_CENTS) : DAILY_MAX_CENTS;
  const due = info.lost ? lostDue : finalPrice(r.startTs, endTs);
  console.log("endRental →", orderId, "raw returnTime:", info.returnTime, "minutes:", Math.round((endTs - r.startTs) / 60), "due:", due, "charged:", r.chargedCents);
  // Take what's due from the hold (the rest of the hold is released), then
  // bill any remainder above 5€ off-session.
  if (r.holdOpen) {
    const hold = r.holdCents || 0;
    const cap = await captureHold(env, r, due);
    if (cap.retry) { await env.RENTALS.delete(lockKey); return; }   // Stripe down: the cron retries
    r.refundCents = Math.max(0, hold - cap.taken);   // released, shown to the customer
  }
  // Paid more than due (e.g. 5€ deposit, 1h used) → refund the difference.
  if (r.chargedCents > due && r.piId) {
    const diff = Math.min(r.chargedCents - due, r.depositCents || DEPOSIT_CENTS);
    // Idempotency key: Stripe creates only ONE refund per rental, even if called twice.
    const rf = await stripeCall(env, "/refunds", { payment_intent: r.piId, amount: diff, reason: "requested_by_customer" }, "POST", `refund-${orderId}`);
    const ok = rf.status < 400;
    console.log("refund →", orderId, diff, ok ? "OK" : "FAIL", rf.data?.error?.code || "");
    if (ok) { r.chargedCents -= diff; r.refundCents = (r.refundCents || 0) + diff; }
    else await alert(env, "refund_failed", { orderId, piId: r.piId, amount: diff, error: rf.data?.error?.code || rf.status });
  }
  if (r.chargedCents < due && r.customerId && r.paymentMethodId) {
    await chargeOffSession(env, r, due - r.chargedCents, "final", `final-${orderId}`);
  }
  const unpaid = Math.max(0, due - r.chargedCents);
  if (unpaid > 0) await alert(env, "unpaid_balance", { orderId, unpaidCents: unpaid });
  await saveHistory(env, {
    orderId, status: "ended", lost: !!info.lost, deviceId: r.deviceId, tradeNo: r.tradeNo || info.tradeNo || null,
    startTs: r.startTs, endTs, priceCents: due, chargedCents: r.chargedCents,
    depositCents: r.depositCents || DEPOSIT_CENTS, refundCents: r.refundCents || 0, unpaidCents: unpaid,
    bajieOrderAmount: info.orderAmount ?? null, returnCabinet: info.returnCabinnetId || null,
    piId: r.piId || null, extraPis: r.extraPis || [],
    events: [...(r.events || []), { t: nowSec(), type: info.lost ? "closed_lost" : "returned", endTs, due, charged: r.chargedCents, unpaid }].slice(-EVENTS_MAX),
  });
  await tagPI(env, r.piId, { returnedAt: new Date(endTs * 1000).toISOString(), totalChargedCents: String(r.chargedCents), tradeNo: r.tradeNo || "" });
  await deleteRental(env, orderId);
  console.log("Rental ended →", orderId, "charged:", r.chargedCents);
}

// v6.0: Stripe webhook → ask the machine to eject (runs in the background).
async function ejectAfterPayment(env, orderId, md, pi, origin) {
  const r = await rentOrder(env, orderId, md.deviceId, origin);
  console.log("Bajie rent →", orderId, r.status, JSON.stringify(r.data));
  const code = r.data?.code;
  const tradeNo = r.data?.data?.tradeNo || null;
  if (code === 0 || code === "0") {
    // Bajie accepted → start the clock (nothing is charged yet).
    await savePending(env, { orderId, deviceId: md.deviceId, tradeNo, createdTs: nowSec() });
    await startRental(env, orderId, tradeNo, null, pi);
  } else if (r.status < 500 && code != null) {
    // Clear "no" from Bajie (offline, no battery, slot error…) → hold cancelled.
    await failRental(env, orderId, "eject_failed", pi, { bajieCode: code, bajieMsg: r.data?.msg || null });
  } else {
    // Timeout / Bajie down: we DON'T know if the powerbank came out.
    // Keep it pending; the callback or the cron (max 15 min) decides.
    await alert(env, "eject_no_answer", { orderId, deviceId: md.deviceId, httpStatus: r.status });
  }
}

// ─── Stripe webhook signature verification ────────────────────────────────

async function verifyStripeSig(rawBody, sigHeader, secret) {
  // No secret configured = refuse everything (before, it accepted ANY request,
  // so anyone could fake a "paid" event and get a powerbank).
  if (!secret || !sigHeader) return false;
  let t = null; const v1 = [];
  for (const part of sigHeader.split(",")) {
    const [k, v] = part.split("=");
    if (k === "t") t = v;
    if (k === "v1") v1.push(v);
  }
  if (!t || !v1.length) return false;
  // Reject old events (replays). Stripe's own tolerance is 5 minutes.
  if (Math.abs(nowSec() - Number(t)) > 300) return false;
  const hex = await hmacHex(secret, `${t}.${rawBody}`);
  return v1.includes(hex);
}

// ─── Cron handler ─────────────────────────────────────────────────────────

async function tick(env) {
  if (!env.RENTALS) { console.log("no RENTALS KV bound"); return; }
  // v6.1: oldest first, so if a run is cut short the oldest rentals are never starved.
  const rentals = (await listRentals(env)).sort((a, b) => (a.startTs || 0) - (b.startTs || 0));
  const now = nowSec();
  const summary = { active: rentals.length, started: 0, ended: 0, charged: 0, failed: 0, errors: 0 };
  // v6.1: one bad record must never stop the others. Each item gets its own
  // try/catch; the error is logged and alerted (once per item per hour).
  const guard = async (orderId, fn) => {
    try { await fn(); }
    catch (e) {
      summary.errors++;
      console.error("tick item failed →", orderId, String(e && e.stack || e));
      try {
        const k = `tickerr:${orderId}`;
        if (!(await env.RENTALS.get(k))) {
          await env.RENTALS.put(k, "1", { expirationTtl: 3600 });
          await alert(env, "tick_item_error", { orderId, error: String(e && e.message || e).slice(0, 300) });
        }
      } catch (_) {}
    }
  };

  // Orders where the eject answer from Bajie was lost (timeout) or not confirmed yet.
  for (const pnd of await listPending(env)) await guard(pnd.orderId, async () => {
    if (await loadRental(env, pnd.orderId)) { await env.RENTALS.delete(`pending:${pnd.orderId}`); return; }
    const d = pnd.tradeNo ? await orderDetail(env, pnd.tradeNo) : null;
    if (d?.borrowTime) { await startRental(env, pnd.orderId, pnd.tradeNo, d.borrowTime); summary.started++; return; }
    // Nothing confirmed after 15 min → give the money back and tell a human to check the machine.
    if (now - pnd.createdTs > 900) {
      await alert(env, "eject_unconfirmed", { orderId: pnd.orderId, tradeNo: pnd.tradeNo || null, deviceId: pnd.deviceId || null });
      await failRental(env, pnd.orderId, "eject_timeout");
    }
  });

  for (const r of rentals) await guard(r.orderId, async () => {
    // Never bill without confirming with Bajie that the powerbank is still out.
    if (!r.tradeNo) {
      console.log("no tradeNo, skip billing →", r.orderId);
      if (now - r.startTs > 3600 && !r.alertedNoTrade) {
        r.alertedNoTrade = true; await saveRental(env, r);
        await alert(env, "rental_without_tradeNo", { orderId: r.orderId, deviceId: r.deviceId });
      }
      return;
    }
    // Retried rental: make sure we follow the order the customer actually holds.
    if (!r.borrowConfirmed && tradeNosOf(r).length > 1) await confirmBorrow(env, r);
    const d = await orderDetail(env, r.tradeNo);
    if (!d) { console.log("Bajie unreachable, skip billing →", r.orderId); return; }
    if (d.returnTime) { await endRental(env, r.orderId, d); summary.ended++; return; }
    // Powerbank never left the cabinet (on any try) → cancel and refund.
    if (!d.borrowTime && now - r.startTs > 600) {
      if (tradeNosOf(r).length > 1 && await confirmBorrow(env, r)) return;  // an earlier try ejected late
      await failRental(env, r.orderId, "not_taken"); summary.ended++; return;
    }
    if (d.borrowTime && !r.borrowConfirmed) { r.borrowConfirmed = true; await saveRental(env, r); }
    // Not returned after 6 days (the card hold expires at 7): charge the 20€
    // cap and close the rental, flagged as lost.
    if (now - r.startTs > LOST_AFTER_SEC) {
      await alert(env, "powerbank_lost", { orderId: r.orderId, deviceId: r.deviceId, tradeNo: r.tradeNo });
      await endRental(env, r.orderId, { lost: true });
      summary.ended++;
      return;
    }
    // Still out after 2 days → tell a human (probably lost/stolen).
    if (now - r.startTs > 2 * 86400 && !r.alertedLost) {
      r.alertedLost = true; await saveRental(env, r);
      await alert(env, "powerbank_maybe_lost", { orderId: r.orderId, deviceId: r.deviceId, tradeNo: r.tradeNo });
    }
    // v5.3: no hourly charges. Everything is settled once, at return.
  });
  try { summary.orphans = await reconcileHolds(env); } catch (e) { console.log("reconcile failed →", String(e)); }
  console.log("cron tick →", JSON.stringify(summary));
}

// v6.0: a card hold that exists at Stripe but that we know nothing about
// (the Stripe webhook never reached us, or failed) would keep the customer's
// money blocked for 7 days with no powerbank. After 20 min, cancel it.
const ORPHAN_AFTER_SEC = 20 * 60;
async function reconcileHolds(env) {
  const before = nowSec() - ORPHAN_AFTER_SEC;
  const q = encodeURIComponent(`status:'requires_capture' AND created<${before}`);
  const r = await stripeGet(env, `/payment_intents/search?query=${q}&limit=100`);
  let n = 0;
  for (const pi of r.data?.data || []) {
    const orderId = pi.metadata?.orderId;
    if (!orderId || pi.metadata?.extraCharge) continue;
    if (await loadRental(env, orderId)) continue;                       // active rental
    if (await env.RENTALS.get(`pending:${orderId}`)) continue;          // eject being resolved
    const h = await env.RENTALS.get(`history:${orderId}`, "json");
    if (h && h.status === "ended") {                                    // ended but hold not captured
      await alert(env, "orphan_hold", { orderId, piId: pi.id, note: "rental ended but the hold is still open" });
      continue;
    }
    // No record (webhook lost) or failed rental whose cancel didn't go through.
    const c = await stripeCall(env, `/payment_intents/${pi.id}/cancel`, {});
    if (c.status >= 400) { await alert(env, "orphan_hold_cancel_failed", { orderId, piId: pi.id, error: c.data?.error?.code || c.status }); continue; }
    if (!h) {
      await env.RENTALS.put(`eject:${orderId}`, "1", { expirationTtl: 7 * 86400 });
      await saveHistory(env, { orderId, status: "failed", reason: "payment_not_processed", deviceId: pi.metadata?.deviceId || null,
        tradeNo: null, startTs: null, endTs: nowSec(), priceCents: 0, chargedCents: 0, refundOk: true, piId: pi.id });
      await alert(env, "orphan_hold", { orderId, piId: pi.id, deviceId: pi.metadata?.deviceId || null, note: "hold cancelled: Stripe webhook never processed" });
    }
    n++;
  }
  return n;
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
      return json({ ok: true, name: "goatcharge-api", version: "6.4" });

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
          TURNSTILE_SECRET:      !!env.TURNSTILE_SECRET,
          BAJIE_PUSH_TOKEN:      !!env.BAJIE_PUSH_TOKEN,
          RENTALS_KV:            !!env.RENTALS,
          SEND_EMAIL:            !!env.SEND_EMAIL,
        },
        pricing: {
          deposit_cents:         DEPOSIT_CENTS,
          version:               "6.4",
          rate_cents_per_30min:  RATE_CENTS_PER_BLOCK,
          daily_cap_cents:       DAILY_MAX_CENTS,
          free_seconds:          FREE_SECONDS,
          promo_until:           PROMO_UNTIL ? new Date(PROMO_UNTIL * 1000).toISOString() : null,
          promo_active:          promoAt(nowSec()),
          deposit_now_cents:     depositNow(),
        },
      });

    // ── POST /lead — contact form on goatcharge.com (venues, franchise) ──
    // Saved in KV for a year and emailed. Honeypot field "website" and a
    // per-IP limit keep bots out; no Stripe / Bajie involved.
    if (p === "/lead" && req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      if (b.website) return json({ ok: true });
      const one = (v, n) => String(v || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, n);
      const lead = {
        type: one(b.type, 20) || "espaco", name: one(b.name, 80), business: one(b.business, 120),
        city: one(b.city, 80), phone: one(b.phone, 40), email: one(b.email, 120),
        message: String(b.message || "").trim().slice(0, 1500), page: one(b.page, 200), lang: one(b.lang, 5),
      };
      if (!lead.name || (!lead.phone && !lead.email)) return json({ error: "missing_contact" }, 400);
      if (lead.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) return json({ error: "bad_email" }, 400);
      const ip = req.headers.get("cf-connecting-ip") || "";
      if (ip && !(await rateLimitOk(env, `lead:${ip}`, LEAD_RL_MAX, LEAD_RL_WINDOW)))
        return json({ error: "too_many_requests" }, 429);
      const ts = nowSec();
      const id = `lead:${ts}:${Math.random().toString(36).slice(2, 8)}`;
      if (env.RENTALS) await env.RENTALS.put(id, JSON.stringify({ ...lead, ts }), { expirationTtl: 365 * 86400 });
      const kind = { espaco: "Espaço", franchising: "Franchising", marca: "Marca própria" }[lead.type] || lead.type;
      const text = [
        `Novo contacto pelo site (${kind})`, "",
        `Nome: ${lead.name}`, `Negócio: ${lead.business || "-"}`, `Cidade: ${lead.city || "-"}`,
        `Telefone: ${lead.phone || "-"}`, `Email: ${lead.email || "-"}`, "",
        lead.message ? `Mensagem:\n${lead.message}\n` : "",
        `Página: ${lead.page || "-"}`, `Data: ${new Date(ts * 1000).toISOString()}`,
      ].join("\n");
      const emailed = await sendEmail(env, PAYOUT_EMAIL_TO, `Novo contacto (${kind}): ${lead.business || lead.name}`, text);
      return json({ ok: true, emailed });
    }

    const needsBajie  = p.startsWith("/cabinet/") || p === "/checkout" ||
                        p.startsWith("/order/")  || p === "/webhook/bajie" ||
                        p.startsWith("/admin/bajie");
    const needsStripe = p === "/checkout" || p === "/webhook/stripe" ||
                        p === "/webhook/bajie" || p === "/webhook/bajie-rent" ||
                        p === "/admin/capture" || p === "/admin/tick" ||
                        p === "/admin/rental/end";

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

      // ── GET /partner?k=TOKEN — partner dashboard data (read-only) ────
      if (p === "/partner" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const a = await partnerAuth(env, url, req);
        if (a.res) return a.res;
        const partner = await refreshStripeStatus(env, a.k, a.partner, url.searchParams.get("stripe") === "done");
        const r = json(await partnerData(env, partner));
        r.headers.set("Cache-Control", "no-store");
        return r;
      }

      // ── POST /partner/payout?k=TOKEN — partner asks to be paid ───────
      if (p === "/partner/payout" && req.method === "POST") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const a = await partnerAuth(env, url, req);
        if (a.res) return a.res;
        const out = await requestPayout(env, a.k, a.partner);
        return json(out, out.ok ? 200 : 400);
      }

      // ── POST /partner/stripe?k=TOKEN — Stripe Connect onboarding link ─
      if (p === "/partner/stripe" && req.method === "POST") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        if (!env.STRIPE_SECRET_KEY) return json({ error: "Stripe key not set. See /status." }, 503);
        const a = await partnerAuth(env, url, req);
        if (a.res) return a.res;
        const out = await partnerStripeLink(env, a.k, a.partner);
        if (!out.ok) await alert(env, "stripe_connect_error", { partner: a.partner.name, error: out.error, detail: out.detail });
        return json(out, out.ok ? 200 : 502);
      }

      // ── POST /partner/stripe-claim?k=TOKEN — "Já criei conta" ─────────
      if (p === "/partner/stripe-claim" && req.method === "POST") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const a = await partnerAuth(env, url, req);
        if (a.res) return a.res;
        const out = await partnerStripeClaim(env, a.k, a.partner, await req.json().catch(() => ({})));
        return json(out, out.ok ? 200 : 400);
      }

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

      // ── GET /rental/:orderId ─────────────────────────────────────────
      // Public, read-only status for the app (orderId is a random secret).
      // state: waiting_payment | ejecting | active | ended | failed
      if ((m = p.match(/^\/rental\/([A-Za-z0-9-]{10,80})$/)) && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const orderId = m[1].toUpperCase();
        const base = { ok: true, orderId, serverTs: nowSec(), rateCents: RATE_CENTS_PER_BLOCK, blockSec: BLOCK_SEC, depositCents: DEPOSIT_CENTS, capCents: DAILY_MAX_CENTS };
        const h = await env.RENTALS.get(`history:${orderId}`, "json");
        if (h) return json({ ...base, state: h.status === "failed" ? "failed" : "ended",
          reason: h.reason || null, startTs: h.startTs, endTs: h.endTs, priceCents: h.priceCents,
          chargedCents: h.chargedCents, refundCents: h.refundCents || 0, unpaidCents: h.unpaidCents || 0,
          deviceId: h.deviceId, returnCabinet: h.returnCabinet || null,
          depositCents: h.depositCents || DEPOSIT_CENTS });
        const r = await loadRental(env, orderId);
        if (r && !r.borrowConfirmed && env.BAJIE_ACCOUNT) {
          try { await maybeRetryEject(env, r); } catch (e) { console.log("retry check failed →", orderId, String(e)); }
        }
        if (r) return json({ ...base, state: "active", startTs: r.startTs, deviceId: r.deviceId,
          ejectConfirmed: !!r.borrowConfirmed, ejectRetried: !!r.ejectRetried,
          priceCents: finalPrice(r.startTs, nowSec()), chargedCents: coveredCents(r),
          depositCents: r.depositCents || DEPOSIT_CENTS, promo: promoAt(r.startTs),
          paymentProblem: !!r.lastFailTs });
        const pnd = await env.RENTALS.get(`pending:${orderId}`, "json");
        if (pnd) return json({ ...base, state: "ejecting", sinceTs: pnd.createdTs, deviceId: pnd.deviceId });
        return json({ ...base, state: "waiting_payment" });
      }

      // ── POST /checkout ───────────────────────────────────────────────
      // Creates: Customer + PaymentIntent (5€ hold, manual capture,
      // setup_future_usage='off_session' so we can bill the card later).
      if (p === "/checkout" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const qr = String(body.qr || "");
        const deviceId = QR_TO_DEVICE[qr];
        if (!deviceId) return json({ error: "unknown_qr", qr }, 400);

        // v6.2: abuse protection before anything touches Stripe.
        const ip = req.headers.get("cf-connecting-ip") || "";
        if (ip && !(await rateLimitOk(env, `co:${ip}`, CHECKOUT_RL_MAX, CHECKOUT_RL_WINDOW))) {
          console.log("checkout rate-limited →", ip);
          return json({ error: "too_many_requests" }, 429);
        }
        const ts = await verifyTurnstile(env, body.ts, ip);
        if (!ts.ok) {
          console.log("checkout blocked by turnstile →", ts.error, JSON.stringify(ts.codes || []));
          return json({ error: ts.error }, 403);
        }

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
          amount:                  depositNow(),
          currency:                "eur",
          capture_method:          "manual",
          customer:                cust.data.id,
          setup_future_usage:      "off_session",
          payment_method_types:    { 0: "card" },
          description:             `GoatCharge aluguer · ${deviceId}`,
          statement_descriptor_suffix: "GOATCHARGE",
          metadata: {
            qr, deviceId, orderId,
            lang:       body.lang  || "pt",
            phone:      body.phone || "",
            rateCentsPer30min: String(RATE_CENTS_PER_BLOCK),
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
          deposit:    depositNow(),
          rateCents:  RATE_CENTS_PER_BLOCK,
          blockSec:   BLOCK_SEC,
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

        if (evt.type === "payment_intent.amount_capturable_updated" && !env.RENTALS) {
          // Without KV we can't eject safely. Fail loudly: Stripe retries and
          // shows the error in Dashboard → Webhooks.
          console.error("RENTALS KV not bound — cannot eject");
          return json({ error: "RENTALS KV not bound" }, 503);
        }
        if (evt.type === "payment_intent.amount_capturable_updated") {
          // Re-read the PaymentIntent from Stripe: never trust the event body.
          const piId = evt.data?.object?.id;
          const pi = piId ? (await stripeGet(env, `/payment_intents/${piId}`)).data : null;
          const md = pi?.metadata || {};
          if (pi?.status === "requires_capture" && md.deviceId && md.orderId) {
            const orderId = md.orderId;
            // Eject ONCE per order. Stripe re-sends events (retries, timeouts);
            // without this lock a retry could release a second powerbank.
            const lockKey = `eject:${orderId}`;
            const already = (await env.RENTALS.get(lockKey)) || (await loadRental(env, orderId)) ||
                            (await env.RENTALS.get(`history:${orderId}`));
            if (already) {
              console.log("duplicate Stripe event, eject skipped →", orderId);
              return json({ received: true, duplicate: true });
            }
            await env.RENTALS.put(lockKey, "1", { expirationTtl: 7 * 86400 });
            await savePending(env, { orderId, deviceId: md.deviceId, tradeNo: null, createdTs: nowSec() });
            // v6.0: answer Stripe right away (Bajie can take 8 s) and eject in
            // the background, so a slow machine doesn't make Stripe re-send.
            ctx.waitUntil(ejectAfterPayment(env, orderId, md, pi, url.origin));
            return json({ received: true, ejecting: true });
          }
        }
        return json({ received: true });
      }
      // ── POST /webhook/bajie-rent ─────────────────────────────────────
      // Rent order callback from Bajie. Params: status (0/1/2), tradeNo.
      // Only accepted with the HMAC token we put in the callback URL.
      if (p === "/webhook/bajie-rent" && (req.method === "POST" || req.method === "GET")) {
        // Some providers append their params with a 2nd "?" (…&k=X?status=1).
        // Treat any extra "?" as "&" so the token and params still parse.
        const q = new URLSearchParams(url.search.slice(1).replace(/\?/g, "&"));
        const orderId = q.get("orderId");
        if (!orderId || q.get("k") !== await callbackToken(env, orderId)) {
          console.log("Bajie rent callback rejected (bad token) →", orderId);
          return json({ error: "unauthorized" }, 401);
        }
        let form = {};
        if (req.method === "POST") {
          const text = await req.text();
          try { form = JSON.parse(text); } catch { form = Object.fromEntries(new URLSearchParams(text)); }
        }
        const status  = String(form.status ?? q.get("status") ?? "");
        const tradeNo = form.tradeNo || q.get("tradeNo");
        console.log("Bajie rent callback →", { orderId, status, tradeNo });

        if (status === "1") {
          if (tradeNo) {
            const pnd = await env.RENTALS.get(`pending:${orderId}`, "json");
            if (pnd && !pnd.tradeNo) await savePending(env, { ...pnd, tradeNo });
          }
          await startRental(env, orderId, tradeNo);
          // Rental may have started without a tradeNo (timeout path) → store it now.
          // With retries, the order that reports "borrowed" is the one the customer holds.
          const r = await loadRental(env, orderId);
          if (r && tradeNo && (r.tradeNo !== tradeNo || !r.borrowConfirmed)) {
            r.tradeNo = tradeNo; r.borrowConfirmed = true;
            if (!tradeNosOf(r).includes(tradeNo)) r.tries = [...(r.tries || []), { tradeNo, ts: nowSec() }];
            await saveRental(env, r);
          }
        }
        if (status === "0") {
          const r = await loadRental(env, orderId);
          if (r && tradeNo && r.tradeNo && r.tradeNo !== tradeNo) {
            console.log("old try failed, newer try in progress → ignore", orderId, tradeNo);
          } else if (r && (r.borrowConfirmed || await confirmBorrow(env, r))) {
            // v6.0: the powerbank is out → a "failed" message must never cancel the hold.
            console.log("status=0 ignored, powerbank is out →", orderId, tradeNo);
          } else if (r && (r.tries?.length || 1) < EJECT_MAX_TRIES) {
            if (r.tries?.length) r.tries[r.tries.length - 1].ts = 0;   // retry now
            await maybeRetryEject(env, r);
          } else {
            await failRental(env, orderId, "eject_failed");
          }
        }
        if (status === "2") {
          // v6.0: only this rental's own Bajie orders, and only if Bajie
          // confirms the return (or can't be reached: then the signed
          // callback is trusted and the clock stops now).
          const r = await loadRental(env, orderId);
          if (r) {
            const mine = tradeNosOf(r);
            if (tradeNo && !mine.includes(tradeNo)) {
              await alert(env, "return_tradeNo_mismatch", { orderId, tradeNo, expected: mine });
            } else {
              const tn = tradeNo || r.tradeNo;
              const d = tn ? await orderDetail(env, tn) : null;
              if (d && !d.returnTime) console.log("status=2 but Bajie says not returned yet → wait", orderId, tn);
              else await endRental(env, orderId, { ...(d || {}), tradeNo: tn });
            }
          }
        }

        return json({ received: true, orderId, status, tradeNo });
      }

      // ── POST /webhook/bajie ──────────────────────────────────────────
      // Broad event push (BATTERY_IN, CABINET_OFFLINE, etc).
      // If BAJIE_PUSH_TOKEN is set, the push URL must carry ?k=<token>
      // (POST /admin/bajie/register adds it automatically).
      if (p === "/webhook/bajie" && req.method === "POST") {
        if (env.BAJIE_PUSH_TOKEN && url.searchParams.get("k") !== env.BAJIE_PUSH_TOKEN)
          return json({ error: "unauthorized" }, 401);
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

        // A powerbank went back in (or out): sync rentals right away instead of
        // waiting for the cron. At most once a minute (event bursts).
        if ((body.event === "BATTERY_IN" || body.event === "BATTERY_BORROW_OUT") && env.RENTALS) {
          if (!(await env.RENTALS.get("tick:lock"))) {
            await env.RENTALS.put("tick:lock", "1", { expirationTtl: 60 });
            ctx.waitUntil(tick(env));
          }
        }
        return json({ received: true, event: body.event });
      }

      // ── Admin: register the Bajie webhook ────────────────────────────
      if (p === "/admin/bajie/register" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const pushUrl = b.pushUrl || `${url.origin}/webhook/bajie` +
          (env.BAJIE_PUSH_TOKEN ? `?k=${encodeURIComponent(env.BAJIE_PUSH_TOKEN)}` : "");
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
        const amount = b.amount || RATE_CENTS_PER_BLOCK;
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
          priceSoFarCents: r.startTs ? finalPrice(r.startTs, now) : null,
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
          amount:         b.amount || RATE_CENTS_PER_BLOCK,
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
        const res = await chargeOffSession(env, rental, Number(b.amount) || RATE_CENTS_PER_BLOCK, "manual", `manual-${b.orderId}-${nowSec()}`);
        return json({ ok: !!res.ok, result: res });
      }

      // ── Admin: manually end a rental (release hold, delete from KV) ─
      if (p === "/admin/rental/end" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (!b.orderId) return json({ error: "orderId required" }, 400);
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        // Close it like a real return (bill the time used, refund the rest).
        // Use {"fail": true} instead if the powerbank never came out (full refund).
        if (b.fail) await failRental(env, b.orderId, "admin_cancelled");
        else await endRental(env, b.orderId, { returnTime: b.returnTime || null });
        return json({ ok: true, ended: b.orderId, history: await env.RENTALS.get(`history:${b.orderId}`, "json") });
      }

      // ── Admin: partners (dashboard links) ────────────────────────────
      // POST /admin/partner {"name":"Café X","devices":["BJM12614","BJM12610"],"sharePct":30}
      // → returns the private link to send to the partner. Pass "k" to edit one.
      if (p === "/admin/partner" && req.method === "POST") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const b = await req.json().catch(() => ({}));
        const devices = Array.isArray(b.devices) ? b.devices.map(String).filter(Boolean) : [];
        const sharePct = Number(b.sharePct);
        if (!b.name || !devices.length || !(sharePct >= 0 && sharePct <= 100))
          return json({ error: "name, devices[] and sharePct (0-100) required" }, 400);
        let k = b.k;
        if (k && !(await env.RENTALS.get(`partner:${k}`))) return json({ error: "partner not found" }, 404);
        if (!k) {
          const bytes = crypto.getRandomValues(new Uint8Array(24));
          k = Array.from(bytes, x => "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789"[x % 56]).join("");
        }
        const prev = b.k ? await env.RENTALS.get(`partner:${k}`, "json") : null;
        if (b.pin != null && !/^\d{6}$/.test(String(b.pin))) return json({ error: "pin must be 6 digits" }, 400);
        const rec = { ...(prev || {}), name: String(b.name), devices, sharePct, createdTs: prev?.createdTs || nowSec() };
        rec.pin = b.pin != null ? String(b.pin) : (prev?.pin || newPin());
        await env.RENTALS.put(`partner:${k}`, JSON.stringify(rec));
        return json({ ok: true, k, ...rec, link: `https://goatcharge.com/painel?k=${k}` });
      }
      if (p === "/admin/partners" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const out = [];
        for (const key of await listKeys(env, "partner:")) {
          const v = await env.RENTALS.get(key.name, "json");
          const k = key.name.slice(8);
          if (v) out.push({ k, ...v, link: `https://goatcharge.com/painel?k=${k}` });
        }
        return json({ ok: true, partners: out });
      }
      if (p === "/admin/partner/delete" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (!b.k) return json({ error: "k required" }, 400);
        await env.RENTALS.delete(`partner:${b.k}`);
        return json({ ok: true, deleted: b.k });
      }
      // Set / change a partner's PIN: {"k":"...","pin":"123456"} (omit pin → random).
      if (p === "/admin/partner/pin" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const partner = b.k ? await env.RENTALS.get(`partner:${b.k}`, "json") : null;
        if (!partner) return json({ error: "partner not found" }, 404);
        if (b.pin != null && !/^\d{6}$/.test(String(b.pin))) return json({ error: "pin must be 6 digits" }, 400);
        partner.pin = b.pin != null ? String(b.pin) : newPin();
        await env.RENTALS.put(`partner:${b.k}`, JSON.stringify(partner));
        await env.RENTALS.delete(`pinfail:${b.k}`);
        return json({ ok: true, name: partner.name, pin: partner.pin, link: `https://goatcharge.com/painel?k=${b.k}` });
      }
      // Mark a payout as done: {"k":"...","cents":1234}. Adds to paidCents and
      // closes the open request (the partner can ask again later).
      if (p === "/admin/partner/paid" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const cents = Math.round(Number(b.cents));
        const partner = b.k ? await env.RENTALS.get(`partner:${b.k}`, "json") : null;
        if (!partner) return json({ error: "partner not found" }, 404);
        if (!(cents > 0)) return json({ error: "cents > 0 required" }, 400);
        partner.paidCents = (partner.paidCents || 0) + cents;
        partner.payouts = [...(partner.payouts || []), { ts: nowSec(), cents }];
        partner.payoutRequest = null;
        await env.RENTALS.put(`partner:${b.k}`, JSON.stringify(partner));
        return json({ ok: true, name: partner.name, paidCents: partner.paidCents });
      }
      // Send a test email to check the SEND_EMAIL binding.
      if (p === "/admin/email-test" && req.method === "POST") {
        const ok = await sendEmail(env, PAYOUT_EMAIL_TO, "Teste GoatCharge", "Se recebeste isto, os emails do painel funcionam.");
        return json({ ok, binding: !!env.SEND_EMAIL, from: PAYOUT_EMAIL_FROM, to: PAYOUT_EMAIL_TO, detail: sendEmail.last || null });
      }
      // Rebuild the per-machine logs from history (run once after deploying v5.5).
      if (p === "/admin/partner/reindex" && req.method === "POST") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        return json({ ok: true, machines: await rebuildDevlogs(env) });
      }

      // ── Admin: alerts (things that need a human) ─────────────────────
      // ── GET /admin/leads — contact form submissions, newest first ──
      if (p === "/admin/leads" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const out = [];
        for (const key of await listKeys(env, "lead:")) {
          const v = await env.RENTALS.get(key.name, "json");
          if (v) out.push({ id: key.name, at: new Date(v.ts * 1000).toISOString(), ...v });
        }
        out.sort((a, b) => b.ts - a.ts);
        return json({ ok: true, count: out.length, leads: out });
      }
      if (p === "/admin/alerts" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const out = [];
        for (const key of await listKeys(env, "alert:")) {
          const v = await env.RENTALS.get(key.name, "json");
          if (v) out.push({ id: key.name, at: new Date(v.ts * 1000).toISOString(), ...v });
        }
        out.sort((a, b) => b.ts - a.ts);
        return json({ ok: true, count: out.length, alerts: out });
      }
      if (p === "/admin/alerts/clear" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (b.id && b.id.startsWith("alert:")) await env.RENTALS.delete(b.id);
        return json({ ok: true });
      }

      // ── Admin: machine status cache (diagnostic) ─────────────────────
      if (p === "/admin/machine-status" && req.method === "GET") {
        if (!env.RENTALS) return json({ error: "RENTALS KV not bound" }, 503);
        const statuses = [];
        for (const key of await listKeys(env, "status:")) {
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
