#!/usr/bin/env node
// Prints the statement the release key signs for a feed file, exactly as a Vedette box rebuilds it before it
// checks the signature:
//
//   vedette research feed v2
//   version <the file's "version">
//   <SHA-256 of the file's bytes, lower-case hex> research.json
//
// Usage: node scripts/statement.mjs feed/research.json > research.statement
// It signs nothing and reads no key. It refuses a file a box would refuse before reading any claim.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const MAX_FEED_BYTES = 16 << 20;
const FEED_SCHEMA = "vedette.research.feed.v2";
const versionRE = /^[0-9A-Za-z.+_-]{1,64}$/;
const TOP_KEYS = ["schema", "version", "published", "claims"];

function fail(message) {
  process.stderr.write(`statement: ${message}\n`);
  process.exit(1);
}

const path = process.argv[2];
if (!path || process.argv.length > 3) fail("usage: node scripts/statement.mjs <research.json>");
const data = readFileSync(path);
if (data.length > MAX_FEED_BYTES) fail(`the file is larger than ${MAX_FEED_BYTES} bytes`);
let feed;
try {
  feed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(data));
} catch {
  fail("the file is not valid UTF-8 JSON");
}
if (feed === null || typeof feed !== "object" || Array.isArray(feed)) fail("the file is not a JSON object");
for (const k of Object.keys(feed)) if (!TOP_KEYS.includes(k)) fail(`unknown top-level field ${JSON.stringify(k)}`);
if (feed.schema !== FEED_SCHEMA) fail(`schema must be ${FEED_SCHEMA}`);
if (typeof feed.version !== "string" || !versionRE.test(feed.version)) fail("version must match [0-9A-Za-z.+_-]{1,64}");
if (!Array.isArray(feed.claims)) fail("claims must be a list");

const sum = createHash("sha256").update(data).digest("hex");
process.stdout.write(`vedette research feed v2\nversion ${feed.version}\n${sum} research.json\n`);
