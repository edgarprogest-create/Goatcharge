// Tests for worker.js with fake Stripe, fake Bajie and in-memory KV.
// Run:  node --test worker/
import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import worker from "./worker.js";

const WHSEC = "whsec_test";
const ORIGIN = "https://worker.goatcharge.com";

// ── fake clock ──────────────────────────────────────────────────────────
let clock = 1_800_000_000_000; // Jan 2027, after the promo
const realNow = Date.now;
Date.now = () => clock;
const advance = (sec) => { clock += sec * 1000; };

// ── in-memory KV ────────────────────────────────────────────────────────
function makeKV() {
  const m = new Map();
  return {
    m,
    async get(k, type) { const v = m.get(k); if (v == null) return null; return type === "json" ? JSON.parse(v) : v; },
    async put(k, v) { m.set(k, v); },
    async delete(k) { m.delete(k); },
    async list({ prefix }) { return { keys: [...m.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })) }; },
  };
}

// ── fake Stripe + Bajie ─────────────────────────────────────────────────
let S; // world state
function reset({ bajieRent = "ok", declineOffSession = false } = {}) {
  S = {
    pis: {}, refunds: [], captures: 0, idem: new Map(), offSession: [], bajieRentCalls: 0,
    bajieRent, declineOffSession, orders: {}, n: 0,
  };
}
function form(body) { return Object.fromEntries(new URLSearchParams(body || "")); }
function res(obj, status = 200) { return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } }); }

globalThis.fetch = async (url, opts = {}) => {
  const u = new URL(url);
  const method = opts.method || "GET";
  if (u.host === "api.stripe.com") {
    if (S.delay) await new Promise(r => setTimeout(r, S.delay));
    const key = opts.headers?.["Idempotency-Key"];
    if (key && S.idem.has(key)) return res(S.idem.get(key));
    const out = stripe(u, method, form(opts.body));
    if (key) S.idem.set(key, out);
    return res(out, out.error ? 402 : 200);
  }
  if (u.host === "developer.chargenow.top") return bajie(u, method);
  if (u.host === "challenges.cloudflare.com") {
    S.turnstileCalls = (S.turnstileCalls || 0) + 1;
    const f = form(opts.body && opts.body.toString());
    return res({ success: f.response === "good-token", "error-codes": f.response === "good-token" ? [] : ["invalid-input-response"] });
  }
  throw new Error("unexpected fetch " + url);
};

function stripe(u, method, b) {
  const p = u.pathname.replace("/v1", "");
  if (p === "/customers") return { id: "cus_1" };
  if (p === "/payment_intents" && method === "POST") {
    const id = "pi_" + (++S.n);
    if (b.off_session) {
      if (S.declineOffSession) return { error: { code: "card_declined", decline_code: "insufficient_funds" } };
      S.offSession.push(Number(b.amount));
      return (S.pis[id] = { id, status: "succeeded", amount: Number(b.amount) });
    }
    const md = {}; for (const [k, v] of Object.entries(b)) { const mm = k.match(/^metadata\[(.+)\]$/); if (mm) md[mm[1]] = v; }
    return (S.pis[id] = { id, status: "requires_payment_method", amount: Number(b.amount), customer: "cus_1", metadata: md, client_secret: id + "_secret", created: Math.floor(Date.now() / 1000) });
  }
  if (p === "/payment_intents/search") {
    const q = u.searchParams.get("query");
    if (/status:'requires_capture'/.test(q)) {
      const before = Number((q.match(/created<(\d+)/) || [])[1] || Infinity);
      return { data: Object.values(S.pis).filter(x => x.status === "requires_capture" && (x.created || 0) < before) };
    }
    const id = q.match(/:'(.+)'$/)[1];
    return { data: Object.values(S.pis).filter(x => x.metadata?.orderId === id) };
  }
  let m;
  if ((m = p.match(/^\/payment_intents\/(\w+)\/capture$/))) {
    const pi = S.pis[m[1]];
    if (pi.status !== "requires_capture") return { error: { code: "payment_intent_unexpected_state" } };
    S.captures++; pi.status = "succeeded"; pi.captured = Number(b.amount_to_capture); pi.amount_received = pi.captured; return pi;
  }
  if ((m = p.match(/^\/payment_intents\/(\w+)\/cancel$/))) {
    if (S.failCancel) return { error: { code: "api_connection_error" } };
    const pi = S.pis[m[1]]; pi.status = "canceled"; return pi;
  }
  if ((m = p.match(/^\/payment_intents\/(\w+)$/))) {
    if (method === "POST") { const pi = S.pis[m[1]]; pi.metadata = { ...(pi.metadata || {}) };
      for (const [k, v] of Object.entries(b)) { const mm = k.match(/^metadata\[(.+)\]$/); if (mm) pi.metadata[mm[1]] = v; } return pi; }
    return S.pis[m[1]];
  }
  if (p === "/accounts" && method === "POST") { S.accounts = (S.accounts || 0) + 1; S.lastAccount = b; return { id: "acct_" + S.accounts }; }
  if (p === "/account_links") return { url: "https://connect.stripe.com/setup/e/" + b.account, return_url: b.return_url };
  if ((m = p.match(/^\/accounts\/(\w+)$/))) { S.accountReads = (S.accountReads || 0) + 1; return { id: m[1], ...(S.acctState || { details_submitted: false, payouts_enabled: false, capabilities: { transfers: "inactive" } }) }; }
  if (p === "/transfers") {
    if (S.failTransfer) return { error: { code: "balance_insufficient", message: "no funds" } };
    S.transfers = [...(S.transfers || []), { amount: Number(b.amount), destination: b.destination }];
    return { id: "tr_" + S.transfers.length };
  }
  if (p === "/refunds") { S.refunds.push({ pi: b.payment_intent, amount: b.amount ? Number(b.amount) : "full" }); return { id: "re_" + S.refunds.length }; }
  throw new Error("stripe path " + p);
}

