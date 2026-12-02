// Validation of a research submission (schema vedette.research.v2).
//
// This file mirrors the Go reference implementation that Vedette boxes run before they send anything
// (package communityfeed: Claim.Validate, PublicURL and the submission checks): the shape, the caps and the
// format of every field. The shared vectors in testdata/claim-vectors.json pin both sides together.
//
// Deliberately, the relay checks a version scheme's shape (name/rule) and a bound's format only. Whether the
// scheme is one the feed knows, each bound is in that scheme's canonical form and the quote names every bound
// is checked per claim by the aggregator (communityfeed.CanonicalVersion and NamesBound; aggregator_expect in
// the vectors), so a new scheme needs no new relay; a claim the aggregator does not read is only stored,
// never published.
//
// Decoding follows Go's encoding/json for the fields of a claim (a missing field or null is the
// zero value, a value of the wrong type rejects it), with two deliberate differences, both stricter:
// keys must match exactly (Go also matches them case-insensitively), and a body that is not valid UTF-8
// is refused as a whole (Go would replace the bad bytes).

export const SCHEMA = "vedette.research.v2";
export const MAX_CLAIMS = 500;
export const MAX_BODY = 256 * 1024;
const MAX_URL = 2000;
const MIN_QUOTE = 12;
const MAX_QUOTE = 300;
const MAX_REASON = 64;

const schemeRE = /^[a-z][a-z0-9._-]{0,23}\/[0-9]{1,4}$/;
const cveRE = /^CVE-[0-9]{4}-[0-9]{4,7}$/;
const cpeRE = /^cpe:2\.3:[aoh]:[a-z0-9][a-z0-9._~-]{0,99}:[a-z0-9][a-z0-9._~-]{0,99}$/;
const purlRE = /^pkg:[a-z][a-z0-9.+-]{0,31}\/[a-z0-9][a-z0-9._~%/-]{0,199}$/;
const versionRE = /^[0-9A-Za-z][0-9A-Za-z._+~:-]{0,63}$/;
const modelRE = /^[a-z][a-z0-9.-]{0,39}$/;
const contributorRE = /^c-[a-z2-7]{22}$/;
const boxVersionRE = /^[0-9A-Za-z.+_-]{1,32}$/;
// Query keys that may carry a credential. The u flag gives the same case folding as Go's (?i)
// (the Kelvin sign matches "k", the long s matches "s").
const secretQueryRE = /token|key|sig|auth|session|sid|pass|secret|code|access|credential|jwt/iu;

const STATUSES = new Set(["affected", "unaffected"]);
const SCOPES = new Set(["range", "default"]);
// A box sends only these checks. "person" (a maintainer read the quote by eye) is valid in the feed, but the relay
// refuses it as an unknown check, and the aggregator accepts it only from the maintainer's own files.
const QUOTE_CHECKS = new Set(["tool", "digest", "live"]);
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

// parseBody parses a submission for the relay: { value } or { error }.
export function parseBody(text) {
  try {
    return { value: JSON.parse(text) };
  } catch {
    return { error: "the body is not valid JSON" };
  }
}

// ---- decoding (Go encoding/json semantics, exact keys) ----

class DecodeError extends Error {}

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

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

function obj(v, name) {
  if (v === undefined || v === null) return {};
  if (!isObject(v)) throw new DecodeError(`${name}: not an object`);
  return v;
}

const CLAIM_KEYS = ["cve", "product", "scheme", "status", "scope", "introduced", "fixed", "last_affected", "url", "quote",
  "quote_check", "model", "researched_at", "record_modified"];
const PRODUCT_KEYS = ["cpe", "purl"];

// decodeClaim reads one claim of the submission into the claim's fields, nothing else. It throws a
// DecodeError (an unknown field at any level, a value of the wrong type).
export function decodeClaim(raw) {
  const o = obj(raw, "claim");
  checkKeys(o, CLAIM_KEYS, "");
  return {
    cve: str(o.cve, "cve"),
    product: decodeProduct(o.product),
    scheme: str(o.scheme, "scheme"),
    status: str(o.status, "status"),
    scope: str(o.scope, "scope"),
    introduced: str(o.introduced, "introduced"),
    fixed: str(o.fixed, "fixed"),
    last_affected: str(o.last_affected, "last_affected"),
    url: str(o.url, "url"),
    quote: str(o.quote, "quote"),
    quote_check: str(o.quote_check, "quote_check"),
    model: str(o.model, "model"),
    researched_at: str(o.researched_at, "researched_at"),
    record_modified: str(o.record_modified, "record_modified"),
  };
}

function decodeProduct(v) {
  const p = obj(v, "product");
  checkKeys(p, PRODUCT_KEYS, "product.");
  return { cpe: str(p.cpe, "product.cpe"), purl: str(p.purl, "product.purl") };
}

// ---- normalisation (relay only, before validation) ----

