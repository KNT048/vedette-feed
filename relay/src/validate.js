// Validation of a research submission (schema vedette.research.v1).
//
// This file mirrors the Go reference implementation that Vedette boxes run before they send anything
// (package communityfeed: Item.Validate, Question.Validate, PublicURL and the submission checks): the shape,
// the caps and the format of every field. The shared vectors in testdata/item-vectors.json and
// testdata/question-vectors.json pin both sides together.
//
// Deliberately, the relay checks a version scheme's shape (name/rule) and a bound's format only. Whether the
// scheme is one the feed knows and each bound is in that scheme's canonical form is checked per item by the
// aggregator (communityfeed.CanonicalVersion; aggregator_expect in the vectors), so a new scheme needs no new
// relay; an item the aggregator does not read is only stored, never published.
//
// Decoding follows Go's encoding/json for the fields of an item or a question (a missing field or null is the
// zero value, a value of the wrong type rejects it), with two deliberate differences, both stricter:
// keys must match exactly (Go also matches them case-insensitively), and a body that is not valid UTF-8
// is refused as a whole (Go would replace the bad bytes).

export const SCHEMA = "vedette.research.v1";
export const MAX_ITEMS = 500;
export const MAX_QUESTIONS = 500;
export const MAX_BODY = 256 * 1024;
export const MAX_RANGES = 8;
const MAX_URL = 2000;
const MAX_QUOTE = 300;
const MAX_NOTE = 200;
const MAX_REASON = 64;

const schemeRE = /^[a-z][a-z0-9._-]{0,23}\/[0-9]{1,4}$/;
const cveRE = /^CVE-[0-9]{4}-[0-9]{4,7}$/;
const cpeRE = /^cpe:2\.3:[aoh]:[a-z0-9][a-z0-9._~-]{0,99}:[a-z0-9][a-z0-9._~-]{0,99}$/;
const purlRE = /^pkg:[a-z][a-z0-9.+-]{0,31}\/[a-z0-9][a-z0-9._~%/-]{0,199}$/;
const versionRE = /^[0-9A-Za-z][0-9A-Za-z._+~:-]{0,63}$/;
const lineRE = /^[0-9A-Za-z][0-9A-Za-z._+~: -]{0,63}$/;
const modelRE = /^[a-z][a-z0-9.-]{0,39}$/;
const contributorRE = /^c-[a-z2-7]{22}$/;
const boxVersionRE = /^[0-9A-Za-z.+_-]{1,32}$/;
// Query keys that may carry a credential. The u flag gives the same case folding as Go's (?i)
// (the Kelvin sign matches "k", the long s matches "s").
const secretQueryRE = /token|key|sig|auth|session|sid|pass|secret|code|access|credential|jwt/iu;

const VERDICTS = new Set(["affected", "not_affected", "fixed"]);
const BASES = new Set(["stated", "inferred"]);
// "person" (the feed's maintainer read the quote by eye) is valid in the feed, but a box never sends it: the relay
// refuses it as an unknown check, and the aggregator accepts it only from the maintainer's own files.
const QUOTE_CHECKS = new Set(["tool", "digest", "live"]);
const REASONS = new Set(["stated_range", "stated_unaffected", "released_after_fix", "vendor_list_omits_later_line", "other"]);
// The causes a box may give for a question: facts about the product's public evidence, never about the box.
const CAUSES = new Set(["vendor_silent", "page_unreadable", "ai_unsure", "pending_nvd"]);
const LOCAL_SUFFIXES = [".local", ".lan", ".internal", ".intranet", ".home", ".corp", ".localdomain", ".localhost", ".home.arpa", ".private"];