function bajie(u, method) {
  const p = u.pathname.replace("/cdb-open-api/v1", "");
  if (p === "/rent/cabinet/query") return res({ code: 0, data: {} });
  if (p === "/rent/order/create") {
    S.bajieRentCalls++;
    S.lastCallback = u.searchParams.get("callbackURL");
    if (S.bajieRent === "timeout") return Promise.reject(new Error("aborted"));
    if (S.bajieRent === "error") return res({ code: 2004, msg: "Device not online" });
    const tradeNo = "T" + S.bajieRentCalls;
    S.orders[tradeNo] = { borrowTime: null, returnTime: null };
    return res({ code: 0, data: { tradeNo } });
  }
  if (p === "/rent/order/detail") {
    const o = S.orders[u.searchParams.get("tradeNo")];
    return res(o ? { code: 0, data: o } : { code: 404 });
  }
  throw new Error("bajie path " + p);
}

// ── helpers ─────────────────────────────────────────────────────────────
function makeEnv() {
  return { BAJIE_ACCOUNT: "a", BAJIE_PASSWORD: "b", STRIPE_SECRET_KEY: "sk", STRIPE_WEBHOOK_SECRET: WHSEC, ADMIN_TOKEN: "adm", RENTALS: makeKV() };
}
const bg = [];
const ctx = { waitUntil(p) { bg.push(p); } };
async function drain() { while (bg.length) await bg.shift(); }
async function call(env, path, { method = "GET", body, headers = {} } = {}) {
  const r = await worker.fetch(new Request(ORIGIN + path, { method, body, headers }), env, ctx);
  const out = { status: r.status, data: await r.json() };
  await drain();
  return out;
}
function signed(evt, secret = WHSEC, t = Math.floor(Date.now() / 1000)) {
  const raw = JSON.stringify(evt);
  const v1 = createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return { method: "POST", body: raw, headers: { "stripe-signature": `t=${t},v1=${v1}` } };
}
// checkout + customer pays (PI → requires_capture) + Stripe webhook
async function payAndEject(env) {
  const co = await call(env, "/checkout", { method: "POST", body: JSON.stringify({ qr: "1644825217" }) });
  assert.equal(co.status, 200, JSON.stringify(co.data));
  S.pis[co.data.paymentIntentId].status = "requires_capture";
  S.pis[co.data.paymentIntentId].amount_capturable = S.pis[co.data.paymentIntentId].amount;
  S.pis[co.data.paymentIntentId].payment_method = "pm_1";
  const evt = { type: "payment_intent.amount_capturable_updated", data: { object: { id: co.data.paymentIntentId } } };
  const wh = await call(env, "/webhook/stripe", signed(evt));
  return { orderId: co.data.orderId, piId: co.data.paymentIntentId, evt, wh };
}
const state = async (env, orderId) => (await call(env, `/rental/${orderId}`)).data;

// ── tests ───────────────────────────────────────────────────────────────
const tick = (env) => call(env, "/admin/tick?t=adm", { method: "POST" });
const returnNow = () => { S.orders.T1.returnTime = Math.floor(Date.now() / 1000); };

test("start: nothing is charged, the 10€ stays reserved", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  assert.equal(S.bajieRentCalls, 1);
  assert.equal(S.pis[piId].status, "requires_capture");
  assert.equal(S.captures, 0);
  assert.equal((await state(env, orderId)).state, "active");
});

test("40 min use (2 × 30 min) → captures 2€ from the hold, 8€ released, no refund needed", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow();
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(st.priceCents, 200);
  assert.equal(st.refundCents, 800);
  assert.equal(S.pis[piId].captured, 200);
  assert.equal(S.refunds.length, 0);
  assert.equal(S.offSession.length, 0);
});

test("returned within 60 s (ejection not taken / pulled back) → pays nothing", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(50); returnNow();
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(st.priceCents, 0);
  assert.equal(st.refundCents, 1000);
  assert.equal(S.pis[piId].status, "canceled");
  assert.equal(S.captures, 0);
});

test("no charges while the powerbank is out (5 h, many cron runs)", async () => {
  reset(); const env = makeEnv();
  await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  for (let i = 0; i < 60; i++) { advance(5 * 60); await tick(env); }
  assert.equal(S.offSession.length, 0);
  assert.equal(S.captures, 0);
});

test("return at 3h (6 × 30 min) → 6€ all from the 10€ hold, no extra charge", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(3 * 3600); returnNow();
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.priceCents, 600);
  assert.equal(st.chargedCents, 600);
  assert.equal(S.pis[piId].captured, 600);
  assert.deepEqual(S.offSession, []);
});

test("return at 6h (12 × 30 min) → 10€ from the hold + one extra charge of 2€ = 12€", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(6 * 3600); returnNow();
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.priceCents, 1200);
  assert.equal(st.chargedCents, 1200);
  assert.equal(S.pis[piId].captured, 1000);
  assert.deepEqual(S.offSession, [200]);
});

test("never more than 20€ (30 h)", async () => {
  reset(); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(30 * 3600); returnNow();
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.priceCents, 2000);
  assert.equal(st.chargedCents, 2000);
});

test("not returned after 6 days → 20€ charged, closed as lost, alert", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(6 * 86400 + 600);
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(st.chargedCents, 2000);
  assert.equal(S.pis[piId].captured, 1000);
  const al = await call(env, "/admin/alerts?t=adm");
  assert.ok(al.data.alerts.some(a => a.kind === "powerbank_lost"));
});

test("extra charge declined at return → unpaid alert", async () => {
  reset({ declineOffSession: true }); const env = makeEnv();
  await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(7 * 3600); returnNow();
  await tick(env);
  const al = await call(env, "/admin/alerts?t=adm");
  assert.ok(al.data.alerts.some(a => a.kind === "unpaid_balance" && a.unpaidCents === 400));
});

