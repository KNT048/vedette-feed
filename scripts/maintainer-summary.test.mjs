// The maintainer-file section of the aggregate summary, on a throwaway git repository.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { maintainerSummary, md } from "./maintainer-summary.mjs";

const item = (patch = {}) => ({
  cve: "CVE-2024-3400", product: { cpe: "cpe:2.3:o:paloaltonetworks:pan-os" }, line: "10.2", verdict: "affected",
  quote_check: "person", url: "https://security.paloaltonetworks.com/CVE-2024-3400", ...patch,
});

function repo() {
  const dir = mkdtempSync(join(tmpdir(), "maintainer-summary-"));
  execFileSync("git", ["-C", dir, "init", "--quiet"]);
  return dir;
}

function commit(dir, path, body, who, date) {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), typeof body === "string" ? body : JSON.stringify(body));
  execFileSync("git", ["-C", dir, "add", "--", path]);
  execFileSync("git", ["-C", dir, "-c", "commit.gpgsign=false", "commit", "--quiet", "-m", "add"], {
    env: { ...process.env, GIT_AUTHOR_NAME: who.name, GIT_AUTHOR_EMAIL: who.email, GIT_COMMITTER_NAME: who.name, GIT_COMMITTER_EMAIL: who.email, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
  });
}

const owner = { name: "Feed Maintainer", email: "maintainer@example.org" };
const relay = { name: "vedette-feed-relay", email: "relay@vedette-feed.invalid" };

test("no maintainer files: no section", () => {
  const dir = repo();
  try {
    commit(dir, "submissions/2026/12/01/c-x-00000000.json", { items: [item()] }, relay, "2026-12-01T00:00:00Z");
    assert.equal(maintainerSummary(dir), "");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("each file is listed newest first with the commit that added it and its items", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { items: [item()] }, owner, "2026-12-01T09:00:00Z");
    commit(dir, "maintainer/2026/12/02/bbbbbbbb.json", { items: [item({ cve: "CVE-2024-0012" }), item({ verdict: "not_affected" })] }, owner, "2026-12-02T09:00:00Z");
    const out = maintainerSummary(dir);
    assert.match(out, /^## The maintainer's own files/);
    const a = out.indexOf("aaaaaaaa"), b = out.indexOf("bbbbbbbb");
    assert.ok(b > 0 && a > b, "newest first");
    assert.match(out, /by Feed Maintainer \\<maintainer\\@example\.org\\>/);
    assert.match(out, /2 item\(s\):/);
    assert.match(out, /\| CVE-2024-0012 \|/);
    assert.ok(!out.includes("Do not merge"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a file written under the relay's identity or changed later is flagged", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { items: [item()] }, relay, "2026-12-01T09:00:00Z");
    commit(dir, "maintainer/2026/12/01/bbbbbbbb.json", { items: [item()] }, owner, "2026-12-01T10:00:00Z");
    commit(dir, "maintainer/2026/12/01/bbbbbbbb.json", { items: [item({ verdict: "not_affected" })] }, { name: "Someone", email: "x@example.net" }, "2026-12-01T11:00:00Z");
    commit(dir, "maintainer/2026/12/01/cccccccc.json", "{not json", owner, "2026-12-01T12:00:00Z");
    const out = maintainerSummary(dir);
    assert.match(out, /Written under the relay's identity/);
    assert.match(out, /Changed 1 time\(s\) after it was added\*\*, by Someone/);
    assert.match(out, /not valid JSON; the aggregator rejects it/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("text from a file cannot add Markdown, HTML, links or table cells", () => {
  const dir = repo();
  try {
    const evil = item({ cve: "CVE-1|<img src=x>", line: "[x](https://evil.example)", url: "javascript:alert(1)\n| a |", product: { cpe: "`code` **b**" } });
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { items: [evil] }, { name: "<b>x</b>", email: "e@x" }, "2026-12-01T09:00:00Z");
    const out = maintainerSummary(dir);
    const row = out.split("\n").find((l) => l.startsWith("| CVE-1"));
    assert.ok(row, out);
    assert.equal(row.split(/(?<!\\)\|/).length, 8, "six cells, no more");
    assert.ok(!/(?<!\\)[<>[\]`*]/.test(row), row);
    assert.ok(!out.includes("<b>"));
    assert.equal(md("a‮b\nc"), "a b c");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("the section is capped, older files counted", () => {
  const dir = repo();
  try {
    for (let i = 0; i < 30; i++) {
      commit(dir, `maintainer/2026/12/01/${String(i).padStart(8, "0")}.json`, { items: Array.from({ length: 10 }, () => item()) }, owner, `2026-12-01T09:${String(i).padStart(2, "0")}:00Z`);
    }
    const out = maintainerSummary(dir, 6000);
    assert.ok(out.length < 8000, String(out.length));
    assert.match(out, /older file\(s\) not listed here/);
    assert.ok(out.includes("00000029.json"), "the newest is listed");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
