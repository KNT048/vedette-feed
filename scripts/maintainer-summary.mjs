// Prints a Markdown section listing the feed maintainer's own submission files (maintainer/ on the submissions
// branch) with the commit that added each one and the items it holds, newest first.
//
// The aggregator accepts an item from these files on the maintainer's word alone, without the agreement of other
// boxes, so the reviewer must see who wrote each file. The commit author and committer are what the writer of the
// commit claimed: anyone who can write to the submissions branch can claim any name. A file the reviewer did not
// write themselves, or one written under the relay's identity, must not be merged.
//
// usage: node scripts/maintainer-summary.mjs <checkout of the submissions branch> [max bytes, default 20000]
// The checkout needs its history (fetch-depth 0) for the commit of each file.

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

const RELAY_NAME = "vedette-feed-relay";
const RELAY_EMAIL = "relay@vedette-feed.invalid";
const MAX_FILE = 4 * 256 * 1024; // what the aggregator reads at most
const MAX_FILES = 5000;

// md is untrusted text made safe for a Markdown table cell: printable characters only, at most n of them, and every
// character that could start emphasis, code, a link, an image, HTML, a mention or a new cell escaped.
export function md(value, n = 80) {
  let s = typeof value === "string" ? value : value === undefined || value === null ? "" : JSON.stringify(value);
  s = Array.from(s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ")).slice(0, n).join("");
  return s.replace(/[\\`*_{}[\]()<>#+!|~&@^]/g, (c) => "\\" + c);
}

function listFiles(dir) {
  const out = [];
  const walk = (d) => {
    let entries;
    try {
      entries = readdirSync(d, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      if (out.length >= MAX_FILES) return;
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile() && e.name.endsWith(".json")) out.push(p);
    }
  };
  walk(dir);
  return out;
}

// commits are the commits that touched path, oldest first: { hash, author, authorEmail, committer, committerEmail, date }.
function commits(repo, path) {
  let text;
  try {
    text = execFileSync("git", ["-C", repo, "log", "--no-renames", "--format=%H%x00%an%x00%ae%x00%cn%x00%ce%x00%cI", "--", path], {
      encoding: "utf8",
      maxBuffer: 16 << 20,
    });
  } catch {
    return [];
  }
  return text
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [hash, author, authorEmail, committer, committerEmail, date] = line.split("\0");
      return { hash, author, authorEmail, committer, committerEmail, date };
    })
    .reverse();
}

function readItems(path) {
  try {
    if (statSync(path).size > MAX_FILE) return { error: "larger than the aggregator reads" };
    const body = JSON.parse(readFileSync(path, "utf8"));
    if (!body || !Array.isArray(body.items)) return { error: "no list of items" };
    return { items: body.items };
  } catch {
    return { error: "not valid JSON" };
  }
}

const isRelay = (name, email) => name === RELAY_NAME || email === RELAY_EMAIL;

export function maintainerSummary(repo, maxBytes = 20000) {
  const root = join(repo, "maintainer");
  const files = listFiles(root).map((p) => {
    const rel = relative(repo, p).split(sep).join("/");
    const log = commits(repo, rel);
    return { rel, path: p, added: log[0], later: log.slice(1) };
  });
  if (files.length === 0) return "";
  files.sort((a, b) => (b.added?.date ?? "").localeCompare(a.added?.date ?? "") || a.rel.localeCompare(b.rel));

  const head = [
    "## The maintainer's own files",
    "",
    "Items in these files enter the feed on the maintainer's word alone, without the agreement of other boxes. " +
      "Check that you wrote every file below: the author shown is what the commit claims, and anyone who can write " +
      "to the submissions branch can claim any name.",
    "",
  ];
  const out = [...head];
  let size = out.join("\n").length;
  let listed = 0;
  for (const f of files) {
    const part = [`### ${md(f.rel, 120)}`, ""];
    const a = f.added;
    if (!a) {
      part.push("**No commit found for this file.** Do not merge until you know where it came from.", "");
    } else {
      part.push(
        `Added in ${md(a.hash.slice(0, 12))} on ${md(a.date, 32)} by ${md(a.author, 60)} \\<${md(a.authorEmail, 80)}\\>` +
          (a.committer !== a.author || a.committerEmail !== a.authorEmail ? `, committed by ${md(a.committer, 60)} \\<${md(a.committerEmail, 80)}\\>` : "") +
          ".",
        "",
      );
      if ([a, ...f.later].some((c) => isRelay(c.author, c.authorEmail) || isRelay(c.committer, c.committerEmail))) {
        part.push("**Written under the relay's identity: the relay never writes here. Do not merge.**", "");
      }
      if (f.later.length > 0) {
        const who = [...new Set(f.later.map((c) => `${md(c.author, 60)} \\<${md(c.authorEmail, 80)}\\>`))].join(", ");
        part.push(`**Changed ${f.later.length} time(s) after it was added**, by ${who}.`, "");
      }
    }
    const r = readItems(f.path);
    if (r.error) {
      part.push(`The file is ${r.error}; the aggregator rejects it.`, "");
    } else {
      part.push(`${r.items.length} item(s):`, "", "| CVE | Product | Line | Verdict | Quote check | Cited page |", "|---|---|---|---|---|---|");
      for (const it of r.items) {
        const o = it && typeof it === "object" ? it : {};
        const p = o.product && typeof o.product === "object" ? o.product : {};
        part.push(
          `| ${md(o.cve, 24)} | ${md(p.cpe || p.purl, 100)} | ${md(o.line, 64)} | ${md(o.verdict, 16)} | ${md(o.quote_check, 12)} | ${md(o.url, 100)} |`,
        );
      }
      part.push("");
    }
    const text = part.join("\n");
    if (size + text.length > maxBytes && listed > 0) break;
    out.push(text);
    size += text.length + 1;
    listed++;
  }
  if (listed < files.length) out.push(`${files.length - listed} older file(s) not listed here; see maintainer/ on the submissions branch.`, "");
  return out.join("\n") + "\n";
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [repo, max] = process.argv.slice(2);
  if (!repo) {
    process.stderr.write("usage: node scripts/maintainer-summary.mjs <checkout of the submissions branch> [max bytes]\n");
    process.exit(2);
  }
  process.stdout.write(maintainerSummary(repo, max ? Number(max) : undefined));
}
