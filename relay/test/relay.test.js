// The Worker end to end: its exported fetch handler with a fake KV namespace and a fake GitHub.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import worker, { clientAddress, rateLimitKey } from "../src/index.js";
import { MAX_BODY } from "../src/validate.js";

const IP = "198.51.100.23";
const OTHER_IP = "198.51.100.99";
const CONTRIBUTOR = "c-abcdefghijklmnopqrstuv";

function claim(patch = {}) {
  return {
    cve: "CVE-2014-6278",
    product: { cpe: "cpe:2.3:a:gnu:bash", purl: "pkg:generic/bash" },
    scheme: "dotted/1",
    status: "affected",
    scope: "range",
    introduced: "0",
    fixed: "4.3p30",
    last_affected: "",
    url: "https://bugzilla.redhat.com/show_bug.cgi?id=1147414",
    quote: "This parser bug was corrected upstream in bash 4.3p30.",
    quote_check: "tool",
    model: "gpt-4o",
    researched_at: "2026-11-28",
    record_modified: "2026-11-20T10:15:00Z",
    ...patch,
  };
}

// submission is a body as the reference encoder writes it.
function submission(claims, patch = {}) {
  return { schema: "vedette.research.v2", contributor: CONTRIBUTOR, box_version: "0.1.12", claims, ...patch };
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
  const r = await send(submission([claim()]));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body, { accepted: 1, rejected: [] });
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
  assert.deepEqual(file, submission([claim()]));
  assert.equal(text, JSON.stringify(submission([claim()])) + "\n", "compact JSON on one line, in the reference field order");
  // the name carries the first 8 hex digits of the SHA-256 of the written bytes
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))), (b) => b.toString(16).padStart(2, "0")).join("");
  assert.ok(call.url.endsWith(`-${digest.slice(0, 8)}.json`));
});

test("the written content is the same with and without the runtime's native base64 encoder", async () => {
  const claims = Array.from({ length: 300 }, (_, i) => claim({ cve: `CVE-2024-${10000 + i}`, quote: "é ünïcode ✓ " + "q".repeat(200) }));
  await send(submission(claims));
  const native = Object.getOwnPropertyDescriptor(Uint8Array.prototype, "toBase64");
  if (native) delete Uint8Array.prototype.toBase64;
  try {
    await send(submission(claims), { ip: OTHER_IP });
  } finally {
    if (native) Object.defineProperty(Uint8Array.prototype, "toBase64", native);
  }
  assert.equal(calls.length, 2);
  assert.equal(JSON.parse(calls[0].init.body).content, JSON.parse(calls[1].init.body).content);
  assert.deepEqual(written(calls[1]).file, submission(claims));
});

