// The identity route end to end (fake KV, fake GitHub) and the identity validator.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { MAX_BODY } from "../src/validate.js";
import { checkItem, publicIdentity, validateIdentitySubmission } from "../src/identity.js";

const IP = "198.51.100.23";
const CONTRIBUTOR = "c-abcdefghijklmnopqrstuv";
const PATH = "/v1/submit-identity";

function item(patch = {}) {
  return {
    kind: "software",
    key_version: 1,
    publisher: "videolan",
    name: "vlc media player",
    maps_to: { kind: "cpe", vendor: "videolan", product: "vlc_media_player" },
    cve: "CVE-2019-13615",
    model: "gpt-4o",
    made: "2026-12-10",
    ...patch,
  };
}
function sub(items, patch = {}) {
  return { schema: "vedette.identity.v1", contributor: CONTRIBUTOR, box_version: "1.2.2", items, ...patch };
}
function claim() {
  return {
    cve: "CVE-2014-6278", product: { cpe: "cpe:2.3:a:gnu:bash", purl: "pkg:generic/bash" }, scheme: "dotted/1", status: "affected",
    scope: "range", introduced: "0", fixed: "4.3p30", last_affected: "", url: "https://bugzilla.redhat.com/show_bug.cgi?id=1147414",
    quote: "This parser bug was corrected upstream in bash 4.3p30.", quote_check: "tool", model: "gpt-4o",
    researched_at: "2026-11-28", record_modified: "2026-11-20T10:15:00Z",
  };
}

let kv, calls, realFetch;
beforeEach(() => {
  kv = { data: new Map(), puts: [], async get(k) { return this.data.get(k) ?? null; }, async put(k, v, o) { this.puts.push({ key: k, value: v, options: o }); this.data.set(k, v); } };
  calls = [];
  realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response("{}", { status: 201 });
  };
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

const env = (extra = {}) => ({
  RATE_KV: kv, GITHUB_TOKEN: "test-token-value", RATE_SALT: "0123456789abcdef0123456789abcdef",
  FEED_REPO: "KNT048/vedette-feed", FEED_BRANCH: "submissions", RATE_LIMIT_PER_DAY: "4", ...extra,
});
async function send(body, { path = PATH, type = "application/json", method = "POST" } = {}, e = env()) {
  const init = { method, headers: { "Content-Type": type, "CF-Connecting-IP": IP } };
  if (method === "POST") init.body = typeof body === "string" ? body : JSON.stringify(body);
  const res = await worker.fetch(new Request("https://relay.example.org" + path, init), e, {});
  const t = await res.text();
  return { status: res.status, body: t ? JSON.parse(t) : null };
}
function written(call) {
  const payload = JSON.parse(call.init.body);
  const text = new TextDecoder().decode(Uint8Array.from(atob(payload.content), (c) => c.charCodeAt(0)));
  return { payload, text, file: JSON.parse(text) };
}

test("a valid identity submission is written under identity/, outside the research folder", async () => {
  const r = await send(sub([item()]));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body, { accepted: 1, rejected: [] });
  assert.equal(calls.length, 1);
  const day = new Date().toISOString().slice(0, 10).replaceAll("-", "/");
  assert.match(calls[0].url, new RegExp(`/contents/identity/${day}/${CONTRIBUTOR}-[0-9a-f]{8}\\.json$`));
  assert.ok(!calls[0].url.includes("/submissions/"));
  const { payload, text, file } = written(calls[0]);
  assert.equal(payload.branch, "submissions");
  assert.equal(payload.message, "Add an identity submission");
  assert.deepEqual(file, sub([item()]));
  assert.equal(text, JSON.stringify(sub([item()])) + "\n");
});

test("an item with a private word is rejected and never written", async () => {
  const r = await send(sub([item(), item({ name: "vlc for jsmith", cve: "CVE-2019-13616" })]));
  assert.equal(r.status, 202);
  assert.deepEqual(r.body, { accepted: 1, rejected: [{ index: 1, reason: "words" }] });
  assert.ok(!written(calls[0]).text.includes("jsmith"));
});

test("an unknown top-level key refuses the body", async () => {
  const r = await send(sub([item()], { hostname: "nas01" }));
  assert.equal(r.status, 400);
  assert.equal(calls.length, 0);
});

test("an empty body, a wrong schema and the research schema are 400", async () => {
  assert.equal((await send({})).status, 400);
  assert.equal((await send("")).status, 400);
  assert.equal((await send(sub([item()], { schema: "vedette.research.v2" }))).status, 400);
  assert.equal(calls.length, 0);
});

test("content type, method and size are handled as on the research route", async () => {
  assert.equal((await send(sub([item()]), { type: "text/plain" })).status, 415);
  assert.equal((await send(undefined, { method: "GET" })).status, 405);
  assert.equal((await send("x".repeat(MAX_BODY + 1))).status, 413);
});