// Unicode general category Cf (format characters) as of Unicode 15.0.0, the table Go's unicode package
// uses. Fixed here, not taken from the JavaScript engine, so the answer does not change with the runtime.
const FORMAT_RANGES = [
  [0x00ad, 0x00ad], [0x0600, 0x0605], [0x061c, 0x061c], [0x06dd, 0x06dd], [0x070f, 0x070f],
  [0x0890, 0x0891], [0x08e2, 0x08e2], [0x180e, 0x180e], [0x200b, 0x200f], [0x202a, 0x202e],
  [0x2060, 0x2064], [0x2066, 0x206f], [0xfeff, 0xfeff], [0xfff9, 0xfffb], [0x110bd, 0x110bd],
  [0x110cd, 0x110cd], [0x13430, 0x1343f], [0x1bca0, 0x1bca3], [0x1d173, 0x1d17a], [0xe0001, 0xe0001],
  [0xe0020, 0xe007f],
];

const utf8 = new TextEncoder();
const lenientDecoder = new TextDecoder("utf-8");

// ---- JSON parsing ----

// NOT_AN_INTEGER stands in for a number whose literal is not an integer (1.5, 1.0, 1e2): Go refuses each of
// those for an int field, and no field of an item or a question takes a fraction.
export const NOT_AN_INTEGER = Object.freeze({ notAnInteger: true });
const integerLiteral = /^-?(?:0|[1-9][0-9]*)$/;

// nonIntegerLineRule finds a line_rule written with a fraction or an exponent: Go refuses it for an int field,
// and the reference box never writes one (a key spelled with JSON escapes is not seen by this check: its
// integral value is read as an integer and written back as one).
const nonIntegerLineRule = /"line_rule"\s*:\s*-?[0-9]+[.eE]/;

// parseBody parses a submission for the relay: { value } or { error }. One plain JSON.parse, never a reviver
// (a call per value would let a body of numbers cost several times a parse): a body with a line_rule written
// with a fraction or an exponent is refused as a whole, where Go would refuse only its item or question.
export function parseBody(text) {
  if (nonIntegerLineRule.test(text)) return { error: "line_rule: not an integer" };
  try {
    return { value: JSON.parse(text) };
  } catch {
    return { error: "the body is not valid JSON" };
  }
}

// parseJSON parses text like JSON.parse, marking non-integer number literals, for reading the shared vectors,
// where each item or question with such a line_rule must be refused on its own. The marking pass (a reviver call
// per value) runs only when the text holds one. Where the engine does not expose literal sources, an integral
// number is taken as an integer.
export function parseJSON(text) {
  if (!nonIntegerLineRule.test(text)) return JSON.parse(text); // a fraction elsewhere fails its type check anyway
  return JSON.parse(text, (_key, value, context) => {
    if (typeof value !== "number") return value;
    if (context && typeof context.source === "string") return integerLiteral.test(context.source) ? value : NOT_AN_INTEGER;
    return Number.isInteger(value) ? value : NOT_AN_INTEGER;
  });
}

// ---- decoding (Go encoding/json semantics, exact keys) ----

class DecodeError extends Error {}

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v) && v !== NOT_AN_INTEGER;

function printableName(k) {
  const s = Array.from(k, (c) => (c >= " " && c <= "~" ? c : "?")).join("");
  return s.length > 24 ? s.slice(0, 24) : s;
}

function checkKeys(obj, allowed, where) {
  for (const k of Object.keys(obj)) {
    if (!allowed.includes(k)) throw new DecodeError(`unknown field ${where}${printableName(k)}`);
  }
}

function str(v, name) {
  if (v === undefined || v === null) return "";
  if (typeof v !== "string") throw new DecodeError(`${name}: not a string`);
  return v.toWellFormed(); // a lone surrogate becomes U+FFFD, as Go decodes it
}

function int(v, name) {
  if (v === undefined || v === null) return 0;
  if (typeof v !== "number" || !Number.isSafeInteger(v)) throw new DecodeError(`${name}: not an integer`);
  return v;
}

function obj(v, name) {
  if (v === undefined || v === null) return {};
  if (!isObject(v)) throw new DecodeError(`${name}: not an object`);
  return v;
}

