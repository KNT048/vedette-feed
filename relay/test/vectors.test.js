// The shared vectors: the relay's verdict on every claim matches the one recorded in the files,
// which the reference implementation is checked against as well. aggregator_expect and aggregator_reason are the
// aggregator's stricter verdict (known schemes, canonical bounds, bounds named by the quote): the relay checks only their shape and ignores them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkClaim } from "../src/validate.js";

const doc = JSON.parse(readFileSync(new URL("../../testdata/claim-vectors.json", import.meta.url), "utf8"));

test("the vector file is not empty", () => {
  assert.ok(doc.vectors.length > 100);
});

for (const v of doc.vectors) {
  test(`vector: ${v.name}`, () => {
    const r = checkClaim(v.claim);
    const verdict = r.claim ? "accept" : "reject";
    assert.equal(verdict, v.expect, `reason: ${r.reason}`);
    if (v.decode) assert.equal(r.decode, true, `expected a decoding failure, got ${r.reason}`);
    else if (v.reason) assert.equal(r.reason, v.reason);
  });
}
