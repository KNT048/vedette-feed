import { test } from "node:test";
import assert from "node:assert/strict";
import { NOT_AN_INTEGER, canonicalPublicURL, checkItem, isRecordTime, parseJSON, plainText } from "../src/validate.js";

const hasSource = (() => {
  let seen = false;
  JSON.parse("1", (_k, v, c) => {
    seen = Boolean(c && typeof c.source === "string");
    return v;
  });
  return seen;
})();

test("a line_rule written with a fraction or an exponent is marked", { skip: !hasSource && "the engine does not expose JSON literal sources" }, () => {
  assert.equal(parseJSON('{"line_rule": 1.0}').line_rule, NOT_AN_INTEGER);
  assert.equal(parseJSON('{"line_rule":1e0}').line_rule, NOT_AN_INTEGER);
  assert.equal(parseJSON('{"line_rule":1.0, "x": [12]}').x[0], 12);
});

test("a line_rule with a fraction is marked on every engine; integers stay numbers", () => {
  assert.equal(parseJSON('{"line_rule": 1.5}').line_rule, NOT_AN_INTEGER);
  assert.equal(parseJSON('{"line_rule": 12}').line_rule, 12);
});

test("format characters of Unicode 15 are refused, ordinary text is not", () => {
  for (const c of ["\u00ad", "\u0600", "\u061c", "\u200d", "\u2066", "\ufeff", "\ufffb", "\u{110bd}", "\u{1343f}", "\u{e007f}"]) {
    assert.equal(plainText(`a${c}b`, 10), false, c.codePointAt(0).toString(16));
  }
  for (const c of ["\u00e9", "\u65e5", "\u{1f600}", "\ufffd", "\u2028"]) {
    assert.equal(plainText(`a${c}b`, 10), true, c.codePointAt(0).toString(16));
  }
});

test("characters are counted as code points", () => {
  assert.equal(plainText("\u{1f600}".repeat(3), 3), true);
  assert.equal(plainText("\u{1f600}".repeat(4), 3), false);
});

test("record times follow Go's parser", () => {
  assert.equal(isRecordTime("2026-11-20T09:05:00Z"), true);
  assert.equal(isRecordTime("2026-11-20T9:05:00Z"), true);
  assert.equal(isRecordTime("2026-11-20T09:05:00,5Z"), true);
  assert.equal(isRecordTime("2026-11-20T09:5:00Z"), false);
  assert.equal(isRecordTime("2026-02-29T09:05:00Z"), false);
});

test("a cited page address must already be in its written form", () => {
  assert.equal(canonicalPublicURL("https://example.com/a?b=c"), true);
  assert.equal(canonicalPublicURL("https://EXAMPLE.com/a"), false);
  assert.equal(canonicalPublicURL("https://example.com/a?session=1"), false);
  assert.equal(canonicalPublicURL("https://example.com/\u00e9"), false);
  assert.equal(canonicalPublicURL("https://example.com/%C3%A9"), true);
});

test("without normalisation a lower-case CVE is invalid; with it, it is accepted", () => {
  const raw = {
    cve: "cve-2014-6278", product: { cpe: "cpe:2.3:a:gnu:bash" }, line: "5.3", verdict: "affected", scope: null, basis: "stated",
    url: "https://example.com/a", quote: "q", quote_check: "tool", model: "llama", researched_at: "2026-11-28", ranges: null,
    applies_to: "line", reason: "other", record_modified: "2026-11-20T10:15:00Z", page_fetched: "2026-11-28", line_rule: 1,
    scheme: "dotted/1",
  };
  assert.equal(checkItem(raw).reason, "cve");
  assert.equal(checkItem(raw, { normalise: true }).item.cve, "CVE-2014-6278");
});