const ITEM_KEYS = ["cve", "product", "line", "verdict", "scope", "basis", "url", "quote", "quote_check", "model",
  "researched_at", "ranges", "applies_to", "reason", "record_modified", "page_fetched", "line_rule", "scheme"];
const QUESTION_KEYS = ["cve", "product", "line", "line_rule", "cause", "record_modified", "asked_at"];
const PRODUCT_KEYS = ["cpe", "purl"];
const SCOPE_KEYS = ["fixed_in", "introduced", "last_affected", "note"];
const RANGE_KEYS = ["introduced", "fixed", "last_affected"];

// decodeItem reads one item of the submission into the item's fields, nothing else. It throws a
// DecodeError (an unknown field at any level, a value of the wrong type).
export function decodeItem(raw) {
  const o = obj(raw, "item");
  checkKeys(o, ITEM_KEYS, "");
  const product = decodeProduct(o.product);
  const s = obj(o.scope, "scope");
  checkKeys(s, SCOPE_KEYS, "scope.");
  let ranges = [];
  if (o.ranges !== undefined && o.ranges !== null) {
    if (!Array.isArray(o.ranges)) throw new DecodeError("ranges: not an array");
    ranges = o.ranges.map((r) => {
      const ro = obj(r, "range");
      checkKeys(ro, RANGE_KEYS, "ranges.");
      return { introduced: str(ro.introduced, "range"), fixed: str(ro.fixed, "range"), last_affected: str(ro.last_affected, "range") };
    });
  }
  return {
    cve: str(o.cve, "cve"),
    product,
    line: str(o.line, "line"),
    verdict: str(o.verdict, "verdict"),
    scope: {
      fixed_in: str(s.fixed_in, "scope"),
      introduced: str(s.introduced, "scope"),
      last_affected: str(s.last_affected, "scope"),
      note: str(s.note, "scope.note"),
    },
    basis: str(o.basis, "basis"),
    url: str(o.url, "url"),
    quote: str(o.quote, "quote"),
    quote_check: str(o.quote_check, "quote_check"),
    model: str(o.model, "model"),
    researched_at: str(o.researched_at, "researched_at"),
    ranges,
    applies_to: str(o.applies_to, "applies_to"),
    reason: str(o.reason, "reason"),
    record_modified: str(o.record_modified, "record_modified"),
    page_fetched: str(o.page_fetched, "page_fetched"),
    line_rule: int(o.line_rule, "line_rule"),
    scheme: str(o.scheme, "scheme"),
  };
}

function decodeProduct(v) {
  const p = obj(v, "product");
  checkKeys(p, PRODUCT_KEYS, "product.");
  return { cpe: str(p.cpe, "product.cpe"), purl: str(p.purl, "product.purl") };
}

// decodeQuestion reads one question of the submission into the question's fields, nothing else. It throws a
// DecodeError (an unknown field at any level, a value of the wrong type).
export function decodeQuestion(raw) {
  const o = obj(raw, "question");
  checkKeys(o, QUESTION_KEYS, "");
  return {
    cve: str(o.cve, "cve"),
    product: decodeProduct(o.product),
    line: str(o.line, "line"),
    line_rule: int(o.line_rule, "line_rule"),
    cause: str(o.cause, "cause"),
    record_modified: str(o.record_modified, "record_modified"),
    asked_at: str(o.asked_at, "asked_at"),
  };
}

// ---- normalisation (relay only, before validation) ----

