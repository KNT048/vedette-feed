#!/usr/bin/env node
// Deletes the data parts of old CVE packs (cve-pack-recent-*.jsonl.xz and cve-pack-older-*.jsonl.xz, about 145 MB a day) from releases
// published more than 30 days ago (release.yml, last step). Boxes do not use a pack older than 14 days.
//
//   GITHUB_REPOSITORY=owner/repo node scripts/prune-pack-parts.mjs [--apply]
//
// It prints what it would delete; only --apply deletes. Nothing else is ever deleted: no manifest, signature, feed file or release.
// Kept whatever their age: the parts of the latest release, and of every release a manifest names that is in the latest release or in
// one of the last 30 days (a release whose pack failed names an earlier one). When one of those manifests cannot be read, nothing is
// deleted: what it names is not known.
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export const KEEP_DAYS = 30;
const MAX_A_RUN = 20; // assets; a day adds two, so the rest waits for the next runs
const MANIFEST = "cve-pack.json";
const PART = /^cve-pack-(recent|older)-[0-9]{4}\.[0-9]{2}\.[0-9]{2}\.[0-9]{1,6}\.jsonl\.xz$/;
const TAG = /^[0-9]{4}\.[0-9]{2}\.[0-9]{2}\.[0-9]{1,6}$/;

// plan says which assets go. releases: { tag, published, draft, assets: [{ id, name, size }] }; latest: the latest release's tag;
// manifestTag(asset) returns the tag a manifest names, and throws when it does not read.
export function plan(releases, latest, now, manifestTag) {
  if (!releases.some((r) => r.tag === latest)) throw new Error(`the latest release ${latest} is not in the list`);
  const since = now - KEEP_DAYS * 24 * 3600 * 1000;
  // a release with no readable date counts as new: its manifest is read and its parts stay
  const old = (r) => Date.parse(r.published) < since;
  const kept = new Set([latest]);
  for (const r of releases) {
    if (old(r) && r.tag !== latest) continue;
    for (const a of r.assets.filter((x) => x.name === MANIFEST)) {
      const tag = manifestTag(a);
      if (typeof tag !== "string" || !TAG.test(tag)) throw new Error(`the manifest of ${r.tag} names no release`);
      kept.add(tag);
    }
  }
  return releases.filter((r) => !r.draft && old(r) && !kept.has(r.tag))
    .sort((a, b) => Date.parse(a.published) - Date.parse(b.published))
    .flatMap((r) => r.assets.filter((a) => PART.test(a.name)).map((a) => ({ tag: r.tag, ...a })));
}

function api(args) {
  const r = spawnSync("gh", ["api", ...args], { encoding: "utf8", maxBuffer: 256 << 20 });
  if (r.status !== 0) throw new Error(`gh api ${args.at(-1)}: ${(r.stderr || r.error?.message || "failed").trim().slice(0, 300)}`);
  return r.stdout;
}

function main(args) {
  const repo = process.env.GITHUB_REPOSITORY;
  if (!repo || args.some((a) => a !== "--apply")) {
    console.error("usage: GITHUB_REPOSITORY=owner/repo node scripts/prune-pack-parts.mjs [--apply]");
    return 2;
  }
  const base = `repos/${repo}/releases`;
  const releases = api(["--paginate", "--jq",
    ".[] | {tag: .tag_name, published: .published_at, draft, assets: [.assets[] | {id, name, size}]}", `${base}?per_page=100`])
    .split("\n").filter(Boolean).map((l) => JSON.parse(l));
  const latest = JSON.parse(api([`${base}/latest`])).tag_name;
  const all = plan(releases, latest, Date.now(), (a) => JSON.parse(api(["-H", "Accept: application/octet-stream", `${base}/assets/${a.id}`])).tag);
  const now = all.slice(0, MAX_A_RUN), apply = args.includes("--apply");
  const mb = (list) => Math.round(list.reduce((n, a) => n + a.size, 0) / 1e6);
  console.log(`CVE pack parts of releases older than ${KEEP_DAYS} days: ${all.length} files, ${mb(all)} MB${all.length > now.length ? `; ${now.length} this run` : ""}`);
  for (const a of now) console.log(`${apply ? "delete" : "would delete"} ${a.tag} ${a.name} (${mb([a])} MB)`);
  if (!apply) return 0;
  for (const a of now) api(["-X", "DELETE", `${base}/assets/${a.id}`]);
  if (now.length) console.log(`deleted ${now.length} files`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    console.log(`::warning::old CVE pack parts were not all deleted: ${e.message}`);
    process.exitCode = 1;
  }
}
