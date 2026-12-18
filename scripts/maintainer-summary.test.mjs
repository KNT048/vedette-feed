// The maintainer-file section of the aggregate summary, on a throwaway git repository.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { compose, maintainerSummary, md } from "./maintainer-summary.mjs";

const SCHEMA = "vedette.research.withdrawal.v2";
// item is one withdrawal of a maintainer file: patch fields reason and withdrawn_at go on the entry, the rest on its claim.
const item = ({ reason = "the vendor corrected its advisory", withdrawn_at = "2026-12-01", ...patch } = {}) => ({
  claim: { cve: "CVE-2024-3400", product: { cpe: "cpe:2.3:o:paloaltonetworks:pan-os" }, scheme: "dotted/1", scope: "range", status: "affected",
    introduced: "10.2", fixed: "10.2.9", last_affected: "", ...patch },
  reason, withdrawn_at,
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
  commitStaged(dir, who, date);
}

function commitStaged(dir, who, date) {
  execFileSync("git", ["-C", dir, "-c", "commit.gpgsign=false", "commit", "--quiet", "-m", "add"], {
    env: { ...process.env, GIT_AUTHOR_NAME: who.name, GIT_AUTHOR_EMAIL: who.email, GIT_COMMITTER_NAME: who.name, GIT_COMMITTER_EMAIL: who.email, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
  });
}

const owner = { name: "Feed Maintainer", email: "maintainer@example.org" };
const relay = { name: "vedette-feed-relay", email: "relay@vedette-feed.invalid" };

test("no maintainer files: no section", () => {
  const dir = repo();
  try {
    commit(dir, "submissions/2026/12/01/c-x-00000000.json", { schema: SCHEMA, withdrawals: [item()] }, relay, "2026-12-01T00:00:00Z");
    assert.equal(maintainerSummary(dir), "");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("each file is listed newest first with the commit that added it and its withdrawals", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: SCHEMA, withdrawals: [item()] }, owner, "2026-12-01T09:00:00Z");
    commit(dir, "maintainer/2026/12/02/bbbbbbbb.json", { schema: SCHEMA, withdrawals: [item({ cve: "CVE-2024-0012" }), item({ status: "unaffected" })] }, owner, "2026-12-02T09:00:00Z");
    const out = maintainerSummary(dir);
    assert.match(out, /^## The maintainer's own files/);
    const a = out.indexOf("aaaaaaaa"), b = out.indexOf("bbbbbbbb");
    assert.ok(b > 0 && a > b, "newest first");
    assert.match(out, /by Feed Maintainer \\<maintainer\\@example\.org\\>/);
    assert.match(out, /2 withdrawal\(s\):/);
    assert.match(out, /\| CVE-2024-0012 \|/);
    assert.ok(!out.includes("Do not merge"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a file written under the relay's identity or changed later is flagged", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: SCHEMA, withdrawals: [item()] }, relay, "2026-12-01T09:00:00Z");
    commit(dir, "maintainer/2026/12/01/bbbbbbbb.json", { schema: SCHEMA, withdrawals: [item()] }, owner, "2026-12-01T10:00:00Z");
    commit(dir, "maintainer/2026/12/01/bbbbbbbb.json", { schema: SCHEMA, withdrawals: [item({ status: "unaffected" })] }, { name: "Someone", email: "x@example.net" }, "2026-12-01T11:00:00Z");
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
    const evil = item({ cve: "CVE-1|<img src=x>", introduced: "[x](https://evil.example)", reason: "javascript:alert(1)\n| a |", product: { cpe: "`code` **b**" } });
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: SCHEMA, withdrawals: [evil] }, { name: "<b>x</b>", email: "e@x" }, "2026-12-01T09:00:00Z");
    const out = maintainerSummary(dir);
    const row = out.split("\n").find((l) => l.startsWith("| CVE-1"));
    assert.ok(row, out);
    assert.equal(row.split(/(?<!\\)\|/).length, 10, "eight cells, no more");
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
      commit(dir, `maintainer/2026/12/01/${String(i).padStart(8, "0")}.json`, { schema: SCHEMA, withdrawals: Array.from({ length: 10 }, () => item()) }, owner, `2026-12-01T09:${String(i).padStart(2, "0")}:00Z`);
    }
    const out = maintainerSummary(dir, { maxBytes: 6000 });
    assert.ok(Buffer.byteLength(out) <= 6000, String(Buffer.byteLength(out)));
    assert.match(out, /^\*\*This list is cut: .*older file\(s\) are not shown/m);
    assert.equal(out.match(/This list is cut/g).length, 2, "said at the top and at the bottom");
    assert.ok(out.includes("00000029.json"), "the newest is listed");
    assert.ok(!out.includes("00000000.json"), "the oldest is not");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("files are ordered by the branch history, not by the dates commits claim", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/05/aaaaaaaa.json", { schema: SCHEMA, withdrawals: [item()] }, owner, "2026-12-05T09:00:00Z");
    // added later in the history, back-dated by its writer
    commit(dir, "maintainer/2020/01/01/bbbbbbbb.json", { schema: SCHEMA, withdrawals: [item({ cve: "CVE-2024-0012" })] }, { name: "Someone", email: "x@example.net" }, "2020-01-01T00:00:00Z");
    const out = maintainerSummary(dir);
    assert.ok(out.indexOf("bbbbbbbb") < out.indexOf("aaaaaaaa"), "the back-dated file is the newest one");
    assert.match(out, /claimed date 2020-01-01/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a huge first file is cut to the budget, counted in UTF-8 bytes", () => {
  const dir = repo();
  try {
    const claims = Array.from({ length: 800 }, (_, i) => item({ cve: `CVE-2024-${10000 + i}`, introduced: "日本語".repeat(20), reason: "https://例え.example/" + "ü".repeat(90) }));
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: SCHEMA, withdrawals: claims }, owner, "2026-12-01T09:00:00Z");
    const out = maintainerSummary(dir, { maxBytes: 8000 });
    assert.ok(Buffer.byteLength(out) <= 8000, String(Buffer.byteLength(out)));
    assert.match(out, /more withdrawal\(s\) of this file are not listed here/);
    assert.match(out, /This list is cut: \d+ withdrawal\(s\) of the last file listed are not shown/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("more files than are read: a warning, not a silent drop", () => {
  const dir = repo();
  try {
    mkdirSync(join(dir, "maintainer/2026/12/01"), { recursive: true });
    for (let i = 0; i < 5; i++) writeFileSync(join(dir, `maintainer/2026/12/01/${i}.json`), JSON.stringify({ schema: SCHEMA, withdrawals: [item()] }));
    execFileSync("git", ["-C", dir, "add", "--", "maintainer"]);
    commitStaged(dir, owner, "2026-12-01T09:00:00Z");
    const out = maintainerSummary(dir, { maxFiles: 3 });
    assert.match(out, /More than 3 files are under maintainer\/ and identity-maintainer\/: only the first 3 were read here/);
    assert.equal((out.match(/^### /gm) || []).length, 3);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("the review summary never exceeds its budget and says where it is cut", () => {
  const section = "## The maintainer's own files\n\n" + "x".repeat(15000) + "\n";
  const summary = Array.from({ length: 3000 }, (_, i) => `| CVE-2024-${i} | é ✓ 日本 | affected |`).join("\n") + "\n";
  const out = compose(section, summary, 60000);
  assert.ok(Buffer.byteLength(out) <= 60000, String(Buffer.byteLength(out)));
  assert.ok(out.startsWith(section), "the maintainer section is kept whole");
  assert.match(out, /The summary is cut here: \d+ more bytes are not shown/);
  assert.ok(!out.includes("�"), "never cut inside a character");
  assert.equal(compose(section, "short\n", 60000), section + "short\n");
});

test("the command writes the section and the summary within --max", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: SCHEMA, withdrawals: Array.from({ length: 400 }, () => item()) }, owner, "2026-12-01T09:00:00Z");
    const summaryFile = join(dir, "summary.md");
    writeFileSync(summaryFile, "# Summary\n" + "line of the aggregator's summary\n".repeat(5000));
    const script = new URL("./maintainer-summary.mjs", import.meta.url).pathname;
    const out = execFileSync(process.execPath, [script, dir, "--summary", summaryFile, "--max", "60000"], { encoding: "utf8" });
    assert.ok(Buffer.byteLength(out) <= 60000);
    assert.ok(out.startsWith("## The maintainer's own files"));
    assert.match(out, /# Summary/);
    assert.match(out, /The summary is cut here/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("merge commits on the branch put a warning at the top of the section", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: SCHEMA, withdrawals: [item()] }, owner, "2026-12-01T09:00:00Z");
    assert.ok(!maintainerSummary(dir).includes("merge commits"), "no merge: no warning");
    const base = execFileSync("git", ["-C", dir, "rev-parse", "--abbrev-ref", "HEAD"], { encoding: "utf8" }).trim();
    execFileSync("git", ["-C", dir, "switch", "--quiet", "-c", "side"]);
    commit(dir, "maintainer/2026/12/02/bbbbbbbb.json", { schema: SCHEMA, withdrawals: [item({ cve: "CVE-2024-0012" })] }, owner, "2026-12-02T09:00:00Z");
    execFileSync("git", ["-C", dir, "switch", "--quiet", base]);
    commit(dir, "submissions/2026/12/02/c-x-00000000.json", { schema: SCHEMA, withdrawals: [] }, relay, "2026-12-02T10:00:00Z");
    const env = { ...process.env, GIT_AUTHOR_NAME: "<b>x</b>", GIT_AUTHOR_EMAIL: "e@x", GIT_COMMITTER_NAME: "x", GIT_COMMITTER_EMAIL: "e@x" };
    execFileSync("git", ["-C", dir, "-c", "commit.gpgsign=false", "merge", "--quiet", "--no-ff", "-m", "Merge [it](https://evil.example) @someone", "side"], { env });
    const out = maintainerSummary(dir);
    const top = out.split("\n").slice(0, 8).join("\n");
    assert.match(top, /\*\*Do not merge: the submissions branch has merge commits \(1\)\.\*\*/);
    const line = out.split("\n").find((l) => l.startsWith("- "));
    assert.ok(line, out);
    assert.match(line, /: Merge \\\[it\\\]\\\(https:\/\/evil\.example\\\) \\@someone$/);
    assert.ok(!/(?<!\\)[<>[\]()@*_`]/.test(line.slice(2)), line);
    assert.ok(out.indexOf("Do not merge: the submissions branch") < out.indexOf("### "), "before the files");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a maintainer file of claims or of another schema is reported as rejected", () => {
  const dir = repo();
  try {
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: "vedette.research.v2", contributor: "c-aaaaaaaaaaaaaaaaaaaaaa", box_version: "1", claims: [] }, owner, "2026-12-01T09:00:00Z");
    commit(dir, "maintainer/2026/12/01/bbbbbbbb.json", { schema: "vedette.research.withdrawal.v1", withdrawals: [] }, owner, "2026-12-01T10:00:00Z");
    commit(dir, "maintainer/2026/12/01/cccccccc.json", { schema: SCHEMA, withdrawals: [item({ reason: "wrong page" })] }, owner, "2026-12-01T11:00:00Z");
    const out = maintainerSummary(dir);
    assert.equal(out.match(/the aggregator rejects it/g).length, 2, out);
    assert.match(out, /not a withdrawal file \(schema vedette\.research\.v2\)/);
    assert.match(out, /\| CVE-2024-3400 \| cpe:2\.3:o:paloaltonetworks:pan-os \| dotted\/1 \| affected \| range \| from 10\.2 before 10\.2\.9 \| wrong page \| 2026-12-01 \|/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a value that is no text never breaks the summary, and a missing start reads as none", () => {
  const dir = repo();
  try {
    const odd = item({ cve: "CVE-2024-0001", introduced: { toString: 1 }, fixed: { valueOf: 2 } });
    const bare = item({ cve: "CVE-2024-0002", introduced: undefined });
    commit(dir, "maintainer/2026/12/01/aaaaaaaa.json", { schema: SCHEMA, withdrawals: [odd, bare] }, owner, "2026-12-01T09:00:00Z");
    const out = maintainerSummary(dir);
    assert.ok(out.includes("| CVE-2024-0001"), out);
    assert.ok(!out.includes("undefined"), out);
    assert.ok(out.split("\n").find((l) => l.startsWith("| CVE-2024-0002")).includes("from \\(none\\)"), out);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("an identity withdrawal is listed with who wrote it, and one the relay wrote is flagged", () => {
  const dir = repo();
  try {
    const w = { item: { key_version: 1, publisher: "adobe", name: "adobe flash player", maps_to: { kind: "cpe", vendor: "adobe", product: "flash_player" } },
      reason: "maps to the wrong product", withdrawn_at: "2026-12-18" };
    commit(dir, "identity-maintainer/2026/12/18/aaaaaaaa.json", { schema: "vedette.identity.withdrawal.v1", withdrawals: [w] }, relay, "2026-12-18T09:00:00Z");
    const out = maintainerSummary(dir);
    assert.match(out, /identity-maintainer\/2026\/12\/18\/aaaaaaaa\.json/);
    assert.match(out, /Do not merge/);
    assert.match(out, /1 identity withdrawal\(s\):/);
    assert.match(out, /cpe:adobe:flash\\?_player/);
    assert.ok(!out.includes("the aggregator rejects it"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