// normalise upper-cases the CVE id of an item or a question, lower-cases the CPE (CPE matching is
// case-insensitive) and the scheme and type of a package URL (case-insensitive by the purl spec; the rest of a
// purl may be case-sensitive, so it is left alone and an upper-case name is still rejected).
export function normalise(it) {
  return {
    ...it,
    cve: it.cve.trim().toUpperCase(),
    product: {
      cpe: it.product.cpe.trim().toLowerCase(),
      purl: it.product.purl.trim().replace(/^[^/]*\//, (m) => m.toLowerCase()),
    },
  };
}

// ---- validation (Go Item.Validate and Question.Validate, same order and messages) ----

// validateProductLine is the start both Validate methods share: the CVE, the product's ids and the line.
function validateProductLine(it) {
  if (!cveRE.test(it.cve)) return "cve";
  if (it.product.cpe === "" && it.product.purl === "") return "product: no standard id";
  if (it.product.cpe !== "" && !cpeRE.test(it.product.cpe)) return "product.cpe";
  if (it.product.purl !== "" && !purlRE.test(it.product.purl)) return "product.purl";
  if (it.line !== "" && !lineRE.test(it.line)) return "line";
  return null;
}

// validateItem returns null for a valid item, else the reason Go gives (without its package prefix). An item
// whose quote a person checked is refused here as an unknown quote_check: a box never sends one.
export function validateItem(it) {
  const head = validateProductLine(it);
  if (head !== null) return head;
  if (!VERDICTS.has(it.verdict)) return "verdict";
  for (const v of [it.scope.fixed_in, it.scope.introduced, it.scope.last_affected]) {
    if (v !== "" && !versionRE.test(v)) return "scope version";
  }
  if (!plainText(it.scope.note, MAX_NOTE)) return "scope.note";
  if (!BASES.has(it.basis)) return "basis";
  if (!canonicalPublicURL(it.url)) return "url";
  if (it.quote === "" || !plainText(it.quote, MAX_QUOTE)) return "quote";
  if (!QUOTE_CHECKS.has(it.quote_check)) return "quote_check";
  if (!modelRE.test(it.model)) return "model";
  if (!isDay(it.researched_at) || !isDay(it.page_fetched)) return "dates";
  if (!isRecordTime(it.record_modified)) return "record_modified";
  if (it.ranges.length > MAX_RANGES) return `ranges: more than ${MAX_RANGES}`;
  for (const r of it.ranges) {
    if (!versionRE.test(r.introduced) || (r.fixed !== "" && !versionRE.test(r.fixed)) ||
      (r.last_affected !== "" && !versionRE.test(r.last_affected)) || (r.fixed !== "" && r.last_affected !== "")) {
      return "range";
    }
  }
  switch (it.applies_to) {
    case "ranges":
      if (it.ranges.length === 0 || it.ranges.some((r) => r.fixed === "" && r.last_affected === "")) {
        return "applies_to ranges needs ranges with an end";
      }
      break;
    case "line":
      if (it.line === "") return "applies_to line needs a line";
      break;
    default:
      return "applies_to";
  }
  if (!REASONS.has(it.reason)) return "reason";
  if (it.line_rule < 1 || it.line_rule > 1000) return "line_rule";
  if (!schemeRE.test(it.scheme)) return "scheme"; // the shape only: known schemes are the aggregator's check
  return null;
}

// validateQuestion returns null for a valid question, else the reason Go's Question.Validate gives.
export function validateQuestion(q) {
  const head = validateProductLine(q);
  if (head !== null) return head;
  if (q.line_rule < 1 || q.line_rule > 1000) return "line_rule";
  if (!CAUSES.has(q.cause)) return "cause";
  if (!isRecordTime(q.record_modified)) return "record_modified";
  if (!isDay(q.asked_at)) return "asked_at";
  return null;
}

// encodeItem is the item as it is written: the validated fields only, in the reference field order, with
// the reference's omitted empties (product ids, range ends).
export function encodeItem(it) {
  return {
    cve: it.cve,
    product: encodeProduct(it.product),
    line: it.line,
    verdict: it.verdict,
    scope: { fixed_in: it.scope.fixed_in, introduced: it.scope.introduced, last_affected: it.scope.last_affected, note: it.scope.note },
    basis: it.basis,
    url: it.url,
    quote: it.quote,
    quote_check: it.quote_check,
    model: it.model,
    researched_at: it.researched_at,
    ranges: it.ranges.map((r) => {
      const out = { introduced: r.introduced };
      if (r.fixed !== "") out.fixed = r.fixed;
      if (r.last_affected !== "") out.last_affected = r.last_affected;
      return out;
    }),
    applies_to: it.applies_to,
    reason: it.reason,
    record_modified: it.record_modified,
    page_fetched: it.page_fetched,
    line_rule: it.line_rule,
    scheme: it.scheme,
  };
}

// encodeQuestion is the question as it is written, in the reference field order.
export function encodeQuestion(q) {
  return {
    cve: q.cve,
    product: encodeProduct(q.product),
    line: q.line,
    line_rule: q.line_rule,
    cause: q.cause,
    record_modified: q.record_modified,
    asked_at: q.asked_at,
  };
}

function encodeProduct(p) {
  const out = {};
  if (p.cpe !== "") out.cpe = p.cpe;
  if (p.purl !== "") out.purl = p.purl;
  return out;
}

// check decodes and validates one raw value: { value } or { reason }. With normalising, the relay's
// normalisation runs between the two.
function check(raw, decode, validate, normalising) {
  let v;
  try {
    v = decode(raw);
  } catch (e) {
    if (e instanceof DecodeError) return { reason: clipReason(e.message), decode: true };
    throw e;
  }
  if (normalising) v = normalise(v);
  const reason = validate(v);
  return reason === null ? { value: v } : { reason: clipReason(reason) };
}

// checkItem decodes and validates one raw item: { item } or { reason }.
export function checkItem(raw, { normalise = false } = {}) {
  const r = check(raw, decodeItem, validateItem, normalise);
  return r.value === undefined ? r : { item: r.value };
}

// checkQuestion decodes and validates one raw question: { question } or { reason }.
export function checkQuestion(raw, { normalise = false } = {}) {
  const r = check(raw, decodeQuestion, validateQuestion, normalise);
  return r.value === undefined ? r : { question: r.value };
}

function clipReason(s) {
  return s.length > MAX_REASON ? s.slice(0, MAX_REASON) : s;
}

// ---- the submission ----

const SUBMISSION_KEYS = ["schema", "contributor", "box_version", "items", "questions"];

// checkSubmission validates a parsed body. It returns { error } for a submission refused as a whole
// (400), else { contributor, boxVersion, accepted: [item], rejected: [{index, reason}], questionsAccepted:
// [question], questionsRejected: [{index, reason}] }, the accepted ones in their written form and duplicates
// (after normalisation) rejected. Items may be empty when there are questions, and questions may be missing;
// a submission with neither is refused.
export function checkSubmission(body) {
  if (!isObject(body)) return { error: "body is not a JSON object" };
  for (const k of Object.keys(body)) {
    if (!SUBMISSION_KEYS.includes(k)) return { error: `unknown field ${printableName(k)}` };
  }
  if (body.schema !== SCHEMA) return { error: "schema" };
  if (typeof body.contributor !== "string" || !contributorRE.test(body.contributor)) return { error: "contributor" };
  if (typeof body.box_version !== "string" || !boxVersionRE.test(body.box_version)) return { error: "box_version" };
  if (!Array.isArray(body.items)) return { error: "items" };
  if (body.items.length > MAX_ITEMS) return { error: `items: more than ${MAX_ITEMS}` };
  const questions = body.questions ?? [];
  if (!Array.isArray(questions)) return { error: "questions" };
  if (questions.length > MAX_QUESTIONS) return { error: `questions: more than ${MAX_QUESTIONS}` };
  if (body.items.length === 0 && questions.length === 0) return { error: "no items and no questions" };
  const items = checkAll(body.items, decodeItem, validateItem, encodeItem, "item");
  const asked = checkAll(questions, decodeQuestion, validateQuestion, encodeQuestion, "question");
  return {
    contributor: body.contributor,
    boxVersion: body.box_version,
    accepted: items.accepted,
    rejected: items.rejected,
    questionsAccepted: asked.accepted,
    questionsRejected: asked.rejected,
  };
}

// checkAll checks every raw value of a list: the accepted values in their encoded form, and each rejected one
// with its index and reason (a duplicate of an earlier value, after normalisation, is rejected).
function checkAll(list, decode, validate, encode, noun) {
  const accepted = [];
  const rejected = [];
  const seen = new Map();
  list.forEach((raw, index) => {
    const r = check(raw, decode, validate, true);
    if (r.reason !== undefined) {
      rejected.push({ index, reason: r.reason });
      return;
    }
    const value = encode(r.value);
    const key = JSON.stringify(value);
    if (seen.has(key)) {
      rejected.push({ index, reason: `duplicate of ${noun} ${seen.get(key)}` });
      return;
    }
    seen.set(key, index);
    accepted.push(value);
  });
  return { accepted, rejected };
}

// ---- field rules ----

// plainText: at most n characters (code points), no control (Cc) or format (Cf) character: a hidden
// direction mark changes what a person reads.
const printableASCII = /^[\x20-\x7e]*$/;
// forbiddenRE matches one control (Cc) or format (Cf) character, built from the fixed table above.
const hex = (c) => "\\u{" + c.toString(16) + "}";
const forbiddenRE = new RegExp("[\\u{0}-\\u{1f}\\u{7f}-\\u{9f}" + FORMAT_RANGES.map(([lo, hi]) => hex(lo) + "-" + hex(hi)).join("") + "]", "u");

export function plainText(s, n) {
  if (printableASCII.test(s)) return s.length <= n;
  if (forbiddenRE.test(s)) return false;
  if (s.length <= n) return true; // never more code points than UTF-16 units
  let count = 0;
  for (const _ of s) {
    if (++count > n) return false;
  }
  return true;
}

// isFormat is the table lookup forbiddenRE is built from; kept to check the two agree.
export function isFormat(c) {
  for (const [lo, hi] of FORMAT_RANGES) {
    if (c < lo) return false;
    if (c <= hi) return true;
  }
  return false;
}

const DAY_RE = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/;
// Go's time.Parse with layout "2006-01-02T15:04:05Z": the hour may have one digit, a fraction of a
// second is accepted after the seconds, the final Z is a literal.
const RECORD_RE = /^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{1,2}):([0-9]{2}):([0-9]{2})(?:[.,][0-9]+)?Z$/;

