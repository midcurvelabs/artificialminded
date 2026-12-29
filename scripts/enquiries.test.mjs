// node --test scripts/enquiries.test.mjs (Node 22.15+). No network, real credentials or submissions.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test, afterEach } from "node:test";
import { promises as fs } from "node:fs";

process.env.NODE_ENV = "production";
process.env.NEXT_PUBLIC_BASE_URL = "https://fixture.invalid";
delete process.env.AM_STORE_URL;
delete process.env.AM_STORE_TOKEN;
delete process.env.POSTHOG_KEY;
delete process.env.MAIL_FROM;
process.env.AM_NOTIFY_TO = "notify@example.invalid";
delete process.env.NEXT_PUBLIC_SPRINT_CAL_URL;

// Resolve the same TypeScript aliases as Next. Re-evaluate the server config for each fixture.
let run = 0;
registerHooks({
  resolve(id, ctx, next) {
    if (id === "next/server") return next("next/server.js", ctx);
    if (id.startsWith("@/lib/")) return next(new URL("../" + id.slice(2) + ".ts?run=" + run, import.meta.url).href, ctx);
    if (id.startsWith("./") && ctx.parentURL?.startsWith(new URL("../lib/", import.meta.url).href))
      return next(new URL(id + ".ts?run=" + run, ctx.parentURL).href, ctx);
    return next(id, ctx);
  },
});
const consent = await import("../lib/consent.ts");
const email = "fixture_name+test@example.invalid";
const sprint = { kind: "sprint", lang: "nl", name: "Fixture", agency: "Sample", bottleneck: "test note" };
const free = { kind: "free", source: "free/claude-code-skills" };
const owner = { result: "fine", answers: { q1: 0, q2: 1 } };
const flows = [sprint, free, owner, null]; // null = deletion request

let calls, rows, logs, disk, letters;
afterEach(() => {
  assert.equal(disk, 0);
  assert.ok(logs.every(args => args.length === 1 && /^\[[a-z:/-]+\]$/.test(args[0])), "unexpected log payload");
});

async function fixture(t, { url = true, key = true, mail = "ok", db = "ok" } = {}) {
  process.env.SUPABASE_URL = url ? "https://db.invalid" : "";
  process.env.SUPABASE_SERVICE_ROLE_KEY = key ? "fixture" : " ";
  process.env.RESEND_API_KEY = mail === "missing" ? "" : "fixture";
  calls = []; rows = []; logs = []; letters = []; disk = 0;
  for (const method of ["error", "log", "warn"]) t.mock.method(console, method, (...args) => logs.push(args));
  for (const method of ["readFile", "mkdir", "writeFile"]) {
    const original = fs[method];
    t.mock.method(fs, method, (...args) => {
      if (String(args[0]).includes(".data/") || String(args[0]).endsWith("/.data")) {
        disk++;
        throw Error("local storage attempted");
      }
      return original(...args);
    });
  }
  t.mock.method(globalThis, "fetch", async (url, init) => {
    const { pathname, searchParams, origin } = new URL(url);
    const method = init.method || "GET";
    calls.push(method + " " + pathname);
    if (origin === "https://api.resend.com") {
      letters.push(JSON.parse(init.body));
      if (mail === "throw") throw Error(email);
      if (mail === "reject") return new Response(null, { status: 403 });
      return Response.json(mail === "ok" ? { id: "fixture" } : {});
    }
    if (origin !== "https://db.invalid" || db === "throw") throw Error(email);
    if (db === method) return new Response(null, { status: 500 });
    if (method === "POST") {
      if (db === "html") return new Response("<html/>");
      rows.push(JSON.parse(init.body));
      return new Response(null, { status: 201 });
    }
    if (method === "GET") return Response.json(rows.filter(r => "eq." + r.token === searchParams.get("token")));
    if (method === "DELETE") rows = rows.filter(r => r.token || "eq." + r.email !== searchParams.get("email"));
    if (method === "PATCH") {
      if (db === "no-match") return Response.json([]);
      const update = JSON.parse(init.body);
      Object.assign(rows.find(r => "eq." + r.token === searchParams.get("token")), update);
      return Response.json([update]);
    }
    return new Response(null, { status: 204 });
  });
  const load = path => import("../" + path + ".ts?run=" + run);
  run++;
  const { EMAIL_ON } = await load("lib/free");
  assert.equal(EMAIL_ON, url && key);
  const lead = await load("app/api/lead/route");
  const deletion = await load("app/api/delete-my-data/route");
  const confirmation = await load("app/api/delete-my-data/confirm/route");
  return {
    async post(flow, tick = true) {
      const body = flow ? { email, consent: tick, ...flow } : { email };
      const res = await (flow ? lead : deletion).POST(new Request("https://fixture.invalid", {
        method: "POST", body: JSON.stringify(body),
      }));
      return { status: res.status, data: await res.json() };
    },
    async confirm(token) {
      assert.equal(confirmation.GET, undefined);
      const res = await confirmation.POST(new Request("https://fixture.invalid/confirm", {
        method: "POST", body: new URLSearchParams({token}),
      }));
      return new URL(res.headers.get("location")).searchParams.get("status");
    },
  };
}

