// Builds the review summary (SUMMARY.md) of the aggregate workflow: first a section listing the feed maintainer's own
// submission files (maintainer/ on the submissions branch), each with the commit that added it and the withdrawals it holds,
// then the aggregator's own summary, the whole within a byte budget.
//
// The aggregator applies a withdrawal from these files on the maintainer's word alone, so the reviewer must see who wrote each file. The commit author, committer and dates are what the writer of
// the commit claimed: anyone who can write to the submissions branch can claim any name or date. Files are therefore
// ordered by the branch history itself (newest first), never by a date. A file the reviewer did not write themselves,
// or one written under the relay's identity, must not be merged.
//
// usage: node scripts/maintainer-summary.mjs <checkout of the submissions branch> [--summary FILE] [--max BYTES]
// With --summary, prints the maintainer section followed by FILE, cut to --max bytes (default 60000) with a notice;
// without, prints the maintainer section alone. The checkout needs its history (fetch-depth 0).

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

const RELAY_NAME = "vedette-feed-relay";
const RELAY_EMAIL = "relay@vedette-feed.invalid";
const MAX_FILE = 4 * 256 * 1024; // what the aggregator reads at most
export const MAX_FILES = 5000; // files looked at under maintainer/ and identity-maintainer/
export const SECTION_MAX = 20000; // bytes of the maintainer section
export const SUMMARY_MAX = 60000; // bytes of SUMMARY.md
const NOTICE_ROOM = 600; // bytes kept free for the notices that say what was cut

const bytes = (s) => Buffer.byteLength(s, "utf8");