function validDate(y, m, d) {
  if (m < 1 || m > 12 || d < 1) return false;
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  return d <= days;
}

export function isDay(s) {
  const m = DAY_RE.exec(s);
  return m !== null && validDate(+m[1], +m[2], +m[3]);
}

export function isRecordTime(s) {
  const m = RECORD_RE.exec(s);
  return m !== null && validDate(+m[1], +m[2], +m[3]) && +m[4] < 24 && +m[5] < 60 && +m[6] < 60;
}

// ---- the cited page's address ----

// canonicalPublicURL is Go's `u, ok := PublicURL(raw); ok && u == raw`: raw is an https address of a
// public DNS name, already in the form PublicURL writes (lower-case host, no port, no user, no fragment)
// with no query key that may carry a credential.
export function canonicalPublicURL(raw) {
  if (raw === "" || utf8.encode(raw).length > MAX_URL) return false;
  if (raw.includes("#")) return false; // the written form never has a fragment
  for (let i = 0; i < raw.length; i++) {
    const c = raw.charCodeAt(i);
    if (c < 0x20 || c === 0x7f) return false; // Go's url.Parse refuses control bytes
  }
  if (!raw.startsWith("https:")) return false; // the written scheme is exactly "https"
  let rest = raw.slice(6);
  const q = rest.indexOf("?");
  const query = q >= 0 ? rest.slice(q + 1) : "";
  if (q >= 0) rest = rest.slice(0, q);
  if (!rest.startsWith("//")) return false; // no host
  rest = rest.slice(2);
  const slash = rest.indexOf("/");
  const host = slash >= 0 ? rest.slice(0, slash) : rest;
  const path = slash >= 0 ? rest.slice(slash) : "";
  if (!publicName(host)) return false; // also refuses a user, a port and upper case: none survive in the written form
  if (!pathKeptAsWritten(path)) return false;
  if (query !== "" && secretInQuery(query)) return false;
  return true;
}

