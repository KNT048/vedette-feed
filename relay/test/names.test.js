// The sealed names route end to end (fake KV, fake GitHub): the relay takes ciphertext of a known size and stores nothing
// that names the sender.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { NAMES_SCHEMA, SEALED_SIZES, validateSealedNames } from "../src/names.js";

const sealed = (size = SEALED_SIZES[0]) => ({ schema: NAMES_SCHEMA, data: Buffer.alloc(size, 7).toString("base64") });

let kv, calls, realFetch;
beforeEach(() => {
  kv = { data: new Map(), async get(k) { return this.data.get(k) ?? null; }, async put(k, v) { this.data.set(k, v); } };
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

const env = () => ({
  RATE_KV: kv, GITHUB_TOKEN: "test-token-value", RATE_SALT: "0123456789abcdef0123456789abcdef",
  FEED_REPO: "KNT048/vedette-feed", FEED_BRANCH: "submissions", RATE_LIMIT_PER_DAY: "2",
});
async function send(body) {
  const request = new Request("https://relay.example.org/v1/submit-names", {
    method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": "198.51.100.23" }, body: JSON.stringify(body),
  });
  const res = await worker.fetch(request, env(), {});
  return { status: res.status, body: JSON.parse(await res.text()) };
}

test("a sealed list is stored as it came, under no sender's id", async () => {
  const body = sealed();
  const r = await send(body);
  assert.equal(r.status, 202);
  assert.deepEqual(r.body, { accepted: 1, rejected: [] });
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /\/contents\/names\/\d{4}\/\d{2}\/\d{2}\/[0-9a-f]{32}\.json$/);
  const stored = JSON.parse(Buffer.from(JSON.parse(calls[0].init.body).content, "base64").toString("utf8"));
  assert.deepEqual(stored, body);
});

test("only ciphertext of a sealed size is taken", () => {
  for (const size of SEALED_SIZES) assert.ok(!validateSealedNames(sealed(size)).error, String(size));
  for (const body of [
    sealed(100), sealed(SEALED_SIZES[0] + 1), { ...sealed(), contributor: "c-abcdefghijklmnopqrstuv" },
    { schema: "vedette.identity.v1", data: sealed().data }, { schema: NAMES_SCHEMA, data: "not base64!" }, { schema: NAMES_SCHEMA }, [], null,
  ]) assert.ok(validateSealedNames(body).error, JSON.stringify(body)?.slice(0, 60));
});

test("a client sends seldom", async () => {
  await send(sealed());
  await send(sealed(SEALED_SIZES[1]));
  assert.equal((await send(sealed())).status, 429);
});
