# Vedette research feed

Vedette boxes research which product versions a CVE affects: they read the public advisory, quote the sentence
that states the versions and check that the quote is really on the page. This repository shares those results
between boxes, so that a box can use another box's checked reading of a product instead of researching it again.

Everything shared is a fact about a product, never about the box or the network that produced it.

**Help answer the unresolved CVEs.** [unresolved/](https://github.com/KNT048/vedette-feed/tree/unresolved/unresolved) on the `unresolved` branch lists the CVEs boxes could
not settle from public evidence, known exploited first, each with a template for the answer; programs read the same
list from [unresolved.json](https://raw.githubusercontent.com/KNT048/vedette-feed/unresolved/unresolved/unresolved.json). Anyone can answer one with a pull request that adds a file under `community/`:
see [CONTRIBUTING.md](CONTRIBUTING.md).

## How it works

1. A box sends at most one submission a day to the **relay** (`relay/`, a Cloudflare Worker): a list of research
   items, each a checked statement about one CVE and one product, and a list of questions, each a CVE and product
   the box could not settle from public evidence.
2. The relay validates every item and question with the same rules as the box, keeps only the known fields and
   writes the accepted ones as one JSON file to the `submissions` branch of this repository.
3. The **aggregate** workflow (`.github/workflows/aggregate.yml`) runs on a schedule (every six hours) and on
   demand, and reads everything on `submissions` each time. It re-fetches
   every cited page, checks the quote again, groups items that agree and pushes the proposed `feed/research.json`
   with a summary of changes and held-back conflicts (`SUMMARY.md`) to the `feed-update` branch. It also reads the
   answers under `community/` on `main`, checked like submissions, and groups the questions boxes share into the
   unresolved CVEs, most needed first: it commits [unresolved/](https://github.com/KNT048/vedette-feed/tree/unresolved/unresolved) to the `unresolved` branch without review
   (a list that identifies no box and changes nothing a box receives; one plain commit per run that changes it) and
   writes the same list to `feed/questions.json` on `feed-update`. A push to `submissions` does not start it (that branch holds no workflows). GitHub turns the schedule off after 60 days
   without activity in the repository; turn it on again in the Actions tab.
4. A maintainer opens a pull request from `feed-update`, reviews and merges it, then signs `research.json` with the Vedette release key on
   their own machine and publishes it as a release asset (see [RELEASE.md](RELEASE.md)). The signing key never
   reaches the relay or GitHub Actions.
5. Boxes download `releases/latest/download/research.json` and `research.json.minisig`, verify the signature with
   the release keys built into Vedette, and only then read the feed.

## The data contract

A submission is `POST /v1/submit` with `Content-Type: application/json`, at most 256 KiB:

```json
{
  "schema": "vedette.research.v1",
  "contributor": "c-abcdefghijklmnopqrstuv",
  "box_version": "0.1.12",
  "items": [
    {
      "cve": "CVE-2014-6278",
      "product": { "cpe": "cpe:2.3:a:gnu:bash", "purl": "pkg:generic/bash" },
      "line": "5.3",
      "verdict": "not_affected",
      "scope": { "fixed_in": "4.3.30", "introduced": "", "last_affected": "", "note": "later train than every stated fix" },
      "basis": "inferred",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=1147414",
      "quote": "This parser bug was corrected upstream in bash 4.3p30.",
      "quote_check": "tool",
      "model": "gpt-4o",
      "researched_at": "2026-11-28",
      "ranges": [{ "introduced": "0", "fixed": "4.3.30" }],
      "applies_to": "line",
      "reason": "released_after_fix",
      "record_modified": "2026-11-20T10:15:00Z",
      "page_fetched": "2026-11-28",
      "line_rule": 1,
      "scheme": "dotted/1"
    }
  ],
  "questions": [
    {
      "cve": "CVE-2024-3400",
      "product": { "cpe": "cpe:2.3:o:paloaltonetworks:pan-os" },
      "line": "10.2",
      "line_rule": 1,
      "cause": "vendor_silent",
      "record_modified": "2026-11-20T10:15:00Z",
      "asked_at": "2026-11-30"
    }
  ]
}
```

- `contributor` is random, derived from nothing on the box, and changes on the first day of every month. It only
  lets the aggregator count how many distinct boxes agree.
- `product` is a standard identifier (a CPE 2.3 vendor:product or a package URL without version), never the name
  a box gives a device.
- `ranges` and `applies_to` make an item reusable for any version: a receiving box applies it only when its own
  version is inside the stated ranges, or on the same release line.
- `scheme` names how the version bounds are written, `<name>/<rule>` (`^[a-z][a-z0-9._-]{0,23}/[0-9]{1,4}$`):
  `dotted/1` for plain dotted versions, or the name of the product's own version scheme. A receiving box skips an
  item whose scheme it does not read. The relay checks only the form of a scheme and of each bound; the
  aggregator checks, item by item, that the scheme is one the feed knows and that each bound is in that scheme's
  canonical form ([testdata/version-vectors.json](testdata/version-vectors.json)), so a new scheme needs no
  change to the relay.
- `quote_check` is `tool`, `digest` or `live`: how the box checked the quote. The feed also knows `person` (the
  maintainer read the quote on the page by eye), but a box never sends it and the relay refuses it.
- `url` must be an https address of a public DNS name; `quote` is at most 300 characters with no control or
  direction-changing characters. Every rule (caps, patterns, dates) is the one in Vedette's reference
  implementation, package `core/communityfeed`. The shared vectors in
  [testdata/item-vectors.json](testdata/item-vectors.json) pin the relay and that implementation together.
- An item with any field outside this list, at any level, is rejected.
- `questions` (at most 500, may be absent) are the CVEs and products the box could not settle, so that the
  maintainer and anyone else can research the ones many boxes share: they are published, grouped and without the
  contributor, as the unresolved CVEs. `cause` says why, and is always about the product's public
  evidence: `vendor_silent` (no vendor page states more than the CVE record), `page_unreadable` (the vendor's page
  cannot be read by a program), `ai_unsure` (the pages were read and did not tell) or `pending_nvd` (NVD has not
  listed the affected versions yet). `line`, `line_rule` and `product` follow the item's rules; `record_modified`
  is the CVE record's date the box read and `asked_at` the day it last tried. A question with any other field, or
  another cause, is rejected. The shared vectors in [testdata/question-vectors.json](testdata/question-vectors.json)
  pin these rules.
- `items` may be empty when there are questions; a submission with neither is refused.

Answers: `202 {"accepted": n, "rejected": [{"index": i, "reason": "..."}], "questions_accepted": m,
"questions_rejected": [{"index": j, "reason": "..."}]}`, where `accepted` and `rejected` count items and the
indexes are positions in `items` and `questions`; `400` when the submission as a whole is malformed; `413` over
256 KiB; `429` over the daily limit; `503` when the relay cannot store it (the box tries again the next day).
A submission is written when at least one item or question is accepted.

### Never collected

The installed version, device names, addresses, MAC addresses or host names, user or organisation names, keys,
tokens, prompts, page text and quotes the box did not find have no field in the schema, so they cannot be sent.
A question carries only the CVE, the product's standard identifier, the release line and one of four causes; why
a box itself could not go further (its research budget, its settings, a person's choice) is never sent. The relay sees the client's IP address, as every web server does, but does not store it:
the daily rate limit is counted under `HMAC-SHA256(secret salt, address | day)`, a key that expires after two
days. The relay writes no logs, and the committed files carry only the validated fields, a fixed bot identity
and the day.

### Defences against bad data

The aggregator is `cmd/vedette-feed` in the Vedette repository, pinned by commit in the workflow. It reads every
submission strictly (exact field names, the box's own validation), fetches each cited page from GitHub's runners
(HTTPS, public addresses only, every redirect checked, size and time caps, a few pages per registrable domain per run)
and checks the quote with the same code a box uses.

- **"Affected" with a checked quote** enters the feed for the versions its ranges or line state.
- **Anything that would make a version not affected** (a "not affected" item, and an "affected" or "fixed" item whose
  ranges end or that speaks for a whole line) needs one of:
  - two or more distinct contributors of the same month that agree, counted only on pages a receiving box can check
    again and nobody can write to: the CVE record itself, or a page of the project the record references;
  - a checked quote that names the CVE on the vendor's own site (the registrable domain of the vendor or of the
    record's CNA; code hosts and package registries match by project path).
  Pages anyone can write (issue trackers, bug and ticket systems, mailing list archives, forums, blogs, free hosting
  subdomains) never count.
- The same line with opposite verdicts is held back and listed. A reviewed item is never removed or replaced by a run, except by the maintainer's withdrawal.
- The maintainer's own research is a file under `maintainer/` on the `submissions` branch; the relay never writes
  there. Its items are accepted on the maintainer's word, and are the only ones that may say the maintainer read
  the quote on the page by eye (`quote_check` `person`). The summary lists every such file first, newest first by
  the branch history, with the commit that added it and its author, and flags a file written under the relay's
  identity or changed after it was added. Author and date are what the commit claims: check that you wrote each
  file before merging. The summary is capped at 60,000 bytes and says so wherever it is cut.
- The maintainer withdraws a published item with a file under `maintainer/` of schema
  `vedette.research.withdrawal.v1`: the item as published, a reason and `withdrawn_at` (a date, at most the run's UTC
  day plus one). The item leaves the feed, boxes close a finding it alone opened, and the same fact sent again by
  boxes is held. The withdrawal is in force while its file exists; the maintainer publishes the fact again with an
  item researched after the withdrawal date, or by deleting the file. A withdrawal under `submissions/` is refused.
- Answers anyone proposes under `community/` (`community/CVE-YYYY-NNNN/NAME.json`, schema
  `vedette.research.community.v1`, [CONTRIBUTING.md](CONTRIBUTING.md)) are treated like submissions, whoever merged
  them: the same strict format and size caps, every item of its folder's CVE, the page read again and the quote checked,
  and the rules above. A quote read by eye and a withdrawal are refused there, and all community files together count as
  one contributor. A pull request that adds one is checked by `.github/workflows/community.yml`, which runs the pinned
  aggregator on the changed files only, as data, with a read-only token. The summary lists the result of every
  community item.
- A person reviews every change before it is released. The summary lists items that would make a version not affected
  first, with their contributor count, the days they were sent and whether the copies are identical.
- Only a signed feed is used, and receiving boxes never close a finding on community data: a shared "not affected"
  waits for a person to confirm.

## Layout

| Path | What |
|---|---|
| `relay/` | The Cloudflare Worker (plain JavaScript modules, no dependencies) and its tests (`node --test`) |
| `testdata/item-vectors.json` | Shared validation vectors: each item with the verdict both implementations must give |
| `testdata/question-vectors.json` | The same for questions |
| `testdata/relay-files/` | Files exactly as the relay writes them, laid out like the `submissions` directory, for the aggregator's tests |
| `testdata/version-vectors.json` | Canonical version bounds per scheme, which the aggregator applies (the relay checks only a bound's format) |
| `feed/research.json` | The current feed (schema `vedette.research.feed.v1`) |
| `feed/questions.json` | The unresolved CVEs as a file (on `feed-update`; the same list as `unresolved/unresolved.json`), rewritten on every aggregate run |
| `unresolved/` (on the `unresolved` branch) | The unresolved CVEs, rewritten by every aggregate run: an index, a page per CVE in a folder per year with an answer template, and `unresolved.json` (raw: `https://raw.githubusercontent.com/KNT048/vedette-feed/unresolved/unresolved/unresolved.json`) |
| `community/` | Answers to unresolved CVEs proposed with pull requests ([CONTRIBUTING.md](CONTRIBUTING.md)) |
| `testdata/community-vectors.json` | Community files with the verdict the aggregator gives each (a copy of the aggregator's test vectors) |
| `scripts/statement.mjs` | Prints the statement the release key signs for a feed file |
| `scripts/maintainer-summary.mjs` | Writes the review summary: the maintainer's own files and who committed them, then the aggregator's summary |
| `.github/workflows/aggregate.yml` | Turns submissions and community answers into a proposed feed on the `feed-update` branch, and publishes `unresolved/` on the `unresolved` branch |
| `.github/workflows/community.yml` | Checks the community answers a pull request adds |
| `.github/workflows/test.yml` | Relay tests and the shared vectors |

The `submissions` branch holds one file per accepted submission, compact JSON on one line, at
`submissions/YYYY/MM/DD/<contributor>-<first 8 hex digits of the file's SHA-256>.json`, and the maintainer's own
files under `maintainer/YYYY/MM/DD/`.

## Running the relay

### Capacity on the free plan

- Workers KV allows 1,000 writes a day. Each accepted submission costs one KV write (its rate-limit counter) and
  one GitHub commit, so the relay accepts at most about 1,000 submissions a day. Past the quota the KV write
  fails and the relay answers `503`; boxes try again the next day. Rejected and rate-limited submissions cost no
  write.
- 100,000 requests a day and 10 ms of CPU per request: handling a full 256 KiB submission (read, validate,
  encode, rate-limit key) takes about 5 ms in the Workers runtime (`wrangler dev`, median of 25; at most 7 ms).
  Bodies built to cost the most take no more than an ordinary full one: 500 questions with items, quotes full of
  non-ASCII characters, or cited pages whose 2,000-byte addresses are hundreds of escaped query keys (a query is
  read in a few passes, whatever its shape). On a slower machine, where an ordinary full body takes 7 to 9 ms,
  each of these takes 6 to 9 ms (`wrangler dev`, median of 15). A body is parsed once, plainly; one with a
  `line_rule` written with a fraction or an exponent (which no box writes) is refused before it is parsed.
- KV is eventually consistent, so a client sending several submissions within the same minute may get slightly
  more than the daily limit through. Boxes send once a day, so this only matters for abuse, which the
  aggregator's agreement rules absorb.

When it grows: the Workers Paid plan (USD 5 a month) raises KV writes to a million a month; a Durable Object gives
exact counters if the limit must be strict; and past roughly a thousand commits a day the relay should batch many
submissions into one commit (for example through a queue that flushes hourly) instead of one commit each.

### Deploy

You need a Cloudflare account and the GitHub repository set up as below.

```sh
cd relay
npx wrangler@4.169.0 login
npx wrangler@4.169.0 kv namespace create RATE_KV   # put the printed id into wrangler.toml
npx wrangler@4.169.0 secret put GITHUB_TOKEN       # the fine-grained token below
openssl rand -hex 32 | npx wrangler@4.169.0 secret put RATE_SALT
npx wrangler@4.169.0 deploy
```

The relay is then at `https://vedette-feed-relay.<account subdomain>.workers.dev/v1/submit` (or a custom domain
added in the Cloudflare dashboard). Its base address, without `/v1/submit`, is what an administrator enters as the
relay address in Vedette. Logs and traces are off in `wrangler.toml`; keep them off.

To try it, a box-shaped request (expect `202` and a new file on `submissions`):

```sh
curl -sS -X POST -H 'Content-Type: application/json' --data @submission.json https://<relay host>/v1/submit
```

### GitHub repository settings

1. Create the public repository and push `main`.
2. Create the `submissions` branch with no files from `main`:
   `git switch --orphan submissions && git commit --allow-empty -m "Start the submissions branch" && git push origin submissions`.
3. Settings, Actions, General: workflow permissions "Read repository contents" is enough; the aggregate workflow
   asks for `contents: write` itself and never opens or approves pull requests.
4. Rulesets: on `main`, require a pull request (a sole maintainer cannot approve their own; raise it to one approval when there are two), block force pushes and deletions, and allow no
   bypass. The relay's token can write contents, so this is what keeps it (or anyone holding it) away from the
   released feed. On `submissions`, block force pushes and deletions. On `unresolved`, at most the same: the
   aggregate workflow pushes a plain commit there on each run that changes the list, so it must not require a pull
   request.
5. The relay token: a fine-grained personal access token, repository access "Only select repositories" with only
   this repository, permission Contents: Read and write, nothing else, with an expiry date. Store it only with
   `wrangler secret put GITHUB_TOKEN`; renew it before it expires.
6. To move to a newer aggregator, change `VEDETTE_FEED_COMMIT` (and `GO_VERSION` with it) in
   `.github/workflows/aggregate.yml` and `.github/workflows/community.yml` through a pull request.

## Tests

```sh
cd relay && node --test
node --test scripts/maintainer-summary.test.mjs   # from the repository root
```

The tests call the Worker's exported `fetch` with a fake KV namespace and a fake GitHub. They cover the shared
vectors, extra fields at every level, the body cap, the daily limit per address and per IPv6 /64, that no address
reaches a file or a KV key, cited-page rules, quotes, ranges, schemes, questions and their causes, normalisation
and GitHub failures.

## Licence

The feed data (`feed/`, `community/`, `testdata/` and the files on the `submissions` and `unresolved` branches) is dedicated to the public domain
under [CC0 1.0](LICENSE-DATA): it is a list of facts about software, meant to be reused anywhere without
conditions, like the vulnerability catalogues it builds on. Each quote is a short excerpt of the public page whose
address accompanies it, included as a citation; the page's own terms still apply to it.

The code (`relay/`, `scripts/`, `.github/`) is licensed under the [Apache License 2.0](LICENSE), as Vedette is.
