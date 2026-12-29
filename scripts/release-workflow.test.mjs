// The steps of the release workflow that can be run here: their shell, with gh and the tool replaced.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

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
  mkdirSync(join(dir, "tool"));
  mkdirSync(join(dir, "bin"));
  const script = (path, text) => {
    writeFileSync(join(dir, path), `#!/bin/sh\n${text}\n`);
    chmodSync(join(dir, path), 0o755);
  };
  // gh release view lists the assets; gh release download --pattern X makes base/X
  script("bin/gh", `if [ "$2" = view ]; then printf '%s\\n' ${assets.join(" ")}; else while [ "$1" != --pattern ]; do shift; done; : > "base/$2"; fi`);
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