test("all lead types require explicit boolean consent", async t => {
  const { post } = await fixture(t);
  for (const flow of [sprint, free, owner]) for (const tick of [false, null, "true"]) {
    assert.equal((await post(flow, tick)).status, 400);
  }
  assert.deepEqual(calls, []);
});

for (const options of [{ url: false, key: false }, { url: false }, { key: false }, { db: "POST" }, { db: "throw" }, { db: "html" }]) {
  test("no success, mail or file fallback " + JSON.stringify(options), async t => {
    const { post, confirm } = await fixture(t, options);
    for (const flow of flows) {
      const { status, data } = await post(flow);
      assert.equal(status, 503);
      assert.ok(!data.ok && !data.saved);
    }
    assert.equal(rows.length, 0);
    assert.ok(calls.every(c => c.startsWith("POST /rest/v1/")));
    if (!options.db) {
      assert.equal(await confirm("a".repeat(64)), "error");
      assert.deepEqual(calls, []);
    }
  });
}

test("correct consent, sources and mail order, guides remain capture only", async t => {
  const { post } = await fixture(t);
  for (const [flow, source, text, version, marketing] of [
    [sprint, "sprint:nl", consent.SPRINT_CONSENT_TEXT_NL, consent.SPRINT_CONSENT_VERSION, false],
    [{ ...sprint, lang: "en" }, "sprint:en", consent.SPRINT_CONSENT_TEXT_EN, consent.SPRINT_CONSENT_VERSION, false],
    [free, free.source, consent.FREE_CONSENT_TEXT, consent.FREE_CONSENT_VERSION, true],
    [owner, "owner-test", consent.CONSENT_TEXT, consent.CONSENT_VERSION, true],
  ]) {
    calls.length = 0;
    const { data } = await post(flow);
    assert.equal(data.ok, true);
    assert.equal(data.mailAccepted, flow === free ? undefined : true);
    assert.deepEqual(calls, ["POST /rest/v1/am_leads", ...(flow === free ? [] : ["POST /emails"])]);
    const r = rows.at(-1);
    assert.deepEqual([r.email, r.source, r.consent_text, r.consent_version, r.marketing_consent], [email, source, text, version, marketing]);
    assert.ok(Date.parse(r.consented_at));
  }
});

for (const mail of ["missing", "reject", "throw", "empty"]) {
  test("stored once even when mail is " + mail, async t => {
    const { post } = await fixture(t, { mail });
    for (const flow of [sprint, owner]) {
      assert.deepEqual(await post(flow), { status: 200, data: { ok: true, mailAccepted: false } });
    }
    const { status, data } = await post(null);
    assert.equal(status, 503);
    assert.ok(data.saved && !data.ok && data.mailAccepted === false);
    assert.equal(rows.length, 3);
    assert.equal(rows[0].answers.bottleneck, sprint.bottleneck);
    assert.equal(rows[1].result, owner.result);
    assert.ok(rows[2].token && !rows[2].completed_at);
    assert.equal(calls.filter(c => c.endsWith("/emails")).length, mail === "missing" ? 0 : 3);
    assert.equal(logs.length, 3);
  });
}

for (const db of ["GET", "DELETE", "PATCH", "no-match", "ok"]) {
  test("deletion confirmation " + db, async t => {
    const { post, confirm } = await fixture(t, { db });
    await post(free);
    await post({ ...free, email: email.replace("_", "x") });
    assert.deepEqual(await post(null), { status: 200, data: { ok: true, mailAccepted: true } });
    assert.deepEqual(calls.slice(-2), ["POST /rest/v1/am_deletion_requests", "POST /emails"]);
    const request = rows.at(-1);
    assert.equal(await confirm(request.token), db === "ok" ? "done" : "error");
    if (db === "ok") {
      assert.ok(request.completed_at && request.email === email);
      assert.equal(rows.length, 2);
      assert.equal(rows[0].email, email.replace("_", "x"));
      assert.equal(await confirm(request.token), "invalid");
    }
  });
}
test("no analytics fallback logging", async t => {
  await fixture(t);
  const { POST } = await import("../app/api/t/route.ts");
  await POST(new Request("https://fixture.invalid", { method: "POST",
    body: JSON.stringify({ keyword: "sprint", event: "sprint_view", referrer: email }) }));
  assert.deepEqual(logs, []);
  assert.deepEqual(calls, []);
});