test("a claim with an extra field is rejected and never written", async () => {
  const leaky = claim({ hostname: "nas01.office", cve: "CVE-2021-44228" });
  const r = await send(submission([claim(), leaky]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 1);
  assert.deepEqual(r.body.rejected, [{ index: 1, reason: "unknown field hostname" }]);
  const { text } = written(calls[0]);
  assert.ok(!text.includes("nas01"));
  assert.ok(!text.includes("hostname"));
  assert.ok(!text.includes("CVE-2021-44228"));
});

test("extra fields nested in product are rejected", async () => {
  const r = await send(submission([
    claim({ product: { cpe: "cpe:2.3:a:gnu:bash", version: "4.2" } }),
    claim({ installed: "4.2" }),
    claim({ line: "5.3", verdict: "affected" }),
  ]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 0);
  assert.deepEqual(r.body.rejected.map((x) => x.index), [0, 1, 2]);
  assert.equal(calls.length, 0, "nothing accepted: nothing written");
  assert.equal(kv.puts.length, 0, "nothing accepted: no rate-limit slot taken");
});

test("an unknown top-level field refuses the submission", async () => {
  const r = await send(submission([claim()], { hostname: "nas01" }));
  assert.equal(r.status, 400);
  assert.equal(calls.length, 0);
});

test("schema, contributor, box version and claim count are checked", async () => {
  for (const patch of [
    { schema: "vedette.research.v1" },
    { contributor: "c-ABCDEFGHIJKLMNOPQRSTUV" },
    { contributor: "c-abc" },
    { box_version: "0.1.12 build 7" },
    { box_version: 12 },
    { claims: null },
    { questions: [] },
    { items: [] },
    { claims: "x" },
    { claims: Array.from({ length: 501 }, () => null) },
    { verdicts: [] },
  ]) {
    const r = await send(submission([claim()], patch));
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
  const big = JSON.stringify(submission([claim({ quote: "x" })])).padEnd(MAX_BODY + 1, " ");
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
  const exact = JSON.stringify(submission([claim()])).padEnd(MAX_BODY, " ");
  assert.equal((await send(exact)).status, 202);
});

test("the fifth submission from one address on one day is a 429; another address is not limited", async () => {
  for (let i = 0; i < 4; i++) {
    const r = await send(submission([claim({ introduced: `1.${i}` })]));
    assert.equal(r.status, 202, `submission ${i + 1}`);
  }
  const fifth = await send(submission([claim({ introduced: "9.9" })]));
  assert.equal(fifth.status, 429);
  assert.ok(Number(fifth.headers.get("Retry-After")) > 0);
  assert.equal(calls.length, 4);
  const other = await send(submission([claim({ introduced: "9.9" })]), { ip: OTHER_IP });
  assert.equal(other.status, 202);
  assert.equal(calls.length, 5);
});

test("the limit follows the configured value", async () => {
  const e = env({ RATE_LIMIT_PER_DAY: "1" });
  assert.equal((await send(submission([claim()]), {}, e)).status, 202);
  assert.equal((await send(submission([claim({ introduced: "2.0" })]), {}, e)).status, 429);
});

test("addresses in one IPv6 /64 share a limit", async () => {
  const e = env({ RATE_LIMIT_PER_DAY: "1" });
  assert.equal((await send(submission([claim()]), { ip: "2001:db8:1:2::1" }, e)).status, 202);
  assert.equal((await send(submission([claim()]), { ip: "2001:db8:1:2:aaaa::9" }, e)).status, 429);
  assert.equal((await send(submission([claim()]), { ip: "2001:db8:1:3::1" }, e)).status, 202);
});

test("clientAddress reduces IPv6 to its /64 and leaves IPv4 alone", () => {
  const req = (ip) => new Request("https://relay.example.org/", { headers: { "CF-Connecting-IP": ip } });
  assert.equal(clientAddress(req(IP)), IP);
  assert.equal(clientAddress(req("2001:DB8:0001:0002:0:0:0:1")), "2001:db8:1:2::/64");
  assert.equal(clientAddress(req("2001:db8:1:2::")), "2001:db8:1:2::/64");
  assert.equal(clientAddress(req("::ffff:198.51.100.23")), "0:0:0:0::/64");
});

test("neither the written file nor any KV key or value holds the client address", async () => {
  await send(submission([claim()]));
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

test("invalid cited pages are rejected per claim", async () => {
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
  const r = await send(submission([claim(), ...urls.map((url) => claim({ url }))]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 1);
  assert.deepEqual(r.body.rejected, urls.map((_, i) => ({ index: i + 1, reason: "url" })));
});

test("quotes with control or direction characters are rejected", async () => {
  const quotes = ["fixed in \u202e03.3.4", "fixed\u200b in 4.3.30", "fixed\nin 4.3.30", "fixed\u0000", "a".repeat(301)];
  const r = await send(submission(quotes.map((quote) => claim({ quote }))));
  assert.equal(r.body.accepted, 0);
  assert.deepEqual(r.body.rejected.map((x) => x.reason), quotes.map(() => "quote"));
});

test("range, default and status rules", async () => {
  const r = await send(submission([
    claim({ scope: "default", introduced: "", fixed: "", last_affected: "", status: "unaffected", quote: "Every other release is not affected." }),
    claim({ scope: "default" }),
    claim({ introduced: "" }),
    claim({ fixed: "4.3", last_affected: "4.3" }),
    claim({ fixed: "0" }),
    claim({ introduced: "4.3p30" }),
    claim({ status: "unaffected", fixed: "", last_affected: "" }),
    claim({ status: "unknown" }),
    claim({ scope: "line" }),
    claim({ introduced: "5.0", fixed: "", last_affected: "5.0.2" }),
    claim({ introduced: "5.0", fixed: "", last_affected: "" }),
  ]));
  assert.deepEqual(r.body.rejected, [
    { index: 1, reason: "default: no bounds" },
    { index: 2, reason: "range: no introduced" },
    { index: 3, reason: "range: two ends" },
    { index: 4, reason: "range: an end of 0" },
    { index: 5, reason: "range: empty" },
    { index: 6, reason: "range: unaffected from 0 with no end is a default" },
    { index: 7, reason: "status" },
    { index: 8, reason: "scope" },
  ]);
  assert.equal(r.body.accepted, 3);
});

test("a claim without a quote of 12 characters is rejected", async () => {
  const r = await send(submission([claim({ quote: "too short" }), claim({ quote: "" })]));
  assert.deepEqual(r.body.rejected, [{ index: 0, reason: "quote" }, { index: 1, reason: "quote" }]);
});

test("CVE, CPE and purl type are normalised and duplicates dropped", async () => {
  const r = await send(submission([
    claim(),
    claim({ cve: " cve-2014-6278 ", product: { cpe: "CPE:2.3:A:GNU:BASH", purl: "PKG:Generic/bash" } }),
    claim({ product: { purl: "pkg:generic/Bash" } }),
  ]));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body.accepted, 1);
  assert.deepEqual(r.body.rejected, [{ index: 1, reason: "duplicate of claim 0" }, { index: 2, reason: "product.purl" }]);
  assert.equal(written(calls[0]).file.claims.length, 1);
});

test("optional empties are omitted as the reference encoder omits them", async () => {
  await send(submission([claim({ product: { cpe: "cpe:2.3:a:gnu:bash", purl: "" } })]));
  const { file } = written(calls[0]);
  assert.deepEqual(file.claims[0].product, { cpe: "cpe:2.3:a:gnu:bash" });
  assert.equal(file.claims[0].last_affected, "", "a bound is always written");
});

test("a GitHub failure is a 503 the box retries", async () => {
  githubStatus = [500];
  const r = await send(submission([claim()]));
  assert.equal(r.status, 503);
  assert.ok(r.headers.get("Retry-After"));
});

test("a GitHub conflict is tried again", async () => {
  githubStatus = [409, 201];
  assert.equal((await send(submission([claim()]))).status, 202);
  assert.equal(calls.length, 2);
});

test("a file that already exists counts as written", async () => {
  githubStatus = [422, 200];
  assert.equal((await send(submission([claim()]))).status, 202);
  assert.equal(calls[1].init.method, "GET");
  assert.match(calls[1].url, /\?ref=submissions$/);
});

test("a KV write failure refuses the submission before anything is written", async () => {
  kv.put = async () => {
    throw new Error("quota");
  };
  assert.equal((await send(submission([claim()]))).status, 503);
  assert.equal(calls.length, 0);
});

test("only POST /v1/submit exists", async () => {
  assert.equal((await send(undefined, { path: "/" , method: "GET" })).status, 404);
  assert.equal((await send(submission([claim()]), { path: "/v1/submit/" })).status, 404);
  assert.equal((await send(submission([claim()]), { path: "/v2/submit" })).status, 404);
  const get = await send(undefined, { method: "GET" });
  assert.equal(get.status, 405);
  assert.equal(get.headers.get("Allow"), "POST");
  assert.equal((await send(submission([claim()]), { method: "PUT" })).status, 405);
  assert.equal((await send(submission([claim()]), { type: "text/plain" })).status, 415);
  assert.equal((await send(submission([claim()]), { type: "application/json; charset=utf-8" })).status, 202);
});

test("a relay without its secrets or KV refuses with 503", async () => {
  for (const missing of ["GITHUB_TOKEN", "RATE_SALT", "RATE_KV", "FEED_REPO"]) {
    const e = env();
    delete e[missing];
    assert.equal((await send(submission([claim()]), {}, e)).status, 503, missing);
  }
  assert.equal((await send(submission([claim()]), {}, env({ RATE_SALT: "short" }))).status, 503);
  assert.equal(calls.length, 0);
});

test("the answer is what the box parses", async () => {
  const r = await send(submission([claim(), claim({ status: "unsure" })]));
  assert.equal(r.status, 202);
  assert.deepEqual(Object.keys(r.body), ["accepted", "rejected"]);
  assert.equal(r.body.accepted, 1);
  for (const x of r.body.rejected) {
    assert.ok(Number.isInteger(x.index));
    assert.ok(x.reason.length <= 64 && /^[ -~]+$/.test(x.reason));
  }
});

test("claims without a valid scheme are rejected", async () => {
  const { scheme: _, ...noScheme } = claim();
  const r = await send(submission([claim(), noScheme, claim({ scheme: "Dotted/1" }), claim({ scheme: "esxi/1" })]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 2);
  assert.deepEqual(r.body.rejected, [{ index: 1, reason: "scheme" }, { index: 2, reason: "scheme" }]);
  assert.deepEqual(written(calls[0]).file.claims.map((x) => x.scheme), ["dotted/1", "esxi/1"]);
});

test("a claim whose quote a person checked is refused: a box never sends one", async () => {
  const r = await send(submission([claim({ quote_check: "person" }), claim({ cve: "CVE-2014-7169" })]));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body.rejected, [{ index: 0, reason: "quote_check" }]);
  const { text, file } = written(calls[0]);
  assert.deepEqual(file.claims, [claim({ cve: "CVE-2014-7169" })]);
  assert.ok(!text.includes("person"));
});

test("a full-size body of claims is read and written", async () => {
  const claims = [];
  let body = submission(claims);
  for (let i = 0; ; i++) {
    const next = submission([...claims, claim({ cve: `CVE-2024-${10000 + i}`, quote: "q".repeat(300) })]);
    if (JSON.stringify(next).length > MAX_BODY) break;
    claims.push(next.claims.at(-1));
    body = next;
  }
  assert.ok(claims.length > 100 && claims.length <= 500);
  const r = await send(body);
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, claims.length);
  assert.deepEqual(written(calls[0]).file, body);
});

// testdata/relay-files holds files as the relay writes them, laid out as the aggregator reads a submissions
// directory. Each is sent back to the relay, which must write the same bytes under the same name.
test("the relay writes the shared relay-file fixtures byte for byte", async () => {
  const root = new URL("../../testdata/relay-files/2026/12/01/", import.meta.url);
  const names = readdirSync(root).filter((n) => n.endsWith(".json")).sort();
  assert.equal(names.length, 2);
  let ip = 1;
  for (const name of names) {
    const text = readFileSync(new URL(name, root), "utf8");
    const file = JSON.parse(text);
    assert.deepEqual(Object.keys(file), ["schema", "contributor", "box_version", "claims"], name);
    for (const body of [text.trimEnd()]) {
      const r = await send(body, { ip: `198.51.100.${ip++}` });
      assert.equal(r.status, 202, name);
      assert.equal(r.body.accepted, file.claims.length, name);
      const call = calls.at(-1);
      assert.ok(call.url.endsWith("/" + name), `${call.url} is not ${name}`);
      assert.equal(written(call).text, text, name);
    }
  }
});