test("identity posts use their own rate-limit key and do not take research slots", async () => {
  for (let i = 0; i < 4; i++) assert.equal((await send(sub([item({ cve: `CVE-2019-1000${i}` })]))).status, 202);
  assert.equal((await send(sub([item({ cve: "CVE-2019-19999" })]))).status, 429);
  assert.ok(kv.puts.every((p) => /^rate-identity:[0-9a-f]{64}$/.test(p.key)));
  const research = await send({ schema: "vedette.research.v2", contributor: CONTRIBUTOR, box_version: "1.2.2", claims: [claim()] }, { path: "/v1/submit" });
  assert.equal(research.status, 202);
  assert.match(kv.puts.at(-1).key, /^rate:[0-9a-f]{64}$/);
  assert.match(calls.at(-1).url, /\/contents\/submissions\/\d{4}\//);
  assert.equal(written(calls.at(-1)).file.claims.length, 1);
});

test("nothing accepted writes nothing and takes no slot", async () => {
  const r = await send(sub([item({ kind: "device" })]));
  assert.equal(r.status, 202);
  assert.equal(r.body.accepted, 0);
  assert.equal(calls.length, 0);
  assert.equal(kv.puts.length, 0);
});

test("more than 500 items refuse the body", () => {
  assert.ok(validateIdentitySubmission(sub(Array.from({ length: 501 }, () => null))).error);
  assert.equal(validateIdentitySubmission(sub(Array.from({ length: 500 }, () => null))).rejected.length, 500);
});

test("each item field is checked", () => {
  const bad = [
    [{ extra: 1 }, "unknown field extra"],
    [{ kind: "device" }, "kind"],
    [{ key_version: 2 }, "key_version"],
    [{ key_version: "1" }, "key_version"],
    [{ publisher: "Videolan" }, "publisher"],
    [{ publisher: "video  lan" }, "publisher"],
    [{ name: "" }, "name"],
    [{ name: "vlc " + "a".repeat(200) }, "name"],
    [{ name: "vlc-media" }, "name"],
    [{ name: 5 }, "name"],
    [{ maps_to: { kind: "purl", vendor: "videolan", product: "vlc" } }, "maps_to.kind"],
    [{ maps_to: { kind: "cpe", vendor: "Videolan", product: "vlc" } }, "maps_to.vendor"],
    [{ maps_to: { kind: "cpe", vendor: "videolan", product: "" } }, "maps_to.product"],
    [{ maps_to: { kind: "cpe", vendor: "videolan", product: "vlc", extra: 1 } }, "unknown field maps_to.extra"],
    [{ maps_to: null }, "maps_to"],
    [{ cve: "cve-2019-1" }, "cve"],
    [{ model: "GPT" }, "model"],
    [{ made: "2026-02-30" }, "made"],
    [{ made: "2026-12-1" }, "made"],
  ];
  for (const [patch, reason] of bad) assert.equal(checkItem(item(patch)).reason, reason, JSON.stringify(patch).slice(0, 50));
  assert.equal(checkItem(null).reason, "item is not an object");
  assert.equal(checkItem(item({ maps_to: { kind: "cpe", vendor: "a\\.b", product: "vlc" } })).reason, "words");
  assert.ok(checkItem(item()).item);
  assert.ok(checkItem(item({ made: "2028-02-29" })).item);
  assert.equal(checkItem(item({ made: "2027-02-29" })).reason, "made");
});

test("a kev key may hold spaces; the same key as a cpe is rejected; spaces must be single and inside", () => {
  const kev = { kind: "kev", vendor: "ivanti", product: "connect secure" };
  assert.ok(checkItem(item({ name: "ivanti connect secure", publisher: "ivanti", maps_to: kev })).item);
  assert.equal(checkItem(item({ name: "ivanti connect secure", publisher: "ivanti", maps_to: { ...kev, kind: "cpe" } })).reason, "maps_to.product");
  for (const product of ["connect  secure", " connect secure", "connect secure "]) {
    assert.equal(checkItem(item({ name: "ivanti connect secure", publisher: "ivanti", maps_to: { ...kev, product } })).reason, "maps_to.product", product);
  }
  assert.ok(checkItem(item({ name: "acme tool", publisher: "", maps_to: { kind: "kev", vendor: "acme", product: "o'neil (x)/y&z+" } })).item);
});

test("the public-word rule: product words, 4-letter parts of the joined form and generic words pass; any other word fails", () => {
  const k = { kind: "cpe", vendor: "palo_alto_networks", product: "pan-os" };
  assert.ok(publicIdentity("palo alto networks", "pan os", k));
  assert.ok(publicIdentity("paloalto", "panos client", k)); // a part of the joined form, then a generic word
  assert.ok(publicIdentity("", "pan os for windows enterprise edition", k));
  assert.ok(!publicIdentity("", "pan os of jsmith", k));
  assert.ok(!publicIdentity("", "", k));
  const vlc = { kind: "record", vendor: "videolan", product: "vlcmediaplayer" };
  assert.ok(publicIdentity("videolan", "vlc", vlc)); // the first three letters of a key written as one word
  assert.ok(!publicIdentity("videolan", "mediaplayer abc", vlc));
  assert.ok(!publicIdentity("acme", "pan os", k), "a word of 4 letters that is not part of the key");
  assert.ok(!publicIdentity("", "pan os xyz", k), "a word shorter than 4 letters that is not a key word");
});