test("partial or non-HTTPS private settings never fall through to Supabase", async t => {
  await fixture(t);
  for (const [url,token] of [["https://private.invalid",""],["","stub"],["http://127.0.0.1:18474","stub"]]) {
    process.env.AM_STORE_URL=url;
    process.env.AM_STORE_TOKEN=token;
    const store=await import("../lib/store.ts?partial="+(++run));
    assert.equal(store.CAN_STORE,false);
    await assert.rejects(() => store.saveLead({email}),/Storage unavailable/);
  }
  assert.deepEqual(calls,[]);
  delete process.env.AM_STORE_URL;
  delete process.env.AM_STORE_TOKEN;
});

test("Sprint alerts route directly and deletion links require explicit POST", async t => {
  const {post} = await fixture(t);
  await post(sprint);
  await post(owner);
  await post(null);
  assert.equal(letters[0].to,"notify@example.invalid");
  assert.equal(letters[0].reply_to,email);
  for (const msg of letters.slice(1)) {
    assert.equal(msg.to,email);
    assert.equal(msg.reply_to,"hello@artificialminded.com");
  }
  assert.ok(letters[2].html.includes("/delete-my-data#confirm="));
  assert.ok(!letters[2].html.includes("?token="));
});

async function optoutFixture(t, issue = true, mail = "ok") {
  await fixture(t, {mail});
  process.env.AM_STORE_URL = "https://dm.artificialminded.com/_am/v1";
  const claims = {role:"am_writer", aud:"am-enquiries", exp:Math.floor(Date.now()/1000)+3600};
  process.env.AM_STORE_TOKEN = "fixture."+Buffer.from(JSON.stringify(claims)).toString("base64url")+".stub";
  const rpc = [];
  const original = globalThis.fetch;
  t.mock.method(globalThis,"fetch",async (url, opts) => {
    if (!url.startsWith(process.env.AM_STORE_URL || "https://dm.artificialminded.com/")) return original(url, opts);
    rpc.push([new URL(url).pathname.split("/").pop(),JSON.parse(opts.body)]);
    if (issue === "error") return new Response(null,{status:503});
    return Response.json(issue);
  });
  const form = await import("../app/api/unsubscribe/route.ts?run=" + (++run));
  const click = await import("../app/api/unsubscribe/one-click/[token]/route.ts?run=" + run);
  t.after(() => { delete process.env.AM_STORE_URL; delete process.env.AM_STORE_TOKEN; });
  const request = data => form.POST(new Request("https://fixture.invalid/api/unsubscribe",{
    method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify(data),
  }));
  return {rpc,click,request};
}

test("opt-out email contains matching one-click and manual links, only a digest goes to storage",async t=>{
  const {request,rpc,click}=await optoutFixture(t);
  assert.equal((await request({email})).status,200);
  assert.equal(letters.length,1);
  const msg=letters[0];
  const token=msg.html.match(/#confirm=([a-f0-9]{64})/)[1];
  assert.equal(msg.headers["List-Unsubscribe"],"<https://fixture.invalid/api/unsubscribe/one-click/"+token+">");
  assert.equal(msg.headers["List-Unsubscribe-Post"],"List-Unsubscribe=One-Click");
  assert.equal(rpc[0][0],"issue_optout");
  assert.equal(rpc[0][1].target_email,email);
  assert.notEqual(rpc[0][1].digest_hex,token);
  const ctx={params:Promise.resolve({token})};
  const url="https://fixture.invalid/api/unsubscribe/one-click/"+token;
  assert.equal((await click.GET(new Request(url),ctx)).status,303);
  assert.equal((await click.POST(new Request(url,{method:"POST"}),ctx)).status,400);
  assert.equal(rpc.length,1);
  for(const body of [new URLSearchParams(),new FormData()]){
    body.set("List-Unsubscribe","One-Click");
    assert.equal((await click.POST(new Request(url,{method:"POST",body}),ctx)).status,200);
  }
  assert.equal((await request({token})).status,200);
  assert.equal(rpc.length,4);
  for(const entry of rpc.slice(1))assert.deepEqual(entry,["confirm_optout",{confirmation:token}]);
});

test("unknown addresses receive no email and invalid or expired links never confirm",async t=>{
  const {request,rpc}=await optoutFixture(t,false);
  assert.equal((await request({email})).status,200);
  assert.equal(letters.length,0);
  assert.equal((await request({token:"broken"})).status,400);
  assert.equal((await request({token:"a".repeat(64)})).status,400);
  assert.equal(rpc.length,2);
});
for (const failure of ["store","mail"]) test("unsubscribe reports "+failure+" failure",async t=>{
  const {request}=await optoutFixture(t,failure==="store"?"error":true,"reject");
  assert.equal((await request({email})).status,503);
  assert.equal(letters.length,failure==="store"?0:1);
  if(failure==="store") assert.equal((await request({token:"c".repeat(64)})).status,503);
});