test("Stripe re-sends the event → only ONE powerbank ejected", async () => {
  reset(); const env = makeEnv();
  const { evt } = await payAndEject(env);
  await call(env, "/webhook/stripe", signed(evt));
  await call(env, "/webhook/stripe", signed(evt));
  assert.equal(S.bajieRentCalls, 1);
});

test("bad / missing signature is rejected", async () => {
  reset(); const env = makeEnv();
  const evt = { type: "payment_intent.amount_capturable_updated", data: { object: { id: "pi_x" } } };
  assert.equal((await call(env, "/webhook/stripe", signed(evt, "wrong"))).status, 400);
  assert.equal((await call(env, "/webhook/stripe", { method: "POST", body: JSON.stringify(evt) })).status, 400);
  const env2 = { ...makeEnv(), STRIPE_WEBHOOK_SECRET: undefined };
  assert.equal((await call(env2, "/webhook/stripe", signed(evt))).status, 400);
  assert.equal(S.bajieRentCalls, 0);
});

test("Bajie refuses (offline) → hold cancelled, app sees failed", async () => {
  reset({ bajieRent: "error" }); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  assert.equal(S.pis[piId].status, "canceled");
  const st = await state(env, orderId);
  assert.equal(st.state, "failed");
  assert.equal(st.reason, "eject_failed");
});

test("powerbank never taken (no borrowTime after 10 min) → hold cancelled", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  advance(11 * 60);
  await tick(env);
  assert.equal((await state(env, orderId)).state, "failed");
  assert.equal(S.pis[piId].status, "canceled");
  assert.equal(S.refunds.length, 0);
});

test("Bajie timeout → kept pending; cron cancels after 15 min with alert", async () => {
  reset({ bajieRent: "timeout" }); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  assert.equal((await state(env, orderId)).state, "ejecting");
  advance(5 * 60); await tick(env);
  assert.equal((await state(env, orderId)).state, "ejecting");
  advance(11 * 60); await tick(env);
  assert.equal((await state(env, orderId)).state, "failed");
  assert.equal(S.pis[piId].status, "canceled");
  const al = await call(env, "/admin/alerts?t=adm");
  assert.ok(al.data.alerts.some(a => a.kind === "eject_unconfirmed"));
});

test("Bajie timeout but callback status=1 arrives → rental starts", async () => {
  reset({ bajieRent: "timeout" }); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T9 = { borrowTime: "x", returnTime: null };
  const cb = new URL(S.lastCallback);
  const r = await call(env, cb.pathname + cb.search + "&status=1&tradeNo=T9");
  assert.equal(r.status, 200);
  assert.equal((await state(env, orderId)).state, "active");
  assert.equal(S.pis[piId].status, "requires_capture");
});

test("callback works even if Bajie appends params with a second '?'", async () => {
  reset({ bajieRent: "timeout" }); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  S.orders.T7 = { borrowTime: "x", returnTime: null };
  const cb = new URL(S.lastCallback);
  const r = await call(env, cb.pathname + cb.search + "?status=1&tradeNo=T7");
  assert.equal(r.status, 200);
  assert.equal((await state(env, orderId)).state, "active");
});

test("forged Bajie callback without token is rejected", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  const r = await call(env, `/webhook/bajie-rent?orderId=${orderId}&status=0`);
  assert.equal(r.status, 401);
  assert.equal((await state(env, orderId)).state, "active");
  assert.equal(S.pis[piId].status, "requires_capture");
});

test("return detected twice (callback + cron) + late status=0 → settled once", async () => {
  reset(); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow();
  const cb = new URL(S.lastCallback);
  await Promise.all([
    call(env, cb.pathname + cb.search + "&status=2&tradeNo=T1"),
    tick(env),
  ]);
  await call(env, cb.pathname + cb.search + "&status=2&tradeNo=T1");
  await call(env, cb.pathname + cb.search + "&status=0");
  assert.equal(S.captures, 1);
  assert.equal(S.refunds.length, 0);
  const st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(st.priceCents, 200);
});

test("Bajie times are China time (UTC+8), also in ISO 'T' format", async () => {
  reset(); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(90 * 60);
  const startMs = clock - 90 * 60 * 1000;
  S.orders.T1.returnTime = new Date(startMs + 40 * 60 * 1000 + 8 * 3600 * 1000).toISOString().slice(0, 19);
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(Math.round((st.endTs - st.startTs) / 60), 40);
  assert.equal(st.priceCents, 200);
});

test("promo: 2€ flat for any duration, 10€ hold, 8€ released", async () => {
  const saved = clock; clock = Date.UTC(2026, 11, 4, 18, 0, 0);
  try {
    reset(); const env = makeEnv();
    const { orderId, piId } = await payAndEject(env);
    assert.equal(S.pis[piId].amount, 1000);
    S.orders.T1.borrowTime = "x";
    advance(9 * 3600); returnNow();
    await tick(env);
    const st = await state(env, orderId);
    assert.equal(st.priceCents, 200);
    assert.equal(st.refundCents, 800);
    assert.equal(S.pis[piId].captured, 200);
    assert.equal(S.offSession.length, 0);
  } finally { clock = saved; }
});

test("promo: returned within 60 s (failed ejection) still free", async () => {
  const saved = clock; clock = Date.UTC(2026, 11, 3, 12, 0, 0);
  try {
    reset(); const env = makeEnv();
    const { orderId, piId } = await payAndEject(env);
    S.orders.T1.borrowTime = "x";
    advance(45); returnNow();
    await tick(env);
    assert.equal((await state(env, orderId)).priceCents, 0);
    assert.equal(S.pis[piId].status, "canceled");
  } finally { clock = saved; }
});

