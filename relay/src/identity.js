// Validation of an identity submission (schema vedette.identity.v1): a box's list of "this program name maps to this
// public product key" items.
//
// This file mirrors the Go reference implementation the box runs before it sends anything (package communityfeed:
// Identity.Validate and PublicIdentity). Each item is checked on its own and rejected as { index, reason }; a body with
// a wrong top level is refused as a whole. Keys must match exactly and a value of the wrong type rejects the item.

import { MAX_BODY } from "./validate.js";

export const IDENTITY_SCHEMA = "vedette.identity.v1";
export const MAX_IDENTITIES = 500;
export { MAX_BODY };

const MAX_TEXT = 200;
const MAX_REASON = 64;
const KEY_VERSION = 1;

const wordRE = /^[a-z0-9+#]{1,64}$/;
const keyPartRE = /^[a-z0-9][a-z0-9._~\\-]{0,99}$/; // cpe and record; the backslash is the CPE escape, as in Go
const kevPartRE = /^[a-z0-9][a-z0-9 ._~&+/'()-]{0,99}$/; // kev: the exploited list's own vendor and product
const cveRE = /^CVE-[0-9]{4}-[0-9]{4,7}$/;
const modelRE = /^[a-z][a-z0-9.-]{0,39}$/;
const contributorRE = /^c-[a-z2-7]{22}$/;
const boxVersionRE = /^[0-9A-Za-z.+_-]{1,32}$/;
const dayRE = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/;
const KEY_KINDS = new Set(["cpe", "record", "kev"]);

const TOP_KEYS = ["schema", "contributor", "box_version", "items"];
const ITEM_KEYS = ["kind", "key_version", "publisher", "name", "maps_to", "cve", "model", "made"];
const MAPS_KEYS = ["kind", "vendor", "product"];

// GENERIC_WORDS are the words a program's name may hold besides its product's own. It MUST stay equal to genericWords in
// the Vedette repository (core/communityfeed/identity.go): a word missing here rejects items the boxes send, a word
// added here lets a private word through.
const GENERIC_WORDS = new Set([
  "and", "for", "of", "with", "by",
  "app", "application", "client", "server", "desktop", "service", "services",
  "driver", "drivers", "tool", "tools", "utility", "utilities", "plugin", "addin",
  "extension", "runtime", "redistributable", "sdk", "update", "updater", "helper",
  "agent", "console", "manager", "studio", "suite", "player", "viewer", "editor",
  "edition", "professional", "pro", "enterprise", "standard", "community", "home",
  "express", "lite", "ultimate", "free", "plus", "premium", "business",
  "software", "systems", "system", "technologies", "technology", "labs", "group",
  "international", "network", "networks", "communications", "computing", "solutions",
  "windows", "linux", "macos", "web", "online", "remote", "security",
]);

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const clip = (s) => (s.length > MAX_REASON ? s.slice(0, MAX_REASON) : s);

function printableName(k) {
  const s = Array.from(k, (c) => (c >= " " && c <= "~" ? c : "?")).join("");
  return s.length > 24 ? s.slice(0, 24) : s;
}

function isDay(s) {
  const m = dayRE.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = new Date(Date.UTC(2000, mo - 1, d));
  t.setUTCFullYear(y);
  return mo >= 1 && mo <= 12 && t.getUTCFullYear() === y && t.getUTCMonth() === mo - 1 && t.getUTCDate() === d;
}

// norm keeps only [a-z0-9] of the lower-cased text (productid.Norm).
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// keyWords are the words of a product's vendor and product (split at every character but a-z and 0-9) and the joins of each.
function keyWords(k) {
  const words = new Set();
  const joined = [];
  for (const part of [k.vendor, k.product]) {
    const ws = part.replaceAll("\\", "").split(/[^a-z0-9]/).filter((w) => w !== ""); // the CPE escape goes first, as in Go
    for (const w of ws) words.add(w);
    joined.push(ws.join(""));
  }
  return { words, joined };
}

// publicIdentity says whether a cleaned publisher and name hold only public words for the product they name: each word is a
// word of the product's own vendor or product, a part of at least 4 letters of their joined form, or a generic word.
export function publicIdentity(publisher, name, k) {
  const { words, joined } = keyWords(k);
  const ok = (w) => {
    if (words.has(w) || GENERIC_WORDS.has(w)) return true;
    const n = norm(w);
    if (n.length >= 4) return joined.some((j) => j.includes(n));
    // the start of a joined key ("vlc" of vlcmediaplayer, a record key written as one word)
    return n.length === 3 && joined.some((j) => j.startsWith(n));
  };
  const ns = name.split(" ").filter((w) => w !== "");
  if (ns.length === 0) return false;
  return [...publisher.split(" ").filter((w) => w !== ""), ...ns].every(ok);
}

function text(v) {
  if (typeof v !== "string") return null;
  if (v.length > MAX_TEXT || v !== v.split(" ").filter((w) => w !== "").join(" ")) return null;
  return v.split(" ").filter((w) => w !== "").every((w) => wordRE.test(w)) ? v : null;
}

// checkItem validates one raw item: { item } in its written form, or { reason }.
export function checkItem(raw) {
  if (!isObject(raw)) return { reason: "item is not an object" };
  for (const k of Object.keys(raw)) if (!ITEM_KEYS.includes(k)) return { reason: clip(`unknown field ${printableName(k)}`) };
  const maps = raw.maps_to;
  if (!isObject(maps)) return { reason: "maps_to" };
  for (const k of Object.keys(maps)) if (!MAPS_KEYS.includes(k)) return { reason: clip(`unknown field maps_to.${printableName(k)}`) };
  if (raw.kind !== "software") return { reason: "kind" };
  if (raw.key_version !== KEY_VERSION) return { reason: "key_version" };
  const publisher = text(raw.publisher);
  if (publisher === null) return { reason: "publisher" };
  const name = text(raw.name);
  if (name === null || name === "") return { reason: "name" };
  if (!KEY_KINDS.has(maps.kind)) return { reason: "maps_to.kind" };
  const partRE = maps.kind === "kev" ? kevPartRE : keyPartRE;
  const partOK = (x) => typeof x === "string" && partRE.test(x) && x === x.split(" ").filter((w) => w !== "").join(" ");
  if (!partOK(maps.vendor)) return { reason: "maps_to.vendor" };
  if (!partOK(maps.product)) return { reason: "maps_to.product" };
  if (typeof raw.cve !== "string" || !cveRE.test(raw.cve)) return { reason: "cve" };
  if (typeof raw.model !== "string" || !modelRE.test(raw.model)) return { reason: "model" };
  if (typeof raw.made !== "string" || !isDay(raw.made)) return { reason: "made" };
  if (!publicIdentity(publisher, name, maps)) return { reason: "words" };
  return {
    item: {
      kind: raw.kind,
      key_version: raw.key_version,
      publisher,
      name,
      maps_to: { kind: maps.kind, vendor: maps.vendor, product: maps.product },
      cve: raw.cve,
      model: raw.model,
      made: raw.made,
    },
  };
}

// validateIdentitySubmission validates a parsed body. { error } refuses the whole body (400), else
// { contributor, boxVersion, accepted, rejected }. An empty list is valid and writes nothing.
export function validateIdentitySubmission(body) {
  if (!isObject(body)) return { error: "body is not a JSON object" };
  for (const k of Object.keys(body)) if (!TOP_KEYS.includes(k)) return { error: `unknown field ${printableName(k)}` };
  if (body.schema !== IDENTITY_SCHEMA) return { error: "schema" };
  if (typeof body.contributor !== "string" || !contributorRE.test(body.contributor)) return { error: "contributor" };
  if (typeof body.box_version !== "string" || !boxVersionRE.test(body.box_version)) return { error: "box_version" };
  if (!Array.isArray(body.items)) return { error: "items" };
  if (body.items.length > MAX_IDENTITIES) return { error: `items: more than ${MAX_IDENTITIES}` };
  const accepted = [];
  const rejected = [];
  const seen = new Map();
  body.items.forEach((raw, index) => {
    const r = checkItem(raw);
    if (r.reason !== undefined) {
      rejected.push({ index, reason: r.reason });
      return;
    }
    const it = r.item;
    const key = JSON.stringify([it.key_version, it.publisher, it.name, it.maps_to.kind, it.maps_to.vendor, it.maps_to.product]);
    if (seen.has(key)) {
      rejected.push({ index, reason: `duplicate of item ${seen.get(key)}` });
      return;
    }
    seen.set(key, index);
    accepted.push(it);
  });
  return { contributor: body.contributor, boxVersion: body.box_version, accepted, rejected };
}
