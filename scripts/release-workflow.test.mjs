// The steps of the release workflow that can be run here: their shell, with gh and the tool replaced.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const takeLedger = fileURLToPath(new URL("./take-ledger.sh", import.meta.url));
const workflow = readFileSync(new URL("../.github/workflows/release.yml", import.meta.url), "utf8");

// runBlock is the shell of the step called name in job.
function runBlock(job, name) {
  const lines = workflow.split("\n");
  const from = lines.indexOf(`  ${job}:`);
  const step = lines.indexOf(`      - name: ${name}`, from);
  const run = lines.indexOf("        run: |", step);
  assert.ok(from >= 0 && step > from && run > step, `${job}: ${name}`);
  const body = [];
  for (const line of lines.slice(run + 1)) {
    if (line !== "" && !line.startsWith("          ")) break;
    body.push(line.slice(10));
  }
  return body.join("\n");
}

test("the names job takes the names and the CVE readings of the release, and checks them", () => {
  const dir = mkdtempSync(join(tmpdir(), "names-job-"));
  const assets = ["names.json", "names.json.minisig", "names-ledger.jsonl.xz", "cve-readings.json", "cve-readings.json.minisig"];
  for (const d of ["tool", "bin", "feed-main/scripts"]) mkdirSync(join(dir, d), { recursive: true });
  copyFileSync(takeLedger, join(dir, "feed-main/scripts/take-ledger.sh"));
  const script = (path, text) => {
    writeFileSync(join(dir, path), `#!/bin/sh\n${text}\n`);
    chmodSync(join(dir, path), 0o755);
  };
  // gh release list names one release, gh release view lists its assets; gh release download --pattern X makes base/X
  script("bin/gh", `if [ "$2" = list ]; then echo 2026.12.29.1; elif [ "$2" = view ]; then printf '%s\\n' ${assets.join(" ")}; else while [ "$1" != --pattern ]; do shift; done; : > "base/$2"; fi`);
  script("tool/vedette-feed", `ls base > verified`);
  const r = spawnSync("bash", ["-eo", "pipefail", "-c", runBlock("names", "Take the names published now")], {
    cwd: dir, encoding: "utf8",
    env: { PATH: `${join(dir, "bin")}:${process.env.PATH}`, GITHUB_REPOSITORY: "o/r", RELEASE_KEY: "a", RELEASE_BACKUP_KEY: "b", FEED_KEY: "c" },
  });
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(readdirSync(join(dir, "base")).sort(), [...assets].sort());
  const verified = readFileSync(join(dir, "verified"), "utf8").split("\n");
  for (const file of ["names.json", "cve-readings.json", "cve-readings.json.minisig"]) assert.ok(verified.includes(file), `${file} was not checked`);
  rmSync(dir, { recursive: true, force: true });
});

// take runs take-ledger.sh against releases (tag -> its assets, newest last); the downloads of the tags in broken fail.
function take(releases, broken = []) {
  const dir = mkdtempSync(join(tmpdir(), "take-ledger-"));
  mkdirSync(join(dir, "bin"));
  for (const [tag, assets] of Object.entries(releases)) writeFileSync(join(dir, `${tag}.assets`), assets.join("\n") + "\n");
  writeFileSync(join(dir, "bin/gh"), `#!/bin/bash
case "$2" in
  list) printf '%s\n' ${Object.keys(releases).join(" ")};;
  view) cat "$3.assets";;
  download) case " ${broken.join(" ")} " in *" $3 "*) exit 1;; esac; echo "$3" > "$7/$9";;
esac
`);
  chmodSync(join(dir, "bin/gh"), 0o755);
  const r = spawnSync("bash", [takeLedger, "names-ledger.jsonl.xz", "base"], {
    cwd: dir, encoding: "utf8",
    env: { PATH: `${join(dir, "bin")}:${process.env.PATH}`, GITHUB_REPOSITORY: "o/r", TAKE_LEDGER_WAITS: "0 0" },
  });
  const got = join(dir, "base/names-ledger.jsonl.xz");
  const from = existsSync(got) ? readFileSync(got, "utf8").trim() : "";
  rmSync(dir, { recursive: true, force: true });
  return { status: r.status, from };
}

test("a ledger is taken from the newest release that has it", () => {
  const with_ = ["names.json", "names-ledger.jsonl.xz"];
  assert.deepEqual(take({ "2026.12.29.2": with_, "2026.12.29.10": with_ }), { status: 0, from: "2026.12.29.10" });
  assert.deepEqual(take({ "2026.12.29.2": with_, "2026.12.29.10": ["names.json"] }), { status: 0, from: "2026.12.29.2" });
  assert.deepEqual(take({ "2026.12.29.2": ["names.json"] }), { status: 0, from: "" });
});

test("a ledger that is there and cannot be had is a failure, never an older one", () => {
  const with_ = ["names-ledger.jsonl.xz"];
  assert.deepEqual(take({ "2026.12.29.2": with_, "2026.12.29.10": with_ }, ["2026.12.29.10"]), { status: 1, from: "" });
});