test("promo: not returned in 6 days keeps the 10€ guarantee", async () => {
  const saved = clock; clock = Date.UTC(2026, 11, 3, 12, 0, 0);
  try {
    reset(); const env = makeEnv();
    const { orderId, piId } = await payAndEject(env);
    S.orders.T1.borrowTime = "x";
    advance(6 * 86400 + 600);
    await tick(env);
    assert.equal((await state(env, orderId)).chargedCents, 1000);
    assert.equal(S.pis[piId].captured, 1000);
    assert.equal(S.offSession.length, 0);
  } finally { clock = saved; }
});

test("after the promo: 10€ hold", async () => {
  reset(); const env = makeEnv();
  const { piId } = await payAndEject(env);
  assert.equal(S.pis[piId].amount, 1000);
});

test.after(() => { Date.now = realNow; });

// ── partner dashboard ───────────────────────────────────────────────────
async function makePartner(env, devices = ["BJM12610", "BJM12614"]) {
  const r = await call(env, "/admin/partner?t=adm", { method: "POST",
    body: JSON.stringify({ name: "Café Teste", devices, sharePct: 30 }) });
  assert.equal(r.status, 200, JSON.stringify(r.data));
  assert.match(r.data.link, /^https:\/\/goatcharge\.com\/painel\?k=[A-Za-z0-9]{24}$/);
  assert.match(r.data.pin, /^\d{6}$/);
  PINS[r.data.k] = r.data.pin;
  return r.data.k;
}
const PINS = {};
// call a partner endpoint with that partner's PIN
function pcall(env, path, opts = {}) {
  const k = new URL(ORIGIN + path).searchParams.get("k");
  return call(env, path, { ...opts, headers: { ...(opts.headers || {}), "x-pin": PINS[k] || "" } });
}

test("partner: needs admin to create, bad link is rejected", async () => {
  reset(); const env = makeEnv();
  const r = await call(env, "/admin/partner", { method: "POST", body: JSON.stringify({ name: "x", devices: ["BJM12610"], sharePct: 30 }) });
  assert.equal(r.status, 401);
  assert.equal((await call(env, "/partner?k=nope")).status, 404);
  assert.equal((await call(env, "/partner?k=AAAAAAAAAAAAAAAAAAAAAAAA")).status, 404);
});

test("partner: sees active rental live, then 30% of what was billed", async () => {
  reset(); const env = makeEnv();
  const k = await makePartner(env);
  const { orderId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  let d = (await pcall(env, `/partner?k=${k}`)).data;
  assert.equal(d.activeNow, 1);
  assert.equal(d.periods.today.grossCents, 0);
  assert.equal(d.recent[0].status, "active");
  advance(3 * 3600); returnNow();   // 6€
  await tick(env);
  assert.equal((await state(env, orderId)).chargedCents, 600);
  d = (await pcall(env, `/partner?k=${k}`)).data;
  assert.equal(d.activeNow, 0);
  assert.equal(d.sharePct, 30);
  for (const p of ["today", "week", "month", "all"]) {
    assert.equal(d.periods[p].rentals, 1, p);
    assert.equal(d.periods[p].grossCents, 600, p);
    assert.equal(d.periods[p].partnerCents, 180, p);
  }
  assert.equal(d.daily.length, 14);
  assert.equal(d.daily.at(-1).partnerCents, 180);
  assert.equal(d.recent[0].status, "ended");
  assert.equal(d.recent[0].minutes, 180);
  assert.equal(d.recent[0].partnerCents, 180);
  assert.ok(!("orderId" in d.recent[0]), "order ids are not exposed");
  assert.equal(d.devices.find(x => x.deviceId === "BJM12610").online, true);
});

test("partner: failed ejections and other machines don't count", async () => {
  reset({ bajieRent: "error" }); const env = makeEnv();
  const k = await makePartner(env, ["BJM12610"]);
  const other = await makePartner(env, ["BJM99999"]);
  await payAndEject(env);
  const d = (await pcall(env, `/partner?k=${k}`)).data;
  assert.equal(d.periods.all.rentals, 0);
  assert.equal(d.recent.length, 0);
  assert.equal((await pcall(env, `/partner?k=${other}`)).data.periods.all.rentals, 0);
});

test("partner: reindex rebuilds the machine logs from history", async () => {
  reset(); const env = makeEnv();
  const k = await makePartner(env);
  await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow(); await tick(env);
  env.RENTALS.m.delete("devlog:BJM12610");
  assert.equal((await pcall(env, `/partner?k=${k}`)).data.periods.all.rentals, 0);
  const r = await call(env, "/admin/partner/reindex?t=adm", { method: "POST" });
  assert.deepEqual(r.data.machines, { BJM12610: 1 });
  const d = (await pcall(env, `/partner?k=${k}`)).data;
  assert.equal(d.periods.all.grossCents, 200);
  assert.equal(d.periods.all.partnerCents, 60);
});

test("partner: 'pedir saldo' emails once, admin marks paid, balance drops", async () => {
  reset(); const env = makeEnv();
  const sent = [];
  env.SEND_EMAIL = { async send(m) { sent.push(m); } };
  const k = await makePartner(env);
  // nothing earned yet → refused
  let r = await pcall(env, `/partner/payout?k=${k}`, { method: "POST" });
  assert.equal(r.status, 400); assert.equal(r.data.error, "no_balance");
  await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(3 * 3600); returnNow(); await tick(env);     // 6€ → 1,80€
  assert.equal((await pcall(env, `/partner?k=${k}`)).data.balanceCents, 180);
  r = await pcall(env, `/partner/payout?k=${k}`, { method: "POST" });
  assert.equal(r.data.ok, true); assert.equal(r.data.emailed, true);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "goatenergypartners@gmail.com");
  assert.equal(sent[0].from, "painel@goatcharge.com");
  assert.match(sent[0].subject, /Café Teste/); assert.match(sent[0].text, /1,80 €/);
  // pressing again doesn't send a second email
  r = await pcall(env, `/partner/payout?k=${k}`, { method: "POST" });
  assert.equal(r.data.already, true); assert.equal(sent.length, 1);
  assert.equal((await pcall(env, `/partner?k=${k}`)).data.payoutRequest.cents, 180);
  // admin pays
  r = await call(env, "/admin/partner/paid?t=adm", { method: "POST", body: JSON.stringify({ k, cents: 180 }) });
  assert.equal(r.data.paidCents, 180);
  const d = (await pcall(env, `/partner?k=${k}`)).data;
  assert.equal(d.balanceCents, 0); assert.equal(d.payoutRequest, null); assert.equal(d.paidCents, 180);
  // editing the partner keeps what was paid
  await call(env, "/admin/partner?t=adm", { method: "POST", body: JSON.stringify({ k, name: "Café Teste", devices: ["BJM12610"], sharePct: 30 }) });
  assert.equal((await pcall(env, `/partner?k=${k}`)).data.paidCents, 180);
});