// md is untrusted text made safe for a Markdown table cell: printable characters only, at most n of them, and every
// character that could start emphasis, code, a link, an image, HTML, a mention or a new cell escaped.
export function md(value, n = 80) {
  let s = typeof value === "string" ? value : value === undefined || value === null ? "" : JSON.stringify(value);
  s = Array.from(s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ")).slice(0, n).join("");
  return s.replace(/[\\`*_{}[\]()<>#+!|~&@^]/g, (c) => "\\" + c);
}

// listFiles is every .json file under dir, at most maxFiles of them; more is true when there were others.
function listFiles(dir, maxFiles) {
  const out = [];
  let more = false;
  const walk = (d) => {
    let entries;
    try {
      entries = readdirSync(d, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const e of entries) {
      if (more) return;
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile() && e.name.endsWith(".json")) {
        if (out.length >= maxFiles) {
          more = true;
          return;
        }
        out.push(p);
      }
    }
  };
  walk(dir);
  return { files: out, more };
}

// MAINTAINER_DIRS are the folders of the maintainer's own files: research withdrawals (maintainer/) and identity withdrawals
// (identity-maintainer/). Both remove published items on the maintainer's word, so the reviewer sees who wrote each.
const MAINTAINER_DIRS = ["maintainer", "identity-maintainer"];

// history reads the commits that touched the maintainer's folders, newest first in the branch's topology (a commit is listed before
// its parents whatever dates it claims): for each file, its commits oldest first and the position of the one that
// added it.
function history(repo) {
  let text;
  try {
    text = execFileSync(
      "git",
      ["-C", repo, "-c", "core.quotePath=false", "log", "--topo-order", "--no-renames", "--format=%x01%H%x00%an%x00%ae%x00%cn%x00%ce%x00%cI", "--name-only", "--", ...MAINTAINER_DIRS.map((d) => d + "/")],
      { encoding: "utf8", maxBuffer: 256 << 20 },
    );
  } catch {
    return new Map();
  }
  const files = new Map();
  text.split("\x01").filter(Boolean).forEach((chunk, position) => {
    const [head, ...names] = chunk.split("\n");
    const [hash, author, authorEmail, committer, committerEmail, date] = head.split("\0");
    const c = { hash, author, authorEmail, committer, committerEmail, date, position };
    for (const name of names) {
      if (!name) continue;
      const f = files.get(name) ?? { commits: [] };
      f.commits.unshift(c); // the log is newest first: each older commit goes in front
      files.set(name, f);
    }
  });
  return files;
}

// mergeWarning is a warning listing the merge commits of the checked-out branch, "" when there are none. The relay
// writes one commit per file and never merges; a merge can also move a file to the end of the history order above.
const MAX_MERGES_LISTED = 10;

function mergeWarning(repo) {
  let text;
  try {
    text = execFileSync("git", ["-C", repo, "log", "--merges", "--topo-order", "--format=%H%x00%an%x00%ae%x00%s", "HEAD"], {
      encoding: "utf8",
      maxBuffer: 64 << 20,
    });
  } catch {
    return "";
  }
  const merges = text.split("\n").filter(Boolean);
  if (merges.length === 0) return "";
  const lines = [`**Do not merge: the submissions branch has merge commits (${merges.length}).** The relay never makes one; find out who did.`, ""];
  for (const m of merges.slice(0, MAX_MERGES_LISTED)) {
    const [hash, author, email, subject] = m.split("\0");
    lines.push(`- ${md(hash.slice(0, 12))} by ${who(author, email)}: ${md(subject, 80)}`);
  }
  if (merges.length > MAX_MERGES_LISTED) lines.push(`- and ${merges.length - MAX_MERGES_LISTED} more`);
  return lines.join("\n") + "\n\n";
}

const WITHDRAWAL_SCHEMA = "vedette.research.withdrawal.v2";
const IDENTITY_WITHDRAWAL_SCHEMA = "vedette.identity.withdrawal.v1"; // the files of identity-maintainer/

// readWithdrawals reads a maintainer file: { withdrawals } for a withdrawal file (schema vedette.research.withdrawal.v2 with a
// list of withdrawals), else { error }. The maintainer's directory holds nothing else: a file of claims or of another
// schema is rejected by the aggregator.
function readWithdrawals(path, schema = WITHDRAWAL_SCHEMA) {
  try {
    if (statSync(path).size > MAX_FILE) return { error: "larger than the aggregator reads" };
    const body = JSON.parse(readFileSync(path, "utf8"));
    if (!body || typeof body !== "object") return { error: "not a withdrawal file" };
    if (body.schema !== schema) return { error: `not a withdrawal file (schema ${md(String(body.schema), 40)})` };
    if (!Array.isArray(body.withdrawals)) return { error: "a withdrawal file without a list of withdrawals" };
    return { withdrawals: body.withdrawals };
  } catch {
    return { error: "not valid JSON" };
  }
}

// bounds is a claim's versions as one cell: "introduced <= v < fixed", "introduced <= v <= last_affected" or "introduced and later".
// Every field is the file's own (untrusted) value: each is read as text first, so no value can break the summary.
function bounds(o) {
  const text = (v) => (typeof v === "string" ? v : v === undefined || v === null ? "" : JSON.stringify(v));
  if (o.scope === "default") return "default";
  const from = `from ${text(o.introduced) || "(none)"}`;
  if (o.fixed) return `${from} before ${text(o.fixed)}`;
  if (o.last_affected) return `${from} up to ${text(o.last_affected)}`;
  return `${from} and later`;
}

const isRelay = (name, email) => name === RELAY_NAME || email === RELAY_EMAIL;
const who = (name, email) => `${md(name, 60)} \\<${md(email, 80)}\\>`;

// fileLines is the part of the section about one file: its heading and warnings, then one table row per withdrawal.
function fileLines(f) {
  const headLines = [`### ${md(f.rel, 120)}`, ""];
  const a = f.commits[0];
  if (!a) {
    headLines.push("**No commit found for this file.** Do not merge until you know where it came from.", "");
  } else {
    headLines.push(
      `Added in ${md(a.hash.slice(0, 12))} by ${who(a.author, a.authorEmail)}` +
        (a.committer !== a.author || a.committerEmail !== a.authorEmail ? `, committed by ${who(a.committer, a.committerEmail)}` : "") +
        ` (claimed date ${md(a.date, 32)}).`,
      "",
    );
    if (f.commits.some((c) => isRelay(c.author, c.authorEmail) || isRelay(c.committer, c.committerEmail))) {
      headLines.push("**Written under the relay's identity: the relay never writes here. Do not merge.**", "");
    }
    const later = f.commits.slice(1);
    if (later.length > 0) {
      headLines.push(`**Changed ${later.length} time(s) after it was added**, by ${[...new Set(later.map((c) => who(c.author, c.authorEmail)))].join(", ")}.`, "");
    }
  }
  const identity = f.rel.startsWith("identity-maintainer/");
  const r = readWithdrawals(f.path, identity ? IDENTITY_WITHDRAWAL_SCHEMA : WITHDRAWAL_SCHEMA);
  if (r.error) {
    headLines.push(`The file is ${r.error}; the aggregator rejects it: the maintainer's directory holds withdrawals only.`, "");
    return { headLines, rows: [] };
  }
  if (identity) {
    headLines.push(`${r.withdrawals.length} identity withdrawal(s):`, "", "| Publisher | Name | Product key | Reason | Withdrawn on |", "|---|---|---|---|---|");
    const rows = r.withdrawals.map((w) => {
      try {
        const e = w && typeof w === "object" ? w : {};
        const it = e.item && typeof e.item === "object" ? e.item : {};
        const k = it.maps_to && typeof it.maps_to === "object" ? it.maps_to : {};
        return `| ${md(it.publisher, 120)} | ${md(it.name, 120)} | ${md(`${k.kind}:${k.vendor}:${k.product}`, 160)} | ${md(e.reason, 300)} | ${md(e.withdrawn_at, 12)} |`;
      } catch {
        return "| (unreadable withdrawal) | | | | |";
      }
    });
    return { headLines, rows };
  }
  headLines.push(`${r.withdrawals.length} withdrawal(s):`, "", "| CVE | Product | Scheme | Status | Scope | Bounds | Reason | Withdrawn on |", "|---|---|---|---|---|---|---|---|");
  const rows = r.withdrawals.map((w) => {
    try {
      const e = w && typeof w === "object" ? w : {};
      const o = e.claim && typeof e.claim === "object" ? e.claim : {};
      const p = o.product && typeof o.product === "object" ? o.product : {};
      return `| ${md(o.cve, 24)} | ${md(p.cpe || p.purl, 100)} | ${md(o.scheme, 32)} | ${md(o.status, 16)} | ${md(o.scope, 16)} | ${md(bounds(o), 100)} | ${md(e.reason, 300)} | ${md(e.withdrawn_at, 12)} |`;
    } catch {
      return "| (unreadable withdrawal) | | | | | | | |";
    }
  });
  return { headLines, rows };
}

// maintainerSummary is the maintainer section, at most maxBytes bytes of UTF-8 ("" when there are no files). Files come
// newest first by the branch history; a file without a commit comes first. Every file, the first included, is cut to
// the budget, and a cut is said at the top and at the bottom of the section.
export function maintainerSummary(repo, { maxBytes = SECTION_MAX, maxFiles = MAX_FILES } = {}) {
  const paths = [];
  let more = false;
  for (const d of MAINTAINER_DIRS) {
    const got = listFiles(join(repo, d), maxFiles - paths.length);
    paths.push(...got.files);
    more ||= got.more;
  }
  const merges = mergeWarning(repo);
  if (paths.length === 0 && merges === "") return "";
  const log = history(repo);
  const files = paths.map((p) => {
    const rel = relative(repo, p).split(sep).join("/");
    return { rel, path: p, commits: log.get(rel)?.commits ?? [] };
  });
  const order = (f) => (f.commits.length === 0 ? -1 : f.commits[0].position);
  files.sort((a, b) => order(a) - order(b) || (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));

  const intro = [
    "## The maintainer's own files",
    "",
    "A withdrawal in these files takes a published fact out of the feed and holds back boxes that send it again, on the " +
      "maintainer's word alone. The directories hold withdrawal files only: anything else is rejected. " +
      "Check that you wrote every file below: the author and date shown are what the commit claims, and anyone who " +
      "can write to the submissions branch can claim any name. Files are listed newest first by the branch history.",
    "",
  ].join("\n") + "\n";
  const tooMany = more ? `**More than ${maxFiles} files are under maintainer/ and identity-maintainer/: only the first ${maxFiles} were read here.**\n\n` : "";
  const budget = maxBytes - NOTICE_ROOM - bytes(intro) - bytes(merges) - bytes(tooMany);

  const body = [];
  let used = 0;
  let filesCut = 0;
  let withdrawalsCut = 0;
  const fits = (s) => used + bytes(s) + 1 <= budget;
  const add = (s) => {
    body.push(s);
    used += bytes(s) + 1;
  };
  for (let i = 0; i < files.length; i++) {
    const { headLines, rows } = fileLines(files[i]);
    const head = headLines.join("\n");
    if (!fits(head)) {
      filesCut = files.length - i;
      break;
    }
    add(head);
    let shown = 0;
    while (shown < rows.length && fits(rows[shown])) add(rows[shown++]);
    if (shown < rows.length) {
      withdrawalsCut = rows.length - shown;
      filesCut = files.length - i - 1;
      body.push("", `**${withdrawalsCut} more withdrawal(s) of this file are not listed here.**`);
      break;
    }
    if (rows.length > 0) add("");
  }
  let notice = "";
  if (filesCut > 0 || withdrawalsCut > 0) {
    const parts = [];
    if (withdrawalsCut > 0) parts.push(`${withdrawalsCut} withdrawal(s) of the last file listed`);
    if (filesCut > 0) parts.push(`${filesCut} older file(s)`);
    notice = `**This list is cut: ${parts.join(" and ")} are not shown. Read maintainer/ on the submissions branch before merging.**\n\n`;
  }
  return intro + merges + tooMany + notice + body.join("\n") + "\n" + (notice ? "\n" + notice : "");
}

// cutUTF8 is the longest start of s, cut at the last line break, that takes at most n bytes of UTF-8.
function cutUTF8(s, n) {
  const b = Buffer.from(s, "utf8");
  if (b.length <= n) return s;
  let end = n;
  while (end > 0 && (b[end] & 0xc0) === 0x80) end--; // never inside a character
  const head = b.subarray(0, end).toString("utf8");
  const nl = head.lastIndexOf("\n");
  return nl > 0 ? head.slice(0, nl + 1) : head;
}

// compose is the maintainer section followed by the aggregator's summary, at most max bytes of UTF-8: the section is
// kept whole (it is itself capped) and the summary is cut, with a notice, when the two do not fit.
export function compose(section, summary, max = SUMMARY_MAX) {
  section = cutUTF8(section, Math.max(0, max - NOTICE_ROOM));
  const room = max - bytes(section);
  if (bytes(summary) <= room) return section + summary;
  const kept = cutUTF8(summary, Math.max(0, room - NOTICE_ROOM));
  const left = bytes(summary) - bytes(kept);
  return section + kept + `\n**The summary is cut here: ${left} more bytes are not shown. Run the aggregator locally to read all of it.**\n`;
}

function main(argv) {
  const usage = "usage: node scripts/maintainer-summary.mjs <checkout of the submissions branch> [--summary FILE] [--max BYTES]\n";
  let repo;
  let summary;
  let max = SUMMARY_MAX;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--summary") summary = argv[++i];
    else if (argv[i] === "--max") max = Number(argv[++i]);
    else if (!repo) repo = argv[i];
    else repo = undefined;
  }
  if (!repo || (summary !== undefined && !summary) || !(max > 2 * NOTICE_ROOM)) {
    process.stderr.write(usage);
    return 2;
  }
  const section = maintainerSummary(repo, { maxBytes: Math.min(SECTION_MAX, Math.floor(max / 3)) });
  process.stdout.write(summary === undefined ? section : compose(section, readFileSync(summary, "utf8"), max));
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
