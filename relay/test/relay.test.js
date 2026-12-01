// The Worker end to end: its exported fetch handler with a fake KV namespace and a fake GitHub.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import worker, { clientAddress, rateLimitKey } from "../src/index.js";
import { MAX_BODY } from "../src/validate.js";

const IP = "198.51.100.23";
const OTHER_IP = "198.51.100.99";
const CONTRIBUTOR = "c-abcdefghijklmnopqrstuv";

function item(patch = {}) {
  return {
    cve: "CVE-2014-6278",
    product: { cpe: "cpe:2.3:a:gnu:bash", purl: "pkg:generic/bash" },
    line: "5.3",
    verdict: "not_affected",
    scope: { fixed_in: "4.3.30", introduced: "", last_affected: "", note: "later train than every stated fix" },
    basis: "inferred",
    url: "https://bugzilla.redhat.com/show_bug.cgi?id=1147414",
    quote: "This parser bug was corrected upstream in bash 4.3p30.",
    quote_check: "tool",
    model: "gpt-4o",
    researched_at: "2026-11-28",
    ranges: [{ introduced: "0", fixed: "4.3.30" }],
    applies_to: "line",
    reason: "released_after_fix",
    record_modified: "2026-11-20T10:15:00Z",
    page_fetched: "2026-11-28",
    line_rule: 1,
    scheme: "dotted/1",
    ...patch,
  };
}

function question(patch = {}) {
  return {
    cve: "CVE-2024-3400",
    product: { cpe: "cpe:2.3:o:paloaltonetworks:pan-os" },
    line: "10.2",
    line_rule: 1,
    cause: "vendor_silent",
    record_modified: "2026-11-20T10:15:00Z",
    asked_at: "2026-11-30",
    ...patch,
  };
}

// submission is a body as the reference encoder writes it: items and questions are always present.
function submission(items, patch = {}) {
  return { schema: "vedette.research.v1", contributor: CONTRIBUTOR, box_version: "0.1.12", items, questions: [], ...patch };
}

class FakeKV {
  constructor() {
    this.data = new Map();
    this.puts = [];
  }
  async get(key) {
    return this.data.has(key) ? this.data.get(key) : null;
  }
  async put(key, value, options) {
    this.puts.push({ key, value, options });
    this.data.set(key, value);
  }
}

let kv;
let calls;
let githubStatus;
let realFetch;

beforeEach(() => {
  kv = new FakeKV();
  calls = [];
  githubStatus = [201];
  realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    const status = githubStatus.length > 1 ? githubStatus.shift() : githubStatus[0];
    return new Response(JSON.stringify({}), { status });
  };
});

afterEach(() => {
  globalThis.fetch = realFetch;
});

function env(extra = {}) {
  return {
    RATE_KV: kv,
    GITHUB_TOKEN: "test-token-value",
    RATE_SALT: "0123456789abcdef0123456789abcdef",
    FEED_REPO: "KNT048/vedette-feed",
    FEED_BRANCH: "submissions",
    RATE_LIMIT_PER_DAY: "4",
    ...extra,
  };
}

function post(body, { ip = IP, type = "application/json", path = "/v1/submit", method = "POST", headers = {} } = {}) {
  const init = { method, headers: { "Content-Type": type, "CF-Connecting-IP": ip, ...headers } };
  if (method !== "GET" && method !== "HEAD" && body !== undefined) init.body = typeof body === "string" ? body : JSON.stringify(body);
  return new Request("https://relay.example.org" + path, init);
}

async function send(body, opts, e = env()) {
  const res = await worker.fetch(post(body, opts), e, {});
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null, headers: res.headers };
}

function written(call) {
  const payload = JSON.parse(call.init.body);
  const bytes = Uint8Array.from(atob(payload.content), (c) => c.charCodeAt(0));
  return { payload, text: new TextDecoder().decode(bytes), file: JSON.parse(new TextDecoder().decode(bytes)) };
}