test("partner: payout request without email binding is still saved as alert", async () => {
  reset(); const env = makeEnv();
  const k = await makePartner(env);
  await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow(); await tick(env);
  const r = await pcall(env, `/partner/payout?k=${k}`, { method: "POST" });
  assert.equal(r.data.ok, true); assert.equal(r.data.emailed, false);
  const alerts = (await call(env, "/admin/alerts?t=adm")).data.alerts;
  assert.ok(alerts.some(a => a.kind === "payout_request" && a.cents === 60));
});

test("partner: PIN required, wrong PIN counted, locked after 10 tries", async () => {
  reset(); const env = makeEnv();
  const k = await makePartner(env);
  assert.equal((await call(env, `/partner?k=${k}`)).data.error, "pin_required");
  const bad = PINS[k] === "000000" ? "111111" : "000000";
  const r = await call(env, `/partner?k=${k}`, { headers: { "x-pin": bad } });
  assert.equal(r.status, 401); assert.equal(r.data.triesLeft, 9);
  assert.equal((await pcall(env, `/partner?k=${k}`)).status, 200);          // right PIN resets
  for (let i = 0; i < 10; i++) await call(env, `/partner?k=${k}`, { headers: { "x-pin": bad } });
  assert.equal((await pcall(env, `/partner?k=${k}`)).data.error, "pin_locked");
  assert.equal((await call(env, `/partner/payout?k=${k}`, { method: "POST" })).status, 429);
  // admin sets a new PIN → unlocked
  const np = await call(env, "/admin/partner/pin?t=adm", { method: "POST", body: JSON.stringify({ k, pin: "246810" }) });
  assert.equal(np.data.pin, "246810");
  assert.equal((await call(env, `/partner?k=${k}`, { headers: { "x-pin": "246810" } })).status, 200);
  // editing the partner keeps the PIN
  await call(env, "/admin/partner?t=adm", { method: "POST", body: JSON.stringify({ k, name: "Café Teste", devices: ["BJM12610"], sharePct: 30 }) });
  assert.equal((await call(env, `/partner?k=${k}`, { headers: { "x-pin": "246810" } })).status, 200);
});

// ── eject retry (v5.8) ──────────────────────────────────────────────────
const poll = (env, orderId) => call(env, `/rental/${orderId}`);

test("retry: nothing came out after 30 s → asks the machine once more, bills once", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  advance(10); await poll(env, orderId);
  assert.equal(S.bajieRentCalls, 1, "no retry before 30 s");
  advance(25); let st = (await poll(env, orderId)).data;
  assert.equal(S.bajieRentCalls, 2, "retried once");
  assert.equal(st.ejectRetried, true);
  advance(40); await poll(env, orderId);
  assert.equal(S.bajieRentCalls, 2, "never more than one retry");
  S.orders.T2.borrowTime = "x";                      // the 2nd try worked
  st = (await poll(env, orderId)).data;
  assert.equal(st.ejectConfirmed, true);
  advance(30 * 60); S.orders.T2.returnTime = Math.floor(Date.now() / 1000);
  await tick(env);
  st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(S.pis[piId].captured, 200);           // one rental, one charge
  assert.equal(S.offSession.length, 0);
  const alerts = (await call(env, "/admin/alerts?t=adm")).data.alerts;
  assert.ok(alerts.some(a => a.kind === "eject_retry"));
});

test("retry: first try ejects late → follows the first order, no double charge", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  advance(35); await poll(env, orderId);
  assert.equal(S.bajieRentCalls, 2);
  S.orders.T1.borrowTime = "x";                      // the 1st one came out after all
  await poll(env, orderId);
  advance(50 * 60); S.orders.T1.returnTime = Math.floor(Date.now() / 1000);
  await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.state, "ended"); assert.equal(st.priceCents, 200);
  assert.equal(S.pis[piId].captured, 200);
});

test("retry: both tries eject → alert double_eject for a human", async () => {
  reset(); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  advance(35); await poll(env, orderId);
  S.orders.T1.borrowTime = "x"; S.orders.T2.borrowTime = "x";
  advance(11); await poll(env, orderId);
  const alerts = (await call(env, "/admin/alerts?t=adm")).data.alerts;
  assert.ok(alerts.some(a => a.kind === "double_eject"));
});

test("retry: Bajie callback status=0 → retries right away instead of refunding", async () => {
  reset(); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  const cb = new URL(S.lastCallback);
  const r = await call(env, cb.pathname + cb.search + "&status=0&tradeNo=T1", { method: "POST" });
  assert.equal(r.status, 200);
  assert.equal(S.bajieRentCalls, 2);
  assert.equal((await state(env, orderId)).state, "active");
  // the old order's late "failed" callback is ignored
  await call(env, cb.pathname + cb.search + "&status=0&tradeNo=T1", { method: "POST" });
  assert.equal((await state(env, orderId)).state, "active");
});

test("retry: neither try ejects → hold released at 10 min as before", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  advance(35); await poll(env, orderId);
  advance(11 * 60); await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.state, "failed");
  assert.equal(S.pis[piId].status, "canceled");
  assert.equal(S.captures, 0);
});

