#!/usr/bin/env node
// Publishes the files review put in a directory as the latest release (release.yml, "Commit and publish"):
//
//   GITHUB_REPOSITORY=owner/repo node scripts/publish-release.mjs <out> <base> <target commit> <notes file> <pack notice file>
//     [readings notice file] [names notice file]
//
// <out>/plan.json names the release's version, its feed files (each with its .minisig), its other unsigned assets (the ledger of the
// CVE readings and of the program names, whose hashes the signed files name) and the two parts of a new CVE pack; <base> holds
// the files of the release before. `gh release create` uploads to a draft and publishes it last, so boxes never see half a release. The
// parts are over 100 MB: when the release cannot be made with them it is made again without the new pack, carrying the pack manifest and
// signature of <base> unchanged (plan.json is rewritten to say so), so a pack problem never holds back the other feed files.
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const PACK = "cve-pack.json";
export const READINGS = "cve-readings.json";
export const NAMES = "names.json";

// assets is what the release carries, in upload order.
export function assets(plan, out, notice, readingsNotice, namesNotice) {
  const list = plan.files.flatMap((f) => [join(out, f), join(out, `${f}.minisig`)])
    .concat([...(plan.assets ?? []), ...plan.parts].map((p) => join(out, p)));
  // the terms of the records go with them
  if (plan.files.includes(PACK)) list.push(notice);
  if (readingsNotice && plan.files.includes(READINGS)) list.push(readingsNotice);
  if (namesNotice && plan.files.includes(NAMES)) list.push(namesNotice);
  return list;
}

// carryPack puts the pack manifest of base in out in the place of the new one and returns the plan of the release without the new pack.
export function carryPack(plan, out, base) {
  const files = plan.files.filter((f) => f !== PACK);
  if (existsSync(join(base, PACK)) && existsSync(join(base, `${PACK}.minisig`))) {
    for (const f of [PACK, `${PACK}.minisig`]) copyFileSync(join(base, f), join(out, f));
    files.push(PACK);
  }
  const next = { ...plan, files, parts: [] };
  writeFileSync(join(out, "plan.json"), JSON.stringify(next, null, 2) + "\n");
  return next;
}

function gh(args) {
  const r = spawnSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
  if (r.stdout) process.stdout.write(r.stdout);
  return r.status === 0;
}

function main([out, base, target, notes, notice, readingsNotice, namesNotice, extra]) {
  const repo = process.env.GITHUB_REPOSITORY;
  if (!repo || !notice || extra !== undefined) {
    console.error("usage: GITHUB_REPOSITORY=owner/repo node scripts/publish-release.mjs <out> <base> <target commit> <notes file> <pack notice file> [readings notice file] [names notice file]");
    return 2;
  }
  let plan = JSON.parse(readFileSync(join(out, "plan.json"), "utf8"));
  plan.parts ??= [];
  const v = plan.version;
  // published only when no longer a draft: its files were all uploaded before that
  const published = () => {
    const r = spawnSync("gh", ["release", "view", v, "--repo", repo, "--json", "isDraft", "--jq", ".isDraft"], { encoding: "utf8" });
    return r.status === 0 && r.stdout.trim() === "false";
  };
  const create = () => gh(["release", "create", v, ...assets(plan, out, notice, readingsNotice, namesNotice), "--repo", repo, "--target", target, "--title", `Feed ${v}`,
    "--notes-file", notes, "--latest"]) || published();
  if (create()) return 0;
  if (plan.parts.length === 0) return 1;
  console.log("::warning::the release could not be made with the new CVE pack; it goes out with the pack of the release before");
  plan = carryPack(plan, out, base);
  return create() ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv.slice(2)));