test("a valid submission is written once, with exactly the validated fields", async () => {
  const r = await send(submission([item()]));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body, { accepted: 1, rejected: [], questions_accepted: 0, questions_rejected: [] });
  assert.equal(calls.length, 1);
  const call = calls[0];
  assert.equal(call.init.method, "PUT");
  const day = new Date().toISOString().slice(0, 10).replaceAll("-", "/");
  assert.match(call.url, new RegExp(`^https://api\\.github\\.com/repos/KNT048/vedette-feed/contents/submissions/${day}/${CONTRIBUTOR}-[0-9a-f]{8}\\.json$`));
  assert.equal(call.init.headers.Authorization, "Bearer test-token-value");
  const { payload, text, file } = written(call);
  assert.equal(payload.branch, "submissions");
  assert.equal(payload.message, "Add a research submission");
  assert.deepEqual(payload.committer, payload.author);
  assert.equal(payload.committer.name, "vedette-feed-relay");
  assert.match(payload.committer.date, /^\d{4}-\d{2}-\d{2}T00:00:00Z$/);
  assert.deepEqual(Object.keys(payload).sort(), ["author", "branch", "committer", "content", "message"]);
  assert.deepEqual(file, submission([item()]));
  assert.equal(text, JSON.stringify(submission([item()])) + "\n", "compact JSON on one line, in the reference field order");
  // the name carries the first 8 hex digits of the SHA-256 of the written bytes
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))), (b) => b.toString(16).padStart(2, "0")).join("");
  assert.ok(call.url.endsWith(`-${digest.slice(0, 8)}.json`));
});

test("the written content is the same with and without the runtime's native base64 encoder", async () => {
  const items = Array.from({ length: 300 }, (_, i) => item({ cve: `CVE-2024-${10000 + i}`, quote: "é ünïcode ✓ " + "q".repeat(200) }));
  await send(submission(items));
  const native = Object.getOwnPropertyDescriptor(Uint8Array.prototype, "toBase64");
  if (native) delete Uint8Array.prototype.toBase64;
  try {
    await send(submission(items), { ip: OTHER_IP });
  } finally {
    if (native) Object.defineProperty(Uint8Array.prototype, "toBase64", native);
  }
  assert.equal(calls.length, 2);
  assert.equal(JSON.parse(calls[0].init.body).content, JSON.parse(calls[1].init.body).content);
  assert.deepEqual(written(calls[1]).file, submission(items));
});