test("v5.9 price: 1€ per started 30 min, max 20€", async () => {
  for (const [min, cents] of [[9, 100], [30, 100], [31, 200], [61, 300], [600, 2000]]) {
    reset(); const env = makeEnv();
    const { orderId } = await payAndEject(env);
    S.orders.T1.borrowTime = "x";
    advance(min * 60); returnNow();
    await tick(env);
    assert.equal((await state(env, orderId)).priceCents, cents, `${min} min`);
  }
});

// ── v6.0 audit fixes ────────────────────────────────────────────────────
// KV is eventually consistent: a lock written in one place may not be seen
// in another. Simulate that by hiding the "ending:" lock.
function blindLocks(env) {
  const get = env.RENTALS.get.bind(env.RENTALS);
  env.RENTALS.get = async (k, t) => (k.startsWith("ending:") ? null : get(k, t));
}

test("A: return seen by callback + cron at once, lock not visible → charged once", async () => {
  reset(); const env = makeEnv(); blindLocks(env);
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow(); S.delay = 5;
  const cb = new URL(S.lastCallback);
  await Promise.all([call(env, cb.pathname + cb.search + "&status=2&tradeNo=T1"), tick(env)]);
  assert.equal(S.pis[piId].captured, 200);
  assert.deepEqual(S.offSession, [], "no second charge");
  const st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(st.chargedCents, 200);
});

test("A: long rental (6h) returned twice at once → extra 2€ charged only once", async () => {
  reset(); const env = makeEnv(); blindLocks(env);
  const { orderId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(6 * 3600); returnNow(); S.delay = 5;
  const cb = new URL(S.lastCallback);
  await Promise.all([call(env, cb.pathname + cb.search + "&status=2&tradeNo=T1"), tick(env)]);
  assert.deepEqual(S.offSession, [200]);
  assert.equal((await state(env, orderId)).chargedCents, 1200);
});

test("C: capture went through at Stripe but the worker died before saving → no double charge on retry", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow();
  // Stripe captured, our record still says holdOpen
  S.pis[piId].status = "succeeded"; S.pis[piId].captured = 200; S.pis[piId].amount_received = 200;
  await tick(env);
  assert.deepEqual(S.offSession, []);
  const st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(st.chargedCents, 200);
});

test("D: late status=0 on a confirmed rental does NOT cancel the hold", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  const cb = new URL(S.lastCallback);
  await call(env, cb.pathname + cb.search + "&status=1&tradeNo=T1");
  await call(env, cb.pathname + cb.search + "&status=0");
  assert.equal(S.pis[piId].status, "requires_capture");
  assert.equal((await state(env, orderId)).state, "active");
});

test("D: status=0 but Bajie says the powerbank is out → not cancelled", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";             // borrowed, callback 1 lost
  const cb = new URL(S.lastCallback);
  advance(40);
  await call(env, cb.pathname + cb.search + "&status=0&tradeNo=T1");   // would retry
  await call(env, cb.pathname + cb.search + "&status=0&tradeNo=T1");
  assert.equal(S.pis[piId].status, "requires_capture");
  assert.equal((await state(env, orderId)).state, "active");
});

test("status=2 with a tradeNo that isn't this rental's → ignored", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  S.orders.X9 = { borrowTime: "x", returnTime: Math.floor(Date.now() / 1000) };
  advance(40 * 60);
  const cb = new URL(S.lastCallback);
  await call(env, cb.pathname + cb.search + "&status=2&tradeNo=X9");
  assert.equal((await state(env, orderId)).state, "active");
  assert.equal(S.pis[piId].status, "requires_capture");
});

test("status=2 but Bajie says not returned yet → rental stays active", async () => {
  reset(); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60);
  const cb = new URL(S.lastCallback);
  await call(env, cb.pathname + cb.search + "&status=2&tradeNo=T1");
  assert.equal((await state(env, orderId)).state, "active");
});

test("B: paid but the Stripe webhook never arrived → hold cancelled by the cron after 20 min", async () => {
  reset(); const env = makeEnv();
  const co = await call(env, "/checkout", { method: "POST", body: JSON.stringify({ qr: "1644825217" }) });
  S.pis[co.data.paymentIntentId].status = "requires_capture";
  advance(10 * 60); await tick(env);
  assert.equal(S.pis[co.data.paymentIntentId].status, "requires_capture", "too early");
  advance(15 * 60); await tick(env);
  assert.equal(S.pis[co.data.paymentIntentId].status, "canceled");
  const st = await state(env, co.data.orderId);
  assert.equal(st.state, "failed"); assert.equal(st.reason, "payment_not_processed");
  // a late webhook can't eject any more
  const evt = { type: "payment_intent.amount_capturable_updated", data: { object: { id: co.data.paymentIntentId } } };
  await call(env, "/webhook/stripe", signed(evt));
  assert.equal(S.bajieRentCalls, 0);
});