// normalise upper-cases the CVE id of a claim, lower-cases the CPE (CPE matching is
// case-insensitive) and the scheme and type of a package URL (case-insensitive by the purl spec; the rest of a
// purl may be case-sensitive, so it is left alone and an upper-case name is still rejected).
export function normalise(c) {
  return {
    ...c,
    cve: c.cve.trim().toUpperCase(),
    product: {
      cpe: c.product.cpe.trim().toLowerCase(),
      purl: c.product.purl.trim().replace(/^[^/]*\//, (m) => m.toLowerCase()),
    },
  };
}

// ---- validation (Go Claim.Validate, same order and messages) ----

// validateClaim returns null for a valid claim, else the reason Go gives (without its package prefix). A claim
// whose quote a person checked is refused here as an unknown quote_check: a box never sends one. The scheme's
// shape is checked, not whether it is known, and a bound's format, not whether it is canonical or named by
// the quote: those come last in Go and stay the aggregator's.
export function validateClaim(c) {
  if (!cveRE.test(c.cve)) return "cve";
  if (c.product.cpe === "" && c.product.purl === "") return "product: no standard id";
  if (c.product.cpe !== "" && !cpeRE.test(c.product.cpe)) return "product.cpe";
  if (c.product.purl !== "" && !purlRE.test(c.product.purl)) return "product.purl";
  if (!schemeRE.test(c.scheme)) return "scheme";
  if (!STATUSES.has(c.status)) return "status";
  if (!SCOPES.has(c.scope)) return "scope";
  for (const [name, v] of [["introduced", c.introduced], ["fixed", c.fixed], ["last_affected", c.last_affected]]) {
    if (v !== "" && !versionRE.test(v)) return name;
  }
  if (c.scope === "default") {
    if (c.introduced !== "" || c.fixed !== "" || c.last_affected !== "") return "default: no bounds";
  } else if (c.introduced === "") return "range: no introduced";
  else if (c.fixed !== "" && c.last_affected !== "") return "range: two ends";
  else if (c.fixed === "0" || c.last_affected === "0") return "range: an end of 0";
  else if (c.fixed !== "" && c.fixed === c.introduced) return "range: empty";
  else if (c.status === "unaffected" && c.introduced === "0" && c.fixed === "" && c.last_affected === "") {
    return "range: unaffected from 0 with no end is a default";
  }
  if (!canonicalPublicURL(c.url)) return "url";
  if (!plainText(c.quote, MAX_QUOTE) || Array.from(c.quote).length < MIN_QUOTE) return "quote";
  if (!QUOTE_CHECKS.has(c.quote_check)) return "quote_check";
  if (!modelRE.test(c.model)) return "model";
  if (!isDay(c.researched_at)) return "researched_at";
  if (!isRecordTime(c.record_modified)) return "record_modified";
  return null;
}

// encodeClaim is the claim as it is written: the validated fields only, in the reference field order, with
// the reference's omitted empties (product ids).
export function encodeClaim(c) {
  const product = {};
  if (c.product.cpe !== "") product.cpe = c.product.cpe;
  if (c.product.purl !== "") product.purl = c.product.purl;
  return {
    cve: c.cve,
    product,
    scheme: c.scheme,
    status: c.status,
    scope: c.scope,
    introduced: c.introduced,
    fixed: c.fixed,
    last_affected: c.last_affected,
    url: c.url,
    quote: c.quote,
    quote_check: c.quote_check,
    model: c.model,
    researched_at: c.researched_at,
    record_modified: c.record_modified,
  };
}

// checkClaim decodes and validates one raw claim: { claim } or { reason }. With normalise, the relay's
// normalisation runs between the two.
export function checkClaim(raw, { normalise: normalising = false } = {}) {
  let v;
  try {
    v = decodeClaim(raw);
  } catch (e) {
    if (e instanceof DecodeError) return { reason: clipReason(e.message), decode: true };
    throw e;
  }
  if (normalising) v = normalise(v);
  const reason = validateClaim(v);
  return reason === null ? { claim: v } : { reason: clipReason(reason) };
}

function clipReason(s) {
  return s.length > MAX_REASON ? s.slice(0, MAX_REASON) : s;
}

// ---- the submission ----

const SUBMISSION_KEYS = ["schema", "contributor", "box_version", "claims"];

// checkSubmission validates a parsed body. It returns { error } for a submission refused as a whole
// (400), else { contributor, boxVersion, accepted: [claim], rejected: [{index, reason}] }, the accepted claims
// in their written form and duplicates (after normalisation) rejected. An empty list of claims is valid and
// writes nothing.
export function checkSubmission(body) {
  if (!isObject(body)) return { error: "body is not a JSON object" };
  for (const k of Object.keys(body)) {
    if (!SUBMISSION_KEYS.includes(k)) return { error: `unknown field ${printableName(k)}` };
  }
  if (body.schema !== SCHEMA) return { error: "schema" };
  if (typeof body.contributor !== "string" || !contributorRE.test(body.contributor)) return { error: "contributor" };
  if (typeof body.box_version !== "string" || !boxVersionRE.test(body.box_version)) return { error: "box_version" };
  if (!Array.isArray(body.claims)) return { error: "claims" };
  if (body.claims.length > MAX_CLAIMS) return { error: `claims: more than ${MAX_CLAIMS}` };
  const accepted = [];
  const rejected = [];
  const seen = new Map();
  body.claims.forEach((raw, index) => {
    const r = checkClaim(raw, { normalise: true });
    if (r.reason !== undefined) {
      rejected.push({ index, reason: r.reason });
      return;
    }
    const value = encodeClaim(r.claim);
    const key = JSON.stringify(value);
    if (seen.has(key)) {
      rejected.push({ index, reason: `duplicate of claim ${seen.get(key)}` });
      return;
    }
    seen.set(key, index);
    accepted.push(value);
  });
  return { contributor: body.contributor, boxVersion: body.box_version, accepted, rejected };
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