test("an item with an extra field is rejected and never written", async () => {
  const leaky = item({ hostname: "nas01.office", cve: "CVE-2021-44228" });
  const r = await send(submission([item(), leaky]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 1);
  assert.deepEqual(r.body.rejected, [{ index: 1, reason: "unknown field hostname" }]);
  const { text } = written(calls[0]);
  assert.ok(!text.includes("nas01"));
  assert.ok(!text.includes("hostname"));
  assert.ok(!text.includes("CVE-2021-44228"));
});

test("extra fields nested in product, scope or a range are rejected", async () => {
  const r = await send(submission([
    item({ product: { cpe: "cpe:2.3:a:gnu:bash", version: "4.2" } }),
    item({ scope: { fixed_in: "4.3.30", introduced: "", last_affected: "", note: "", installed: "4.2" } }),
    item({ ranges: [{ introduced: "0", fixed: "4.3.30", device: "x" }] }),
  ]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 0);
  assert.deepEqual(r.body.rejected.map((x) => x.index), [0, 1, 2]);
  assert.equal(calls.length, 0, "nothing accepted: nothing written");
  assert.equal(kv.puts.length, 0, "nothing accepted: no rate-limit slot taken");
});

test("an unknown top-level field refuses the submission", async () => {
  const r = await send(submission([item()], { hostname: "nas01" }));
  assert.equal(r.status, 400);
  assert.equal(calls.length, 0);
});

test("schema, contributor, box version and item count are checked", async () => {
  for (const patch of [
    { schema: "vedette.research.v2" },
    { contributor: "c-ABCDEFGHIJKLMNOPQRSTUV" },
    { contributor: "c-abc" },
    { box_version: "0.1.12 build 7" },
    { box_version: 12 },
    { items: [] },
    { items: [], questions: null },
    { items: [], questions: [] },
    { items: null, questions: [question()] },
    { items: "x" },
    { items: Array.from({ length: 501 }, () => null) },
    { questions: "x" },
    { questions: { 0: question() } },
    { questions: Array.from({ length: 501 }, () => null) },
  ]) {
    const r = await send(submission([item()], patch));
    assert.equal(r.status, 400, JSON.stringify(patch).slice(0, 60));
  }
  assert.equal(calls.length, 0);
});

test("a body that is not JSON, not UTF-8 or not an object is a 400", async () => {
  assert.equal((await send("{not json")).status, 400);
  assert.equal((await send("[1,2]")).status, 400);
  const res = await worker.fetch(new Request("https://relay.example.org/v1/submit", {
    method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": IP }, body: new Uint8Array([0x7b, 0xff, 0x7d]),
  }), env(), {});
  assert.equal(res.status, 400);
});

test("a body over 256 KiB is refused, whatever Content-Length says", async () => {
  const big = JSON.stringify(submission([item({ quote: "x" })])).padEnd(MAX_BODY + 1, " ");
  assert.equal((await send(big)).status, 413);
  // a stream without a length header is cut at the cap
  const stream = new ReadableStream({
    start(c) {
      for (let i = 0; i < 40; i++) c.enqueue(new Uint8Array(8192).fill(0x20));
      c.close();
    },
  });
  const req = new Request("https://relay.example.org/v1/submit", {
    method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": IP }, body: stream, duplex: "half",
  });
  assert.equal((await worker.fetch(req, env(), {})).status, 413);
  assert.equal(calls.length, 0);
});

test("a body of exactly 256 KiB is read", async () => {
  const exact = JSON.stringify(submission([item()])).padEnd(MAX_BODY, " ");
  assert.equal((await send(exact)).status, 202);
});

test("the fifth submission from one address on one day is a 429; another address is not limited", async () => {
  for (let i = 0; i < 4; i++) {
    const r = await send(submission([item({ line_rule: i + 1 })]));
    assert.equal(r.status, 202, `submission ${i + 1}`);
  }
  const fifth = await send(submission([item({ line_rule: 9 })]));
  assert.equal(fifth.status, 429);
  assert.ok(Number(fifth.headers.get("Retry-After")) > 0);
  assert.equal(calls.length, 4);
  const other = await send(submission([item({ line_rule: 9 })]), { ip: OTHER_IP });
  assert.equal(other.status, 202);
  assert.equal(calls.length, 5);
});

test("the limit follows the configured value", async () => {
  const e = env({ RATE_LIMIT_PER_DAY: "1" });
  assert.equal((await send(submission([item()]), {}, e)).status, 202);
  assert.equal((await send(submission([item({ line_rule: 2 })]), {}, e)).status, 429);
});

test("addresses in one IPv6 /64 share a limit", async () => {
  const e = env({ RATE_LIMIT_PER_DAY: "1" });
  assert.equal((await send(submission([item()]), { ip: "2001:db8:1:2::1" }, e)).status, 202);
  assert.equal((await send(submission([item()]), { ip: "2001:db8:1:2:aaaa::9" }, e)).status, 429);
  assert.equal((await send(submission([item()]), { ip: "2001:db8:1:3::1" }, e)).status, 202);
});

test("clientAddress reduces IPv6 to its /64 and leaves IPv4 alone", () => {
  const req = (ip) => new Request("https://relay.example.org/", { headers: { "CF-Connecting-IP": ip } });
  assert.equal(clientAddress(req(IP)), IP);
  assert.equal(clientAddress(req("2001:DB8:0001:0002:0:0:0:1")), "2001:db8:1:2::/64");
  assert.equal(clientAddress(req("2001:db8:1:2::")), "2001:db8:1:2::/64");
  assert.equal(clientAddress(req("::ffff:198.51.100.23")), "0:0:0:0::/64");
});

test("neither the written file nor any KV key or value holds the client address", async () => {
  await send(submission([item()]));
  const { text, payload } = written(calls[0]);
  for (const s of [text, JSON.stringify(payload), calls[0].url, ...kv.puts.flatMap((p) => [p.key, p.value, JSON.stringify(p.options)])]) {
    assert.ok(!s.includes(IP), s.slice(0, 80));
    assert.ok(!s.includes("198.51.100"), s.slice(0, 80));
  }
  assert.equal(kv.puts.length, 1);
  assert.match(kv.puts[0].key, /^rate:[0-9a-f]{64}$/);
  assert.equal(kv.puts[0].key, await rateLimitKey(env().RATE_SALT, IP, new Date().toISOString().slice(0, 10)));
  assert.equal(kv.puts[0].options.expirationTtl, 172800);
});

test("the rate-limit key changes with the day and the salt", async () => {
  const a = await rateLimitKey("0123456789abcdef0123456789abcdef", IP, "2026-11-29");
  assert.notEqual(a, await rateLimitKey("0123456789abcdef0123456789abcdef", IP, "2026-11-30"));
  assert.notEqual(a, await rateLimitKey("fedcba9876543210fedcba9876543210", IP, "2026-11-29"));
});

test("invalid cited pages are rejected per item", async () => {
  const urls = [
    "https://203.0.113.8/advisory",
    "https://[2001:db8::1]/advisory",
    "http://example.com/advisory",
    "https://user:secret@example.com/advisory",
    "https://example.com:8443/advisory",
    "https://printer.local/advisory",
    "https://example.com/advisory?access_token=abc",
    "https://example.com/advisory#section",
  ];
  const r = await send(submission([item(), ...urls.map((url) => item({ url }))]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 1);
  assert.deepEqual(r.body.rejected, urls.map((_, i) => ({ index: i + 1, reason: "url" })));
});

test("quotes with control or direction characters are rejected", async () => {
  const quotes = ["fixed in \u202e03.3.4", "fixed\u200b in 4.3.30", "fixed\nin 4.3.30", "fixed\u0000", "a".repeat(301)];
  const r = await send(submission(quotes.map((quote) => item({ quote }))));
  assert.equal(r.body.accepted, 0);
  assert.deepEqual(r.body.rejected.map((x) => x.reason), quotes.map(() => "quote"));
});

test("ranges and applies_to rules", async () => {
  const nine = Array.from({ length: 9 }, (_, i) => ({ introduced: `${i}.0`, fixed: `${i}.1` }));
  const r = await send(submission([
    item({ ranges: nine }),
    item({ applies_to: "ranges", ranges: [] }),
    item({ applies_to: "ranges", ranges: [{ introduced: "5.0" }] }),
    item({ applies_to: "line", line: "" }),
    item({ ranges: [{ introduced: "0", fixed: "1", last_affected: "1" }] }),
    item({ applies_to: "ranges", line: "", ranges: [{ introduced: "0", fixed: "4.3.30" }] }),
    item({ ranges: null }),
  ]));
  assert.deepEqual(r.body.rejected, [
    { index: 0, reason: "ranges: more than 8" },
    { index: 1, reason: "applies_to ranges needs ranges with an end" },
    { index: 2, reason: "applies_to ranges needs ranges with an end" },
    { index: 3, reason: "applies_to line needs a line" },
    { index: 4, reason: "range" },
  ]);
  assert.equal(r.body.accepted, 2);
  const { file } = written(calls[0]);
  assert.deepEqual(file.items[1].ranges, [], "null ranges are written as an empty list");
});

test("CVE, CPE and purl type are normalised and duplicates dropped", async () => {
  const r = await send(submission([
    item(),
    item({ cve: " cve-2014-6278 ", product: { cpe: "CPE:2.3:A:GNU:BASH", purl: "PKG:Generic/bash" } }),
    item({ product: { purl: "pkg:generic/Bash" } }),
  ]));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body.accepted, 1);
  assert.deepEqual(r.body.rejected, [{ index: 1, reason: "duplicate of item 0" }, { index: 2, reason: "product.purl" }]);
  assert.equal(written(calls[0]).file.items.length, 1);
});

test("optional empties are omitted as the reference encoder omits them", async () => {
  await send(submission([item({ product: { cpe: "cpe:2.3:a:gnu:bash", purl: "" }, ranges: [{ introduced: "5.0", fixed: "", last_affected: "5.0.2" }] })]));
  const { file } = written(calls[0]);
  assert.deepEqual(file.items[0].product, { cpe: "cpe:2.3:a:gnu:bash" });
  assert.deepEqual(file.items[0].ranges, [{ introduced: "5.0", last_affected: "5.0.2" }]);
});

test("a GitHub failure is a 503 the box retries", async () => {
  githubStatus = [500];
  const r = await send(submission([item()]));
  assert.equal(r.status, 503);
  assert.ok(r.headers.get("Retry-After"));
});

test("a GitHub conflict is tried again", async () => {
  githubStatus = [409, 201];
  assert.equal((await send(submission([item()]))).status, 202);
  assert.equal(calls.length, 2);
});

test("a file that already exists counts as written", async () => {
  githubStatus = [422, 200];
  assert.equal((await send(submission([item()]))).status, 202);
  assert.equal(calls[1].init.method, "GET");
  assert.match(calls[1].url, /\?ref=submissions$/);
});

test("a KV write failure refuses the submission before anything is written", async () => {
  kv.put = async () => {
    throw new Error("quota");
  };
  assert.equal((await send(submission([item()]))).status, 503);
  assert.equal(calls.length, 0);
});

test("only POST /v1/submit exists", async () => {
  assert.equal((await send(undefined, { path: "/" , method: "GET" })).status, 404);
  assert.equal((await send(submission([item()]), { path: "/v1/submit/" })).status, 404);
  assert.equal((await send(submission([item()]), { path: "/v2/submit" })).status, 404);
  const get = await send(undefined, { method: "GET" });
  assert.equal(get.status, 405);
  assert.equal(get.headers.get("Allow"), "POST");
  assert.equal((await send(submission([item()]), { method: "PUT" })).status, 405);
  assert.equal((await send(submission([item()]), { type: "text/plain" })).status, 415);
  assert.equal((await send(submission([item()]), { type: "application/json; charset=utf-8" })).status, 202);
});

test("a relay without its secrets or KV refuses with 503", async () => {
  for (const missing of ["GITHUB_TOKEN", "RATE_SALT", "RATE_KV", "FEED_REPO"]) {
    const e = env();
    delete e[missing];
    assert.equal((await send(submission([item()]), {}, e)).status, 503, missing);
  }
  assert.equal((await send(submission([item()]), {}, env({ RATE_SALT: "short" }))).status, 503);
  assert.equal(calls.length, 0);
});

test("the answer is what the box parses", async () => {
  const r = await send(submission([item(), item({ verdict: "unsure" })], { questions: [question(), question({ cause: "ai_budget" })] }));
  assert.equal(r.status, 202);
  // accepted and rejected keep their meaning (items) for a box that reads only them
  assert.deepEqual(Object.keys(r.body), ["accepted", "rejected", "questions_accepted", "questions_rejected"]);
  assert.equal(r.body.accepted, 1);
  assert.equal(r.body.questions_accepted, 1);
  for (const x of [...r.body.rejected, ...r.body.questions_rejected]) {
    assert.ok(Number.isInteger(x.index));
    assert.ok(x.reason.length <= 64 && /^[ -~]+$/.test(x.reason));
  }
});

test("items without a valid scheme are rejected", async () => {
  const { scheme: _, ...noScheme } = item();
  const r = await send(submission([item(), noScheme, item({ scheme: "Dotted/1" }), item({ scheme: "esxi/1" })]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 2);
  assert.deepEqual(r.body.rejected, [{ index: 1, reason: "scheme" }, { index: 2, reason: "scheme" }]);
  assert.deepEqual(written(calls[0]).file.items.map((x) => x.scheme), ["dotted/1", "esxi/1"]);
});

test("an item whose quote a person checked is refused: a box never sends one", async () => {
  const r = await send(submission([item({ quote_check: "person" })], { questions: [question()] }));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body.rejected, [{ index: 0, reason: "quote_check" }]);
  const { text, file } = written(calls[0]);
  assert.deepEqual(file.items, []);
  assert.ok(!text.includes("person"));
});

test("questions alone are written, with exactly their validated fields", async () => {
  const qs = [question(), question({ cause: "page_unreadable", product: { purl: "pkg:npm/lodash" }, line: "" })];
  const r = await send(submission([], { questions: qs }));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body, { accepted: 0, rejected: [], questions_accepted: 2, questions_rejected: [] });
  assert.equal(calls.length, 1);
  assert.equal(kv.puts.length, 1, "a written submission takes a rate-limit slot");
  const { file } = written(calls[0]);
  assert.deepEqual(file, submission([], { questions: qs }));
  assert.deepEqual(Object.keys(file.questions[0]), ["cve", "product", "line", "line_rule", "cause", "record_modified", "asked_at"]);
});

test("items and questions are written together in one file", async () => {
  const r = await send(submission([item()], { questions: [question()] }));
  assert.equal(r.status, 202);
  assert.equal(calls.length, 1);
  assert.deepEqual(written(calls[0]).file, submission([item()], { questions: [question()] }));
});

test("a submission without the questions field is read as one without questions", async () => {
  const { questions: _, ...body } = submission([item()]);
  assert.equal((await send(body)).status, 202);
  assert.deepEqual(written(calls[0]).file, submission([item()]));
  assert.equal((await send(submission([item({ line_rule: 2 })], { questions: null }))).status, 202);
  assert.deepEqual(written(calls[1]).file.questions, []);
});

test("a question with an extra field at any level is rejected and never written", async () => {
  const r = await send(submission([], {
    questions: [
      question(),
      question({ installed_version: "10.2.9", cve: "CVE-2021-44228" }),
      question({ product: { cpe: "cpe:2.3:o:paloaltonetworks:pan-os", version: "10.2.9" } }),
      question({ verdict: "affected" }),
      question({ CVE: "CVE-2024-3400" }),
    ],
  }));
  assert.equal(r.status, 202);
  assert.equal(r.body.questions_accepted, 1);
  assert.deepEqual(r.body.questions_rejected, [
    { index: 1, reason: "unknown field installed_version" },
    { index: 2, reason: "unknown field product.version" },
    { index: 3, reason: "unknown field verdict" },
    { index: 4, reason: "unknown field CVE" },
  ]);
  const { text } = written(calls[0]);
  assert.ok(!text.includes("10.2.9"));
  assert.ok(!text.includes("CVE-2021-44228"));
});

test("only causes about the product's public evidence are accepted", async () => {
  const fromBox = ["needs_reading", "ai_budget", "needs_person", "version_needed", "identity_unproven", "distro_silent", ""];
  const onWire = ["vendor_silent", "page_unreadable", "ai_unsure", "pending_nvd"];
  const r = await send(submission([], { questions: [...onWire, ...fromBox].map((cause) => question({ cause })) }));
  assert.equal(r.body.questions_accepted, onWire.length);
  assert.deepEqual(r.body.questions_rejected, fromBox.map((_, i) => ({ index: onWire.length + i, reason: "cause" })));
  assert.deepEqual(written(calls[0]).file.questions.map((q) => q.cause), onWire);
});

test("question fields are validated in the reference order", async () => {
  const r = await send(submission([], {
    questions: [
      question({ cve: "CVE-24-1" }),
      question({ product: {} }),
      question({ product: { cpe: "cpe:2.3:o:paloaltonetworks:pan-os:10.2" } }),
      question({ product: { purl: "pkg:npm/lodash@4.17.20" } }),
      question({ line: "10.2/x" }),
      question({ line_rule: 0, cause: "x" }),
      question({ record_modified: "2026-11-20", asked_at: "" }),
      question({ asked_at: "2026-11-30T08:00:00Z" }),
      question({ line_rule: "1" }),
    ],
  }));
  assert.equal(r.body.questions_accepted, 0);
  assert.deepEqual(r.body.questions_rejected.map((x) => x.reason), [
    "cve", "product: no standard id", "product.cpe", "product.purl", "line", "line_rule", "record_modified", "asked_at",
    "line_rule: not an integer",
  ]);
  assert.equal(calls.length, 0, "nothing accepted: nothing written");
  assert.equal(kv.puts.length, 0, "nothing accepted: no rate-limit slot taken");
});

test("a line_rule written with a fraction or an exponent refuses the whole body", async () => {
  for (const literal of ["1.5", "1.0", "1e0", "-1E2"]) {
    const body = JSON.stringify(submission([item()], { questions: [question()] })).replace('"line_rule":1,"cause"', `"line_rule":${literal},"cause"`);
    const r = await send(body);
    assert.equal(r.status, 400, literal);
    assert.deepEqual(r.body, { error: "line_rule: not an integer" });
  }
  assert.equal(calls.length, 0);
});

test("a full body of numbers behind a fractional line_rule costs one plain parse", async () => {
  let text = '{"line_rule":1.5,"items":[0';
  while (text.length < MAX_BODY - 4) text += ",0";
  text += "]}";
  const parse = JSON.parse;
  const seen = [];
  JSON.parse = function (...args) {
    seen.push(args.length > 1 && typeof args[1] === "function");
    return parse.apply(this, args);
  };
  let r;
  try {
    r = await send(text);
  } finally {
    JSON.parse = parse;
  }
  assert.equal(r.status, 400);
  assert.deepEqual(seen.filter(Boolean), [], "never a reviver");
  // the same body with an integral line_rule: one plain parse, then refused for its item count
  const plain = [];
  JSON.parse = function (...args) {
    plain.push(args.length > 1 && typeof args[1] === "function");
    return parse.apply(this, args);
  };
  try {
    r = await send(text.replace("1.5", "1"));
  } finally {
    JSON.parse = parse;
  }
  assert.equal(r.status, 400);
  assert.deepEqual(plain.filter(Boolean), [], "never a reviver");
});

test("questions are normalised and duplicates dropped", async () => {
  const r = await send(submission([], {
    questions: [
      question(),
      question({ cve: " cve-2024-3400 ", product: { cpe: "CPE:2.3:O:PaloAltoNetworks:PAN-OS" } }),
      question({ cause: "ai_unsure" }),
      question({ product: { purl: "PKG:NPM/lodash" } }),
      question({ product: { purl: "pkg:npm/lodash" } }),
    ],
  }));
  assert.equal(r.body.questions_accepted, 3);
  assert.deepEqual(r.body.questions_rejected, [{ index: 1, reason: "duplicate of question 0" }, { index: 4, reason: "duplicate of question 3" }]);
  assert.deepEqual(written(calls[0]).file.questions[2].product, { purl: "pkg:npm/lodash" });
});

test("items and questions are counted apart: rejecting one never rejects the other", async () => {
  const r = await send(submission([item({ verdict: "unsure" }), item()], { questions: [question({ cause: "x" }), question()] }));
  assert.deepEqual(r.body, {
    accepted: 1,
    rejected: [{ index: 0, reason: "verdict" }],
    questions_accepted: 1,
    questions_rejected: [{ index: 0, reason: "cause" }],
  });
});

test("a full-size body of 500 questions and items is read and written", async () => {
  const qs = Array.from({ length: 500 }, (_, i) => question({ cve: `CVE-2025-${10000 + i}` }));
  const items = [];
  let body = submission(items, { questions: qs });
  for (let i = 0; ; i++) {
    const next = submission([...items, item({ cve: `CVE-2024-${10000 + i}` })], { questions: qs });
    if (JSON.stringify(next).length > MAX_BODY) break;
    items.push(next.items.at(-1));
    body = next;
  }
  assert.ok(items.length > 100);
  const r = await send(body);
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, items.length);
  assert.equal(r.body.questions_accepted, 500);
  assert.deepEqual(written(calls[0]).file, body);
});