test("B: active rentals are never touched by the reconciliation", async () => {
  reset(); const env = makeEnv();
  const { piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(60 * 60); await tick(env);
  assert.equal(S.pis[piId].status, "requires_capture");
});

test("critical alerts are emailed, tradeNo is written to Stripe", async () => {
  reset({ declineOffSession: true }); const env = makeEnv();
  const sent = []; env.SEND_EMAIL = { async send(m) { sent.push(m); } };
  const { piId } = await payAndEject(env);
  assert.equal(S.pis[piId].metadata.tradeNo, "T1");
  S.orders.T1.borrowTime = "x";
  advance(6 * 3600); returnNow(); await tick(env);
  assert.ok(sent.some(m => /unpaid_balance/.test(m.subject)), sent.map(m => m.subject).join(" | "));
});

test("v6.1: one broken rental doesn't stop the cron for the others", async () => {
  reset(); const env = makeEnv();
  await env.RENTALS.put("rental:GS-BROKEN", JSON.stringify({ orderId: "GS-BROKEN", tradeNo: "BOOM", startTs: 1 }));
  const realGet = env.RENTALS.get.bind(env.RENTALS);
  env.RENTALS.get = async (k, t) => { if (k === "history:GS-BROKEN") throw new Error("kv exploded"); return realGet(k, t); };
  S.orders.BOOM = { borrowTime: "x", returnTime: Math.floor(Date.now() / 1000) };
  const { orderId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow();
  await tick(env);
  assert.equal((await state(env, orderId)).state, "ended");
  const al = await call(env, "/admin/alerts?t=adm");
  assert.ok(al.data.alerts.some(a => a.kind === "tick_item_error" && a.orderId === "GS-BROKEN"));
});

test("v6.1: history keeps the PaymentIntent, extra charges and a timeline", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(6 * 3600); returnNow();
  await tick(env);
  const h = await env.RENTALS.get(`history:${orderId}`, "json");
  assert.equal(h.piId, piId);
  assert.equal(h.extraPis.length, 1);
  const types = h.events.map(e => e.type);
  for (const t of ["started", "hold_captured", "extra_charge_ok", "returned"]) assert.ok(types.includes(t), types.join(","));
});

test("v6.1: hold release that fails keeps the rental open and retries", async () => {
  reset(); const env = makeEnv();
  const { orderId, piId } = await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40); returnNow();
  S.failCancel = true;
  await tick(env);
  assert.equal((await state(env, orderId)).state, "active");
  assert.equal(S.pis[piId].status, "requires_capture");
  const al = await call(env, "/admin/alerts?t=adm");
  assert.ok(al.data.alerts.some(a => a.kind === "hold_cancel_failed"));
  S.failCancel = false;
  advance(5 * 60); await tick(env);
  const st = await state(env, orderId);
  assert.equal(st.state, "ended");
  assert.equal(st.priceCents, 0);
  assert.equal(S.pis[piId].status, "canceled");
});

test("v6.2: /checkout is rate-limited per IP", async () => {
  reset(); const env = makeEnv();
  const co = (ip) => call(env, "/checkout", { method: "POST", body: JSON.stringify({ qr: "1644825217" }), headers: { "cf-connecting-ip": ip } });
  for (let i = 0; i < 30; i++) assert.equal((await co("1.2.3.4")).status, 200);
  const blocked = await co("1.2.3.4");
  assert.equal(blocked.status, 429);
  assert.equal(blocked.data.error, "too_many_requests");
  assert.equal((await co("5.6.7.8")).status, 200);          // other IPs unaffected
  advance(600);
  assert.equal((await co("1.2.3.4")).status, 200);          // new window
});

test("v6.2: with TURNSTILE_SECRET set, /checkout needs a valid token", async () => {
  reset(); const env = { ...makeEnv(), TURNSTILE_SECRET: "ts_secret" };
  const co = (ts) => call(env, "/checkout", { method: "POST", body: JSON.stringify({ qr: "1644825217", ts }) });
  const none = await co(undefined);
  assert.equal(none.status, 403); assert.equal(none.data.error, "turnstile_missing");
  const bad = await co("bad-token");
  assert.equal(bad.status, 403); assert.equal(bad.data.error, "turnstile_failed");
  const nPis = Object.keys(S.pis).length;
  assert.equal(nPis, 0);                                    // nothing created at Stripe
  assert.equal((await co("good-token")).status, 200);
});

test("v6.2: without TURNSTILE_SECRET the check is skipped", async () => {
  reset(); const env = makeEnv();
  assert.equal((await call(env, "/checkout", { method: "POST", body: JSON.stringify({ qr: "1644825217" }) })).status, 200);
  assert.equal(S.turnstileCalls || 0, 0);
});

test("price leftovers: /rental reports the 30-min rate", async () => {
  reset(); const env = makeEnv();
  const { orderId } = await payAndEject(env);
  const st = await state(env, orderId);
  assert.equal(st.rateCents, 100); assert.equal(st.blockSec, 1800);
});

test("KV list is paginated (more than 1000 keys)", async () => {
  reset(); const env = makeEnv();
  const kv = env.RENTALS, list = kv.list.bind(kv);
  kv.list = async ({ prefix, cursor }) => {
    const all = (await list({ prefix })).keys; const i = Number(cursor || 0);
    return { keys: all.slice(i, i + 2), list_complete: i + 2 >= all.length, cursor: String(i + 2) };
  };
  for (let i = 0; i < 5; i++) await kv.put(`history:H${i}`, JSON.stringify({ orderId: `H${i}`, endTs: i }));
  const r = await call(env, "/admin/history?t=adm");
  assert.equal(r.data.count, 5);
});

test("v6.3: /lead saves, emails, rejects bad input and bots", async () => {
  reset(); const env = makeEnv();
  const sent = []; env.SEND_EMAIL = { async send(m) { sent.push(m); } };
  const post = (b, ip = "9.9.9.9") => call(env, "/lead", { method: "POST", body: JSON.stringify(b), headers: { "cf-connecting-ip": ip } });
  assert.equal((await post({ name: "Ana" })).status, 400);
  assert.equal((await post({ name: "Ana", email: "nope" })).status, 400);
  const bot = await post({ name: "x", phone: "1", website: "spam.com" });
  assert.equal(bot.status, 200);
  assert.equal(sent.length, 0);
  const ok = await post({ type: "espaco", name: "Ana", business: "Café Central", city: "Porto", phone: "+351 900 000 000", message: "Olá" });
  assert.equal(ok.status, 200);
  assert.equal(sent.length, 1);
  assert.ok(/Café Central/.test(sent[0].subject), sent[0].subject);
  const list = await call(env, "/admin/leads?t=adm");
  assert.equal(list.data.count, 1);
  assert.equal(list.data.leads[0].city, "Porto");
  assert.equal((await call(env, "/admin/leads")).status, 401);
  for (let i = 0; i < 4; i++) assert.equal((await post({ name: "B", phone: "1" })).status, 200);
  assert.equal((await post({ name: "B", phone: "1" })).status, 429);
  assert.equal((await post({ name: "B", phone: "1" }, "8.8.8.8")).status, 200);
});