export function publicName(host) {
  if (host === "" || host.length > 253 || !host.includes(".") || host.endsWith(".")) return false;
  if (isIPv4Literal(host)) return false; // an IPv6 literal fails the label check below
  for (const s of LOCAL_SUFFIXES) {
    if (host.endsWith(s)) return false;
  }
  for (const label of host.split(".")) {
    if (label === "" || label.length > 63 || !/^[a-z0-9-]+$/.test(label)) return false;
  }
  return true;
}

// isIPv4Literal is Go's netip.ParseAddr on dotted decimal: four fields 0-255, no leading zero.
function isIPv4Literal(s) {
  const parts = s.split(".");
  return parts.length === 4 && parts.every((p) => /^(?:0|[1-9][0-9]{0,2})$/.test(p) && +p <= 255);
}

// pathKeptAsWritten: Go writes a parsed path back unchanged when its escapes are well formed and every byte
// is one url.validEncoded allows in a path.
const pathRE = /^(?:[A-Za-z0-9\-_.~$&+,/:;=@!'()*[\]]|%[0-9A-Fa-f]{2})*$/;

function pathKeptAsWritten(path) {
  return pathRE.test(path);
}

// secretInQuery says whether a key Go's url.ParseQuery returns for query may carry a credential. Go skips a part
// with a semicolon or a bad escape (in its key or its value) and unescapes each key. Here the kept keys, still
// escaped, are joined by "&" and unescaped at once: no word holds "&", an escaped character never spans it, and a
// byte that is not UTF-8 reads as U+FFFD on both sides, which no word holds either. The cost is a few passes over
// the query whatever its shape.
function secretInQuery(query) {
  // A part that is skipped is emptied (its "&" kept), then every value is cut: what is left is the kept keys.
  const kept = query.includes(";") || badEscapeRE.test(query) ? query.replace(skippedPartRE, "$1") : query;
  return secretQueryRE.test(queryUnescape(kept.replace(/=[^&]*/g, "")));
}

// skippedPartRE is a part (from the start or an "&" to the next "&") with a semicolon or a % that does not start
// two hex digits. Each match starts at the query's start or at an "&", so a pass over the query stays linear.
const skippedPartRE = /(^|&)[^&]*?(?:;|%(?![0-9A-Fa-f]{2}))[^&]*/g;
const badEscapeRE = /%(?![0-9A-Fa-f]{2})/;

// queryUnescape is Go's url.QueryUnescape on text without bad escapes: "+" as a space, escaped bytes that are not
// UTF-8 as U+FFFD (how Go's regexp, which tests the key, reads them).
function queryUnescape(s) {
  if (!s.includes("%")) return s.includes("+") ? s.replaceAll("+", " ") : s;
  try {
    return decodeURIComponent(s.replaceAll("+", "%20"));
  } catch {
    // escaped bytes that are not UTF-8: decode the bytes leniently
  }
  const bytes = utf8.encode(s);
  const out = new Uint8Array(bytes.length);
  const hexValue = (c) => (c <= 0x39 ? c - 0x30 : (c | 0x20) - 0x57);
  let n = 0;
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    if (b === 0x25) {
      out[n++] = (hexValue(bytes[i + 1]) << 4) | hexValue(bytes[i + 2]);
      i += 2;
    } else {
      out[n++] = b === 0x2b ? 0x20 : b;
    }
  }
  return lenientDecoder.decode(out.subarray(0, n));
}