// testdata/relay-files holds files as the relay writes them (items and questions, questions only, items only), laid
// out as the aggregator reads a submissions directory. Its decoder is tested on them; here each is sent back to the
// relay, which must write the same bytes under the same name.
test("the relay writes the shared relay-file fixtures byte for byte", async () => {
  const root = new URL("../../testdata/relay-files/2026/12/01/", import.meta.url);
  const names = readdirSync(root).filter((n) => n.endsWith(".json")).sort();
  assert.equal(names.length, 3);
  const shapes = [];
  for (const [i, name] of names.entries()) {
    const text = readFileSync(new URL(name, root), "utf8");
    const r = await send(text.trimEnd(), { ip: `198.51.100.${i + 1}` });
    assert.equal(r.status, 202, name);
    const call = calls.at(-1);
    assert.ok(call.url.endsWith("/" + name), `${call.url} is not ${name}`);
    assert.equal(written(call).text, text, name);
    const file = JSON.parse(text);
    assert.equal(r.body.accepted, file.items.length, name);
    assert.equal(r.body.questions_accepted, file.questions.length, name);
    shapes.push([file.items.length > 0, file.questions.length > 0]);
  }
  assert.deepEqual(shapes.sort(), [[false, true], [true, false], [true, true]], "items and questions, questions only, items only");
});