// ── Stripe Connect payouts (v6.4) ──────────────────────────────────────
async function partnerWithBalance(env) {
  const k = await makePartner(env);
  await payAndEject(env);
  S.orders.T1.borrowTime = "x";
  advance(40 * 60); returnNow(); await tick(env);   // 2€ → 60 cents for the partner
  return k;
}

test("connect: onboarding creates the account once and returns a Stripe link", async () => {
  reset(); const env = makeEnv();
  const k = await makePartner(env);
  assert.equal((await pcall(env, `/partner?k=${k}`)).data.stripe.status, "none");
  assert.equal((await call(env, `/partner/stripe?k=${k}`, { method: "POST" })).status, 401);   // needs PIN
  let r = await pcall(env, `/partner/stripe?k=${k}`, { method: "POST" });
  assert.equal(r.status, 200); assert.equal(r.data.ok, true);
  assert.match(r.data.url, /^https:\/\/connect\.stripe\.com\//);
  assert.equal(S.lastAccount.type, "express"); assert.equal(S.lastAccount.country, "PT");
  r = await pcall(env, `/partner/stripe?k=${k}`, { method: "POST" });
  assert.equal(S.accounts, 1);                                   // same account reused
  assert.equal((await pcall(env, `/partner?k=${k}`)).data.stripe.status, "incomplete");
  S.acctState = { details_submitted: true, payouts_enabled: true, capabilities: { transfers: "active" } };
  assert.equal((await pcall(env, `/partner?k=${k}&stripe=done`)).data.stripe.status, "active");
  const reads = S.accountReads;
  await pcall(env, `/partner?k=${k}&stripe=done`);
  assert.equal(S.accountReads, reads);                           // active → no more reads
});

test("connect: active account → 'Pedir saldo' pays with a transfer", async () => {
  reset(); const env = makeEnv();
  const k = await partnerWithBalance(env);
  await pcall(env, `/partner/stripe?k=${k}`, { method: "POST" });
  S.acctState = { details_submitted: true, payouts_enabled: true, capabilities: { transfers: "active" } };
  await pcall(env, `/partner?k=${k}&stripe=done`);
  const r = await pcall(env, `/partner/payout?k=${k}`, { method: "POST" });
  assert.equal(r.data.ok, true); assert.equal(r.data.paid, true); assert.equal(r.data.cents, 60);
  assert.deepEqual(S.transfers, [{ amount: 60, destination: "acct_1" }]);
  const d = (await pcall(env, `/partner?k=${k}`)).data;
  assert.equal(d.balanceCents, 0); assert.equal(d.paidCents, 60); assert.equal(d.payoutRequest, null);
  assert.equal((await pcall(env, `/partner/payout?k=${k}`, { method: "POST" })).status, 400);   // nothing left
  assert.equal(S.transfers.length, 1);
});

test("connect: transfer fails or account not active → manual request as before", async () => {
  reset(); const env = makeEnv();
  const k = await partnerWithBalance(env);
  await pcall(env, `/partner/stripe?k=${k}`, { method: "POST" });           // incomplete account
  let r = await pcall(env, `/partner/payout?k=${k}`, { method: "POST" });
  assert.equal(r.data.paid, undefined); assert.equal(r.data.payoutRequest.cents, 60);
  assert.equal(S.transfers, undefined);
  await call(env, "/admin/partner/paid?t=adm", { method: "POST", body: JSON.stringify({ k, cents: 0 }) });
  reset(); const env2 = makeEnv();
  const k2 = await partnerWithBalance(env2);
  await pcall(env2, `/partner/stripe?k=${k2}`, { method: "POST" });
  S.acctState = { details_submitted: true, payouts_enabled: true, capabilities: { transfers: "active" } };
  await pcall(env2, `/partner?k=${k2}&stripe=done`);
  S.failTransfer = true;
  r = await pcall(env2, `/partner/payout?k=${k2}`, { method: "POST" });
  assert.equal(r.data.ok, true); assert.equal(r.data.paid, undefined); assert.equal(r.data.payoutRequest.cents, 60);
  assert.equal((await pcall(env2, `/partner?k=${k2}`)).data.paidCents, 0);
});

test("connect: 'Já criei conta' emails GOAT Charge once per 12 h", async () => {
  reset(); const env = makeEnv();
  const sent = []; env.SEND_EMAIL = { async send(m) { sent.push(m); } };
  const k = await makePartner(env);
  assert.equal((await call(env, `/partner/stripe-claim?k=${k}`, { method: "POST", body: "{}" })).status, 401);   // needs PIN
  assert.equal((await pcall(env, `/partner/stripe-claim?k=${k}`, { method: "POST", body: JSON.stringify({ email: "nope" }) })).status, 400);
  let r = await pcall(env, `/partner/stripe-claim?k=${k}`, { method: "POST", body: JSON.stringify({ email: "cafe@exemplo.pt" }) });
  assert.equal(r.data.ok, true); assert.equal(r.data.emailed, true);
  assert.equal(sent.length, 1); assert.ok(/Conta Stripe criada: Café Teste/.test(sent[0].subject), sent[0].subject);
  r = await pcall(env, `/partner/stripe-claim?k=${k}`, { method: "POST", body: "{}" });
  assert.equal(r.data.already, true); assert.equal(sent.length, 1);
  assert.ok((await pcall(env, `/partner?k=${k}`)).data.stripe.claimedTs > 0);
  advance(13 * 3600);
  await pcall(env, `/partner/stripe-claim?k=${k}`, { method: "POST", body: "{}" });
  assert.equal(sent.length, 2);
});
