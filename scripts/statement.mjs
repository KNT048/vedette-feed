#!/usr/bin/env node
// Prints the statement the release key signs for a feed file, exactly as a Vedette box rebuilds it before it
// checks the signature:
//
//   vedette research feed v2
//   version <the file's "version">
//   <SHA-256 of the file's bytes, lower-case hex> research.json
//
// The identity feed has the same form with its own header and name (the file's schema picks the form):
//
//   vedette identity feed v1
//   version <the file's "version">
//   <SHA-256 of the file's bytes, lower-case hex> identity.json
//
// Usage: node scripts/statement.mjs feed/research.json > research.statement
//        node scripts/statement.mjs feed/identity.json > identity.statement
// It signs nothing and reads no key. It refuses a file a box would refuse before reading any claim.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const MAX_FEED_BYTES = 16 << 20;
const FEEDS = {
  "vedette.research.feed.v2": { header: "vedette research feed v2", file: "research.json", list: "claims" },
  "vedette.identity.feed.v1": { header: "vedette identity feed v1", file: "identity.json", list: "items" },
};
const versionRE = /^[0-9A-Za-z.+_-]{1,64}$/;

function fail(message) {
  process.stderr.write(`statement: ${message}\n`);
  process.exit(1);
}

const path = process.argv[2];
if (!path || process.argv.length > 3) fail("usage: node scripts/statement.mjs <research.json|identity.json>");
const data = readFileSync(path);
if (data.length > MAX_FEED_BYTES) fail(`the file is larger than ${MAX_FEED_BYTES} bytes`);
let feed;
try {
  feed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(data));
} catch {
  fail("the file is not valid UTF-8 JSON");
}
if (feed === null || typeof feed !== "object" || Array.isArray(feed)) fail("the file is not a JSON object");
const form = typeof feed.schema === "string" && Object.hasOwn(FEEDS, feed.schema) ? FEEDS[feed.schema] : null;
if (!form) fail(`schema must be one of ${Object.keys(FEEDS).join(", ")}`);
const TOP_KEYS = ["schema", "version", "published", form.list];
for (const k of Object.keys(feed)) if (!TOP_KEYS.includes(k)) fail(`unknown top-level field ${JSON.stringify(k)}`);
if (typeof feed.version !== "string" || !versionRE.test(feed.version)) fail("version must match [0-9A-Za-z.+_-]{1,64}");
if (!Array.isArray(feed[form.list])) fail(`${form.list} must be a list`);

const sum = createHash("sha256").update(data).digest("hex");
process.stdout.write(`${form.header}\nversion ${feed.version}\n${sum} ${form.file}\n`);
