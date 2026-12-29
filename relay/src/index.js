// Vedette research feed relay: a Cloudflare Worker with three endpoints: POST /v1/submit (research claims),
// POST /v1/submit-identity (program-name identities, schema vedette.identity.v1, stored under identity/) and
// POST /v1/submit-names (sealed lists of program names, schema vedette.names.sealed.v1, stored under names/: ciphertext
// only, with no contributor id).
//
// A box sends the results of its own CVE research (claims of what public pages state about products, schema
// vedette.research.v2). The relay validates every claim as the box's reference code does, re-serialises only the
// validated fields and writes them as one JSON file to the feed repository's submissions branch through the GitHub
// contents API.
//
// Privacy: the client address is used only to derive a rate-limit key, HMAC-SHA256(RATE_SALT, address|day),
// that expires after two days; the address itself is never stored, written or logged. Nothing is logged.

import { MAX_BODY, checkSubmission, parseBody } from "./validate.js";
import { validateIdentitySubmission } from "./identity.js";
import { validateSealedNames } from "./names.js";

const PATH = "/v1/submit";
const IDENTITY_PATH = "/v1/submit-identity";
const NAMES_PATH = "/v1/submit-names";
// Each route has its own rate-limit key prefix, so identity posts never use up research slots, its own commit message and
// its own top-level folder. The research aggregator reads only submissions/ and maintainer/; identity/ is outside both.
const ROUTES = {
  [PATH]: { prefix: "rate:", message: "Add a research submission", folder: "submissions", check: checkSubmission, listKey: "claims" },
  [IDENTITY_PATH]: { prefix: "rate-identity:", message: "Add an identity submission", folder: "identity", check: validateIdentitySubmission, listKey: "items" },
  [NAMES_PATH]: { prefix: "rate-names:", message: "Add a sealed list of names", folder: "names", check: validateSealedNames },
};
const DEFAULT_LIMIT = 4;
const RATE_TTL_SECONDS = 2 * 24 * 60 * 60;
const GITHUB_API = "https://api.github.com";
const GITHUB_TIMEOUT_MS = 15_000;
const BOT = { name: "vedette-feed-relay", email: "relay@vedette-feed.invalid" };
const repoRE = /^[A-Za-z0-9-]{1,39}\/[A-Za-z0-9._-]{1,100}$/;
const branchRE = /^[A-Za-z0-9._-][A-Za-z0-9._/-]{0,99}$/;

export default {
  async fetch(request, env, _ctx) {
    try {
      return await handle(request, env);
    } catch {
      return json(503, { error: "unavailable" }, { "Retry-After": "86400" });
    }
  },
};

async function handle(request, env) {
  const url = new URL(request.url);
  const route = Object.hasOwn(ROUTES, url.pathname) ? ROUTES[url.pathname] : null;
  if (!route) return json(404, { error: "not found" });
  if (request.method !== "POST") return json(405, { error: "method not allowed" }, { Allow: "POST" });
  const type = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  if (type !== "application/json") return json(415, { error: "content type must be application/json" });

  const config = readConfig(env);
  if (!config) return json(503, { error: "the relay is not configured" }, { "Retry-After": "86400" });

  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  const rateKey = await rateLimitKey(config.salt, clientAddress(request), day, route.prefix);
  const used = Number.parseInt((await env.RATE_KV.get(rateKey)) ?? "0", 10) || 0;
  if (used >= config.limit) return json(429, { error: "too many submissions today" }, { "Retry-After": String(secondsToNextDay(now)) });

  const text = await readBody(request);
  if (text === null) return json(413, { error: `the body is larger than ${MAX_BODY} bytes` });
  if (text === undefined) return json(400, { error: "the body is not valid UTF-8" });
  const parsed = parseBody(text);
  if (parsed.error) return json(400, { error: parsed.error });
  const body = parsed.value;
  const result = route.check(body);
  if (result.error) return json(400, { error: result.error });
  const answer = { accepted: result.accepted.length, rejected: result.rejected };
  if (result.accepted.length === 0) return json(202, answer);

  // The slot is taken before the write: a client cannot hammer GitHub while it fails. A KV write that fails
  // (the free tier's daily write quota) refuses the submission, so the quota also bounds the commits.
  await env.RATE_KV.put(rateKey, String(used + 1), { expirationTtl: RATE_TTL_SECONDS });

  // A sealed list is stored as it came: it names no sender.
  const file = result.file ?? {
    schema: body.schema,
    contributor: result.contributor,
    box_version: result.boxVersion,
    [route.listKey]: result.accepted,
  };
  // Compact, one line: only the aggregator reads these files (people review its summary), and indenting a full
  // submission would cost about a millisecond more of the CPU budget and a third more bytes to hash and encode.
  const bytes = new TextEncoder().encode(JSON.stringify(file) + "\n");
  const digest = await sha256Hex(bytes);
  const name = result.contributor ? `${result.contributor}-${digest.slice(0, 8)}` : digest.slice(0, 32);
  const path = `${route.folder}/${day.slice(0, 4)}/${day.slice(5, 7)}/${day.slice(8, 10)}/${name}.json`;
  const ok = await writeFile(config, path, bytes, day, route.message);
  if (!ok) return json(503, { error: "the submission could not be stored; try again tomorrow" }, { "Retry-After": "86400" });
  return json(202, answer);
}

