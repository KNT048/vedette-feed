// prune-pack-parts.mjs: what it picks, and what it asks a stand-in `gh`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { plan } from "./prune-pack-parts.mjs";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "prune-pack-parts.mjs");
const DAY = 24 * 3600 * 1000, NOW = Date.now();
let id = 0;
// release is one published `age` days ago with every kind of file; names: the tag its manifest names (its own unless said, null: none)
function release(tag, age, { names = tag, parts = names === tag, draft = false } = {}) {
  const files = ["research.json", "research.json.minisig", "NOTICE-CVE-PACK.txt", ...(names === null ? [] : ["cve-pack.json", "cve-pack.json.minisig"]),
    ...(parts ? [`cve-pack-recent-${tag}.jsonl.xz`, `cve-pack-older-${tag}.jsonl.xz`] : [])];
  return { tag, published: new Date(NOW - age * DAY).toISOString(), draft, names, assets: files.map((name) => ({ id: ++id, name, size: 7e7 })) };
}
const tagOf = (releases) => (a) => releases.find((r) => r.assets.some((x) => x.id === a.id)).names;
const pick = (releases, latest = releases[0].tag) => plan(releases, latest, NOW, tagOf(releases)).map((a) => a.name);
const parts = (tag) => [`cve-pack-recent-${tag}.jsonl.xz`, `cve-pack-older-${tag}.jsonl.xz`];

test("only the two parts of releases older than 30 days go, the oldest first", () => {
  const rs = [release("2026.12.22.1", 0), release("2026.11.23.1", 29), release("2026.11.20.1", 31), release("2026.11.10.1", 42)];
  assert.deepEqual(pick(rs), [...parts("2026.11.10.1"), ...parts("2026.11.20.1")]);
});

test("a release that the latest manifest or one of the last 30 days names keeps its parts", () => {
  const rs = [release("2026.12.22.1", 0, { names: "2026.11.10.1" }), release("2026.12.10.1", 12, { names: "2026.11.12.1" }), release("2026.11.15.1", 37),
    release("2026.11.12.1", 40), release("2026.11.10.1", 42)];
  assert.deepEqual(pick(rs), parts("2026.11.15.1"));
});

test("the latest release and the one it names are kept however old they are", () => {
  const rs = [release("2026.10.02.1", 81, { names: "2026.10.01.1" }), release("2026.10.01.1", 82), release("2026.09.01.1", 112)];
  assert.deepEqual(pick(rs), parts("2026.09.01.1"));
});

test("drafts and releases with no readable date are left alone; a release with no pack is no obstacle", () => {
  const undated = { ...release("2026.10.03.1", 80), published: null };
  assert.deepEqual(pick([release("2026.12.22.1", 0, { names: null }), undated, release("2026.10.02.1", 81, { draft: true }), release("2026.10.01.1", 82)]), parts("2026.10.01.1"));
});

test("nothing goes when a manifest that counts does not read, or the latest release is not in the list", () => {
  const rs = [release("2026.12.22.1", 0), release("2026.12.10.1", 12, { names: "../latest" }), release("2026.11.10.1", 42)];
  assert.throws(() => pick(rs), /names no release/);
  assert.throws(() => pick(rs.slice(1), "2026.12.22.1"), /not in the list/);
});

// gh answers the list, the latest release and the manifests from GH_DATA, writes down each DELETE, and fails it when GH_DELETE=fail
const GH = `#!/usr/bin/env node
const fs = require("node:fs"), a = process.argv.slice(2), at = a.at(-1), rs = JSON.parse(fs.readFileSync(process.env.GH_DATA));
if (a.includes("DELETE")) { fs.appendFileSync(process.env.GH_LOG, at + "\\n"); process.exit(process.env.GH_DELETE === "fail" ? 1 : 0); }
if (at.endsWith("?per_page=100")) for (const r of rs) console.log(JSON.stringify(r));
else if (at.endsWith("/latest")) console.log(JSON.stringify({ tag_name: rs[0].tag }));
else { const r = rs.find((x) => x.assets.some((y) => at.endsWith("/assets/" + y.id))); console.log(process.env.GH_DAMAGED ? "{" : JSON.stringify({ tag: r.names })); }
`;
function prune(t, releases, args, env = {}) {
  const dir = mkdtempSync(join(tmpdir(), "prune-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "gh"), GH);
  chmodSync(join(dir, "gh"), 0o755);
  writeFileSync(join(dir, "data"), JSON.stringify(releases));
  const r = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8",
    env: { ...process.env, PATH: `${dir}:${process.env.PATH}`, GITHUB_REPOSITORY: "o/r", GH_DATA: join(dir, "data"), GH_LOG: join(dir, "log"), ...env } });
  return { status: r.status, text: r.stdout, deleted: existsSync(join(dir, "log")) ? readFileSync(join(dir, "log"), "utf8").trim().split("\n") : [] };
}

test("it lists without --apply and deletes exactly those assets with it", (t) => {
  const rs = [release("2026.12.22.1", 0), release("2026.11.10.1", 42)];
  const want = rs[1].assets.filter((a) => a.name.endsWith(".xz")).map((a) => `repos/o/r/releases/assets/${a.id}`);
  const dry = prune(t, rs, []);
  assert.deepEqual([dry.status, dry.deleted], [0, []]);
  assert.match(dry.text, /2 files, 140 MB\nwould delete 2026\.11\.10\.1 cve-pack-recent-2026\.11\.10\.1\.jsonl\.xz \(70 MB\)/);
  const done = prune(t, rs, ["--apply"]);
  assert.deepEqual([done.status, done.deleted], [0, want]);
  assert.match(done.text, /^delete 2026\.11\.10\.1/m);
});

test("at most 20 files a run; a damaged manifest or a refused deletion is a warning", (t) => {
  const rs = [release("2026.12.22.1", 0), ...Array.from({ length: 15 }, (_, i) => release(`2026.10.${10 + i}.1`, 70 - i))];
  assert.equal(prune(t, rs, ["--apply"]).deleted.length, 20);
  const damaged = prune(t, rs, ["--apply"], { GH_DAMAGED: "1" });
  assert.deepEqual(damaged.deleted, []);
  assert.match(damaged.text, /::warning::/);
  assert.match(prune(t, rs, ["--apply"], { GH_DELETE: "fail" }).text, /::warning::/);
  assert.equal(prune(t, rs, ["--force"]).status, 2);
});
