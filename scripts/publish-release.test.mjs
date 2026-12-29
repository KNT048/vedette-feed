// publish-release.mjs against a stand-in `gh` that writes down what it was asked.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assets } from "./publish-release.mjs";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "publish-release.mjs");
const PARTS = ["cve-pack-recent-2026.12.23.1.jsonl.xz", "cve-pack-older-2026.12.23.1.jsonl.xz"];
// gh fails a release with parts when GH_PARTS=fail, every release when GH_PARTS=down, and answers `release view` with GH_VIEW
const GH = `#!/usr/bin/env node
const a = process.argv.slice(2);
require("node:fs").appendFileSync(process.env.GH_LOG, JSON.stringify(a) + "\\n");
if (a[1] === "view") { if (!process.env.GH_VIEW) process.exit(1); console.log(process.env.GH_VIEW); process.exit(0); }
process.exit(process.env.GH_PARTS === "down" || process.env.GH_PARTS === "fail" && a.some((x) => x.endsWith(".xz")) ? 1 : 0);
`;

// publish runs the script for a release of research.json with a new pack; it returns its status, the assets of each try and the folder.
function publish(t, { parts = PARTS, basePack = true, env = {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "publish-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const d of ["out", "base", "bin"]) mkdirSync(join(dir, d));
  writeFileSync(join(dir, "bin/gh"), GH);
  chmodSync(join(dir, "bin/gh"), 0o755);
  const plan = { release: true, version: "2026.12.23.1", files: ["research.json", "cve-pack.json"], carried: [], parts };
  writeFileSync(join(dir, "out/plan.json"), JSON.stringify(plan));
  for (const f of ["cve-pack.json", "cve-pack.json.minisig"]) {
    writeFileSync(join(dir, "out", f), `new ${f}`);
    if (basePack) writeFileSync(join(dir, "base", f), `old ${f}`);
  }
  const log = join(dir, "gh.log");
  const r = spawnSync(process.execPath, [SCRIPT, join(dir, "out"), join(dir, "base"), "c0ffee", join(dir, "notes.md"), join(dir, "NOTICE-CVE-PACK.txt")],
    { encoding: "utf8", env: { ...process.env, PATH: `${join(dir, "bin")}:${process.env.PATH}`, GH_LOG: log, GITHUB_REPOSITORY: "o/r", ...env } });
  const calls = existsSync(log) ? readFileSync(log, "utf8").trim().split("\n").map((l) => JSON.parse(l)) : [];
  const tries = calls.filter((a) => a[1] === "create");
  return { status: r.status, dir, tries, text: r.stdout, files: tries.map((a) => a.slice(3, a.indexOf("--repo")).map((p) => basename(p))) };
}
const read = (r, f) => readFileSync(join(r.dir, "out", f), "utf8");
const FEED = ["research.json", "research.json.minisig"], MANIFEST = ["cve-pack.json", "cve-pack.json.minisig"], NOTICE = "NOTICE-CVE-PACK.txt";

test("a release carries the feed files, the pack's manifest, its parts and its terms, as the latest release", (t) => {
  const r = publish(t);
  assert.equal(r.status, 0);
  assert.deepEqual(r.files, [[...FEED, ...MANIFEST, ...PARTS, NOTICE]]);
  assert.deepEqual(r.tries[0].slice(-9), ["--repo", "o/r", "--target", "c0ffee", "--title", "Feed 2026.12.23.1", "--notes-file", join(r.dir, "notes.md"), "--latest"]);
  assert.equal(read(r, "cve-pack.json"), "new cve-pack.json");
});

test("when the parts cannot be uploaded, the release goes out with the manifest and signature of the one before", (t) => {
  const r = publish(t, { env: { GH_PARTS: "fail" } });
  assert.equal(r.status, 0);
  assert.deepEqual(r.files[1], [...FEED, ...MANIFEST, NOTICE]);
  assert.equal(read(r, "cve-pack.json"), "old cve-pack.json");
  assert.equal(read(r, "cve-pack.json.minisig"), "old cve-pack.json.minisig");
  assert.deepEqual(JSON.parse(read(r, "plan.json")).parts, []);
  assert.match(r.text, /::warning::/);
});

test("with no pack before, the release goes out without one", (t) => {
  const r = publish(t, { basePack: false, env: { GH_PARTS: "fail" } });
  assert.equal(r.status, 0);
  assert.deepEqual(r.files[1], FEED);
  assert.deepEqual(JSON.parse(read(r, "plan.json")).files, ["research.json"]);
});

test("a release that cannot be made at all fails; one published in spite of an error is not made twice", (t) => {
  assert.equal(publish(t, { env: { GH_PARTS: "down" } }).status, 1);
  const carried = publish(t, { parts: [], env: { GH_PARTS: "down" } });
  assert.deepEqual([carried.status, carried.tries.length], [1, 1]);
  const late = publish(t, { env: { GH_PARTS: "down", GH_VIEW: "false" } });
  assert.deepEqual([late.status, late.tries.length], [0, 1]);
});

test("the CVE readings go with their ledger and their terms", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "publish-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const plan = { files: ["research.json", "cve-readings.json"], assets: ["cve-readings-ledger.jsonl.xz"], parts: [] };
  const got = assets(plan, dir, "PACK", "READINGS").map((p) => basename(p));
  assert.deepEqual(got, [...FEED, "cve-readings.json", "cve-readings.json.minisig", "cve-readings-ledger.jsonl.xz", "READINGS"]);
});

test("the program names go with their ledger and their terms", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "publish-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const plan = { files: ["research.json", "names.json"], assets: ["names-ledger.jsonl.xz"], parts: [] };
  const got = assets(plan, dir, "PACK", "READINGS", "NAMES").map((p) => basename(p));
  assert.deepEqual(got, [...FEED, "names.json", "names.json.minisig", "names-ledger.jsonl.xz", "NAMES"]);
});