function readConfig(env) {
  const limit = env.RATE_LIMIT_PER_DAY === undefined ? DEFAULT_LIMIT : Number.parseInt(env.RATE_LIMIT_PER_DAY, 10);
  if (!env.RATE_KV || !env.GITHUB_TOKEN || !env.RATE_SALT || env.RATE_SALT.length < 16) return null;
  if (!repoRE.test(env.FEED_REPO || "") || !branchRE.test(env.FEED_BRANCH || "") || !(limit >= 1)) return null;
  return { token: env.GITHUB_TOKEN, salt: env.RATE_SALT, repo: env.FEED_REPO, branch: env.FEED_BRANCH, limit };
}

// clientAddress is the address Cloudflare saw. An IPv6 address counts as its /64: one subscriber usually
// holds a whole /64 and could otherwise take a new address per request.
export function clientAddress(request) {
  const ip = (request.headers.get("CF-Connecting-IP") || "").trim();
  if (!ip.includes(":")) return ip;
  const groups = expandIPv6(ip);
  return groups ? groups.slice(0, 4).join(":") + "::/64" : ip;
}

function expandIPv6(ip) {
  let s = ip.toLowerCase();
  const v4 = /(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s);
  if (v4) {
    const b = v4.slice(1).map(Number);
    if (b.some((x) => x > 255)) return null;
    s = s.slice(0, v4.index) + ((b[0] << 8) | b[1]).toString(16) + ":" + ((b[2] << 8) | b[3]).toString(16);
  }
  const halves = s.split("::");
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const fill = halves.length === 2 ? 8 - head.length - tail.length : 0;
  if (fill < 0 || (halves.length === 1 && head.length !== 8)) return null;
  const groups = [...head, ...Array(fill).fill("0"), ...tail];
  if (groups.length !== 8 || !groups.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return null;
  return groups.map((g) => g.replace(/^0+(?=.)/, ""));
}

export async function rateLimitKey(salt, address, day, prefix = "rate:") {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(salt), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, enc.encode(address + "|" + day));
  return prefix + hex(new Uint8Array(mac));
}

function secondsToNextDay(now) {
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  return Math.max(1, Math.ceil((next - now.getTime()) / 1000));
}

// readBody reads at most MAX_BODY bytes whatever Content-Length says: null when the body is larger,
// undefined when it is not valid UTF-8.
async function readBody(request) {
  const declared = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(declared) && declared > MAX_BODY) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) {
    all.set(c, at);
    at += c.byteLength;
  }
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(all);
  } catch {
    return undefined;
  }
}

// writeFile creates the file on the submissions branch. The same contributor sending the same claims on the
// same day gives the same path: a file that already exists counts as written.
async function writeFile(config, path, bytes, day, message) {
  const endpoint = `${GITHUB_API}/repos/${config.repo}/contents/${path}`;
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${config.token}`,
    "Content-Type": "application/json",
    "User-Agent": "vedette-feed-relay",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Author and committer are a fixed bot dated at the start of the day: the commit carries no time of day.
  const who = { ...BOT, date: `${day}T00:00:00Z` };
  const payload = JSON.stringify({ message, content: base64(bytes), branch: config.branch, committer: who, author: who });
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(endpoint, { method: "PUT", headers, body: payload, signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS) });
    if (res.status === 201 || res.status === 200) return true;
    if (res.status === 409) continue; // another write moved the branch meanwhile
    if (res.status === 422) {
      const got = await fetch(`${endpoint}?ref=${encodeURIComponent(config.branch)}`, { method: "GET", headers, signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS) });
      return got.status === 200;
    }
    return false;
  }
  return false;
}

async function sha256Hex(bytes) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
}

function hex(b) {
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

// base64 uses the runtime's native encoder: building a string from a 256 KiB body one char code at a time costs
// about 10 ms of CPU, the whole budget of the free plan. The loop below only serves runtimes without it.
function base64(bytes) {
  if (typeof bytes.toBase64 === "function") return bytes.toBase64();
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

function json(status, value, extra = {}) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extra },
  });
}
