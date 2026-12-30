# Vedette research feed

Vedette boxes research which product versions a CVE affects: they read the public advisory, quote the sentence
that states the versions and check that the quote is really on the page. This repository shares those results
between boxes, so that a box can use another box's checked reading of a product instead of researching it again.

A research claim is about a product: what a public page states about a CVE, never anything about the box or the
network that produced it. The research feed carries only what a box's own research read on a page: a CVE a box could
not settle is not sent. Boxes also share which public product a program's name stands for ("The identity file"), and
send the names of installed programs they cannot place, sealed so that only the daily run can read them
("Program names").

## How it works

1. A box sends at most one research submission a day to the **relay** (`relay/`, a Cloudflare Worker): a list of
   claims, each what one public page states about one CVE and one product, with a verbatim quote. Identifications and
   sealed names go to the same Worker by routes of their own, each at most once a day.
2. The relay validates every claim with the same rules as the box, keeps only the known fields and writes the
   accepted ones as one JSON file to the `submissions` branch of this repository.
3. The **daily release** workflow (`.github/workflows/release.yml`) runs once a day and reads everything on
   `submissions`. It fetches the device makers' public advisories (one job per site, side by side), re-fetches every
   cited page and checks the quote again, groups claims that agree, reviews what changed, signs the feed files with the
   feed key (which signs feed files only, never software) and publishes them as the latest release. The release commit
   goes to the `feed-releases` branch; `main` holds no feed files. The same run builds the CVE pack (below). GitHub starts
   scheduled runs late and drops some, so the workflow has four slots a day and the first that runs makes the day's release.
   GitHub turns a schedule off after 60 days without activity in the repository; every scheduled run turns it on again.
4. Boxes download the files from `releases/latest/download/` with their `.minisig` signatures, verify each with the
   keys built into Vedette (the feed key or a Vedette release key), and only then read them.
5. A release by hand, signed with the Vedette release key on the maintainer's machine, stays possible: see
   [RELEASE.md](RELEASE.md).

## OpenJDK advisory facts

`openjdk.json` in each release (schema `vedette.openjdk.v1`) carries the facts of the OpenJDK Vulnerability Group's advisories
(<https://openjdk.org/groups/vulnerability/advisories/>): for each advisory its date and the newest affected release of each
release train it names, and for each CVE the trains it affects. Vedette reads them for vendors' builds of OpenJDK other than
Oracle's own, which Oracle's statements do not cover: Eclipse Temurin, Azul Zulu, Microsoft, Liberica, IBM Semeru and Red Hat's build
on Windows, and Amazon Corretto for "affected" only. A distribution's own Java packages (such as Ubuntu's `openjdk-17` or Red Hat
Enterprise Linux's `java-17-openjdk`) keep their distribution's data.

- The advisory pages are saved by hand on the maintainer's machine when a feed release is made: nothing fetches openjdk.org on a
  schedule, and boxes never contact it. The aggregator reads the saved pages (`vedette-feed aggregate --openjdk-dir`) and keeps
  only facts: CVE IDs, train numbers and release numbers, no text of the advisories.
- Ambiguous data states nothing: a CVE listed in more than one advisory, a row that marks no train, and a train named only in an
  advisory's sentence or only in its table are left out. If any saved page does not read, the facts are not updated at all.
- Every release carries `openjdk.json` and `openjdk.json.minisig`. The release key signs a statement of its own for the file
  (beginning `vedette openjdk facts v1`, then its version and SHA-256), so it is never taken for the research feed. A box downloads
  it only while one of its devices runs Java, verifies the signature before reading it, and refuses a version older than the one it
  applied.

## Office update facts

`channel-builds.json` in each release (schema `vedette.channel-builds.v1`) carries the facts of Microsoft's security update notes
for Microsoft 365 Apps and Office
(<https://learn.microsoft.com/en-us/officeupdates/microsoft365-apps-security-updates>): for each dated entry the lowest fixed build
of every release line and the CVE ids listed. Only dates, build numbers, CVE ids and the page's address are kept, none of its text.

- The page is asked for once a run, and sent again only if it changed. A page that reads as no entry never replaces the saved one,
  and an entry the page no longer lists stays in the file.
- The release key or the feed key signs a statement of its own for the file (beginning `vedette channel build facts v1`). A box
  downloads it only while one of its devices runs Office, verifies the signature before reading it, and refuses a version older
  than the one it applied. A box never reads Microsoft's page.

## The CVE pack

A new Vedette box needs NVD's and the CVE Program's records of the last ten years before it can check a device. Each release
offers them ready to load, so a box does not spend its first quarter of an hour reading them from their sources:

- `cve-pack.json` (schema `vedette.cvepack.v1`) and its `.minisig` are in every release. The manifest names the release that
  holds the two parts (`tag`), their sizes, record counts and SHA-256, and the times the data is complete up to.
- `cve-pack-recent-<version>.jsonl.xz` holds the CVEs published in the last 12 months and those on CISA's list of exploited
  vulnerabilities; `cve-pack-older-<version>.jsonl.xz` the rest of the last ten years. Together they are about 145 MB, so they are
  assets of the release and never in a commit.
- They are built every day from public files only: NVD's data as `fkie-cad/nvd-json-data-feeds` copies it, the CVE Program's daily
  archive and CISA's list. The copy is used only when its checksum, count and times are right and it agrees with NVD's own API on the
  records of CISA's list and on a random sample of older ones; a pack that lost an abnormal share of the one before is not published.
- When a day's pack fails, the release carries the manifest of the pack before, unchanged: its `tag` still names the release that
  holds the parts. Boxes do not use a pack older than 14 days, and pull from the sources themselves when there is none.
- Its records are **not** CC0: see [Licence](#licence).

## The CVE readings

Many CVE records state their affected versions only in words ("versions before 2.3"), which no box can compare. A job of the daily
workflow reads each such record once with an AI model (`claude-haiku-5-5`, at most US$1 and 150 records a day, exploited and newest
first) and publishes what the record's own text states. Records that other data already covers are not read: a Linux distribution's
own, Microsoft's and Juniper's own products, chips' and phones' platform lists, packages of a language's registry only, and records
that say every version is affected.

Some records name their maker's page where the version should stand ("See references", a link). The same job reads that page:

- Only an address the record itself gives, over HTTPS, to public addresses only, every redirect checked, robots.txt honoured, one
  request a second a host. Not a PDF, not a page that needs a script, not a page anyone can write on.
- Not a site whose terms forbid automated reading; the list, with the reason beside each name, is in
  `cmd/vedette-feed/readings_pages.go` of the Vedette repository.
- A page is read once, and looked at again 7 and 30 days later. Nothing of it is published but its address, a hash of its text, and
  for each version the line of at most 200 characters that states it.

- `cve-readings.json` (schema `vedette.cve-readings.v1`) and its `.minisig`: for each CVE the products and affected version ranges,
  and the page's address when they were read from one. Code checks every answer before it is published: each product and version
  must stand in the record's text or on the page, and a reading only says
  "affected", never "not affected". A box labels what it takes from them as read by AI.
- `cve-readings-ledger.jsonl.xz`: every answer with the text it was given, so no record is read twice. The signed file names its
  SHA-256. Boxes do not download it.
- `cve-readings-withdrawn.txt` on main: CVE IDs, one a line, whose reading is taken out. `seed/cve-readings-ledger.jsonl.xz`, when
  present, starts the ledger while no release has one.
- Both are release assets only, never committed, and **not** CC0: see [Licence](#licence).

## The data contract

A claim is what a public page states about a CVE for one product: that a range of versions is affected or not
affected, or that every version the page lists no range for is (the default). It carries the page's address and a
verbatim quote of the sentence that states it. Two boxes that read the same page state the same claim.

A submission is `POST /v1/submit` with `Content-Type: application/json`, at most 256 KiB and 500 claims:

```json
{
  "schema": "vedette.research.v2",
  "contributor": "c-abcdefghijklmnopqrstuv",
  "box_version": "0.1.12",
  "claims": [
    {
      "cve": "CVE-2014-6278",
      "product": { "cpe": "cpe:2.3:a:gnu:bash", "purl": "pkg:generic/bash" },
      "scheme": "dotted/1",
      "status": "affected",
      "scope": "range",
      "introduced": "0",
      "fixed": "4.3p30",
      "last_affected": "",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=1147414",
      "quote": "This parser bug was corrected upstream in bash 4.3p30.",
      "quote_check": "tool",
      "model": "gpt-4o",
      "researched_at": "2026-11-28",
      "record_modified": "2026-11-20T10:15:00Z"
    }
  ]
}
```

- `contributor` is random, derived from nothing on the box, and changes on the first day of every month. It only
  lets the aggregator count how many distinct boxes agree.
- `product` is a standard identifier (a CPE 2.3 vendor:product or a package URL without version), never the name
  a box gives a device.
- `status` is `affected` or `unaffected`. A page that says nothing is no claim: "unknown" is never sent.
- `scope` is `range` or `default`. A `range` runs from `introduced` (`0`: every release before the end) up to
  `fixed` (excluded) or `last_affected` (included), at most one of the two; with no end it is open ("introduced and
  later"). A `default` is every version of the product the page lists no range for (the CVE JSON 5
  `defaultStatus`) and has no bounds. An empty range, an end of `0` and an unaffected range from `0` with no end
  (that is a default) are refused.
- `scheme` names how the bounds are written, `<name>/<rule>` (`^[a-z][a-z0-9._-]{0,23}/[0-9]{1,4}$`): `dotted/1`
  for plain dotted versions, or the name of the product's own version scheme. Bounds are written in the
  scheme's canonical form, so two boxes that read the same page write the same bounds and a receiving box
  compares them with its own version. The relay checks only the form of a scheme and of each bound; the
  aggregator checks, claim by claim, that the scheme is one the feed knows, that each bound is in its canonical
  form ([testdata/version-vectors.json](testdata/version-vectors.json)) and that the quote names every bound, so
  a new scheme needs no change to the relay.
- `quote` is the verbatim text of the page that states the claim, 12 to 300 characters with no control or
  direction-changing characters. `quote_check` is `tool`, `digest` or `live`: how the box checked the quote.
- `model` is the model family (for example `claude-sonnet`, `gpt-4o` or `other`), never the model id;
  `researched_at` is a UTC day; `record_modified` is when the public CVE record last changed; `box_version` is the
  box's software version.
- `url` must be an https address of a public DNS name. Every rule (caps, patterns, dates) is the one in Vedette's
  reference implementation, package `core/communityfeed`. The shared vectors in
  [testdata/claim-vectors.json](testdata/claim-vectors.json) pin the relay and that implementation together.
- A claim with any field outside this list, at any level, is rejected; so is a submission with another top-level
  field.

Answers: `202 {"accepted": n, "rejected": [{"index": i, "reason": "..."}]}`, where the indexes are positions in
`claims`; `400` when the submission as a whole is malformed (including any schema but `vedette.research.v2`);
`413` over 256 KiB; `429` over the daily limit; `503` when the relay cannot store it (the box tries again the next
day). A submission is written when at least one claim is accepted.

### Never collected

The installed version, the release line a box runs, the box's verdict on its own software, device names,
addresses, MAC addresses or host names, user or organisation names, keys, tokens, prompts, page text and quotes the
box did not find have no field in the schema, so they cannot be sent, and neither are the CVEs a box could not
settle. The relay sees the client's IP address, as every web server does, but does not store it:
the daily rate limit is counted under `HMAC-SHA256(secret salt, address | day)`, a key that expires after two
days. The relay writes no logs, and the committed files carry only the validated fields, a fixed bot identity
and the day.

### Defences against bad data

The aggregator is `cmd/vedette-feed` in the Vedette repository, at the commit of Vedette's latest release (RELEASE.md). It reads every
submission strictly (exact field names, the box's own validation), fetches each cited page from GitHub's runners
(HTTPS, public addresses only, every redirect checked, size and time caps, a few pages per registrable domain per run)
and checks the quote with the same code a box uses.

- **An affected range** enters the feed with one checked quote that names its bounds.
- **An unaffected range** needs one of:
  - two or more distinct contributors of the same month that agree, counted only on pages a receiving box can read
    again and nobody can write to: the CVE record itself, or a page of the project the record references;
  - a checked quote on the vendor's own site (the registrable domain of the vendor or of the record's CNA, as the
    CNA list gives it; code hosts and package registries match by project path).
- **A default** is accepted from the vendor's own site only.
  Pages anyone can write (issue trackers, bug and ticket systems, mailing list archives, forums, blogs, free hosting
  subdomains) never count.
- Claims that contradict each other (the same versions both affected and unaffected) are held back and listed. A
  reviewed claim is never removed or replaced by a run, except by the maintainer's withdrawal or when a stricter rule
  no longer accepts its quote as evidence for its versions.
- `maintainer/` on the `submissions` branch is the feed maintainer's own directory; the relay never writes there. It
  holds withdrawal files only, of schema `vedette.research.withdrawal.v2`: a list of withdrawals, each the fact as
  published (`claim`), a `reason` and `withdrawn_at` (a date, at most the run's UTC day plus one). The fact leaves the
  feed, boxes close a finding it alone opened, and the same fact sent again by boxes is held. The withdrawal is in
  force while its file exists; the maintainer publishes the fact again by deleting the file. A file of claims or of
  another schema in `maintainer/` is rejected, and so is a withdrawal under `submissions/`. The review summary lists
  every such file first, newest first by the branch history, with the commit that added it and its author, and flags
  a file written under the relay's identity or changed after it was added. Author and date are what the commit
  claims: check that you wrote each file before merging. The summary is capped at 60,000 bytes and says so wherever
  it is cut.
- A person reviews every change before it is released. The summary lists claims that state a version unaffected
  first, with their contributor count, the days they were sent and whether the copies are identical.
- Only a signed feed is used, and receiving boxes never close a finding on shared data: a shared "unaffected"
  waits for a person to confirm.

## The identity file

Alongside the research feed there is a second, separate file, `identity.json` (schema `vedette.identity.feed.v1`).
It lists program names that boxes found to be a product the public CVE data names: "this publisher and program name
is this product key". A box that receives it matches the same name without asking its own model.

- **What a box sends** to `POST /v1/submit-identity` (schema `vedette.identity.v1`, at most 500 items, 256 KiB): per
  item the cleaned publisher and program name, the product key it maps to (a CPE vendor and product, a CVE record
  product key or an exploited-list vendor and product), one public CVE that names that product, the model family and the
  day. Never an installed version, a device, an owner, an address or the box.
- **The relay** checks every item on its own, as the box does, and stores the accepted ones under the top-level
  `identity/YYYY/MM/DD/<contributor>-<first 8 hex digits of the file's SHA-256>.json` of the `submissions` branch. That
  folder is outside `submissions/`, the only folder the research aggregation reads, so the two never mix. Identity posts
  have their own daily limit per address and do not use up research slots.
- **The word gate**: every word of the publisher and name must be a word of the product's own vendor or product, a part of
  at least four letters of them written as one word, their first three letters, or a word on a short closed list of
  generic words ("client", "server", "edition"...). A
  person's name, an internal program name or any other word keeps the item out. The relay and the box use the same list.
- **Checked on public data**: the aggregator confirms that the product key exists in the public CVE data by the CVE the
  item cites. Keys it cannot find are not published.
- **72 hour hold**: a new item is published only after the aggregator has held it for 72 hours.
- **Maintainer review**: a new mapping appears in the review summary of the proposed feed, and a maintainer reads it
  before the feed is merged and signed.

This product uses data from the NVD API but is not endorsed or certified by the NVD.


## Program names

`names.json` (schema `vedette.names.v1`, signed like the other files) says which product of the CVE data a program is, for names
no box's own code can tie to one. Each name stands in it as a salted SHA-256 of its cleaned publisher and name, so the list cannot
be read; a name that can be guessed can still be looked up. The daily run makes it (`vedette-feed names`) from the public package
names of `microsoft/winget-pkgs` (MIT) and from names boxes send, with an AI model; `names-ledger.jsonl.xz` beside it keeps every
answer so that no name is asked twice. `seed/names-ledger.jsonl.xz` starts the first run. A tie that would open findings is
published as the product itself only when the maker shows in the program too; [NOTICE-NAMES.txt](NOTICE-NAMES.txt) goes with
both files. The answers that hold only public words of the product also pass into the identity feed, checked, held and reviewed like
what boxes send.

A box sends names to `POST /v1/submit-names` (schema `vedette.names.sealed.v1`) only as ciphertext: the list is sealed on the box
for the run's public key and padded to one of three sizes, with no contributor id and no version. The relay checks shape and size
and stores it as `names/YYYY/MM/DD/<hash>.json` on the `submissions` branch. Only the workflow holds the private key. Until a
sent name is placed, the ledger knows it only by a keyed hash.

## Layout

| Path | What |
|---|---|
| `relay/` | The Cloudflare Worker (plain JavaScript modules, no dependencies) and its tests (`node --test`) |
| `testdata/claim-vectors.json` | Shared validation vectors: each claim with the verdict both implementations must give |
| `testdata/relay-files/` | Files exactly as the relay writes them, laid out like the `submissions` directory, for the aggregator's tests |
| `testdata/version-vectors.json` | Canonical version bounds per scheme, which the aggregator applies (the relay checks only a bound's format) |
| Releases | The current feed files, each with its `.minisig`: `research.json` (schema `vedette.research.feed.v2`), `advisories.json`, `bulletins.json`, `channel-builds.json` (schema `vedette.channel-builds.v1`), `openjdk.json` (schema `vedette.openjdk.v1`) and, once published, `identity.json` (schema `vedette.identity.feed.v1`), `cve-readings.json` (with its ledger and `NOTICE-CVE-READINGS.txt`) and `names.json` (with its ledger and `NOTICE-NAMES.txt`); the CVE pack: `cve-pack.json` (schema `vedette.cvepack.v1`), its two parts in the release it names, and `NOTICE-CVE-PACK.txt` |
| `feed-releases` branch | The commit each daily release points at: the released files under `feed/` and the review summary |
| `testdata/research-feed.json` | A released research feed, for the statement script's test |
| `scripts/statement.mjs` | Prints the statement the release key signs for a feed file (research or identity) |
| `scripts/maintainer-summary.mjs` | Writes the review summary: the maintainer's own files and who committed them, then the aggregator's summary |
| `scripts/publish-release.mjs` | Publishes the day's release; without the new CVE pack when its parts cannot be uploaded |
| `scripts/prune-pack-parts.mjs` | Deletes the CVE pack's data parts from releases older than 30 days |
| `NOTICE-CVE-READINGS.txt` | The terms of the CVE readings and their ledger; published beside them |
| `NOTICE-NAMES.txt` | The terms of the program names and their ledger; published beside them |
| `NOTICE-CVE-PACK.txt` | The terms of the records in the CVE pack; published beside it |
| `.github/workflows/release.yml` | The daily release: fetch, build the CVE pack, aggregate, review, sign, publish, check what boxes download |
| `.github/workflows/aggregate.yml` | By hand only: turns submissions and the maintainer's files into a proposed feed on the `feed-update` branch |
| `.github/workflows/test.yml` | Relay tests and the shared vectors |

The `submissions` branch holds one file per accepted submission, compact JSON on one line, at
`submissions/YYYY/MM/DD/<contributor>-<first 8 hex digits of the file's SHA-256>.json`, and the maintainer's own
files under `maintainer/YYYY/MM/DD/`. Identity submissions are under `identity/YYYY/MM/DD/`. Sealed lists of program names are under
`names/YYYY/MM/DD/`. The statement the release key signs begins with `vedette research feed v2` (research) or `vedette identity feed v1` (identity).

## Running the relay

### Capacity on the free plan

- Workers KV allows 1,000 writes a day. Each accepted submission costs one KV write (its rate-limit counter) and
  one GitHub commit, so the relay accepts at most about 1,000 submissions a day. Past the quota the KV write
  fails and the relay answers `503`; boxes try again the next day. Rejected and rate-limited submissions cost no
  write.
- 100,000 requests a day and 10 ms of CPU per request: handling a full 256 KiB submission (read, validate,
  encode, rate-limit key) takes about 5 ms in the Workers runtime (`wrangler dev`, median of 25; at most 7 ms).
  Bodies built to cost the most take no more than an ordinary full one: 500 claims, quotes full of
  non-ASCII characters, or cited pages whose 2,000-byte addresses are hundreds of escaped query keys (a query is
  read in a few passes, whatever its shape). On a slower machine, where an ordinary full body takes 7 to 9 ms,
  each of these takes 6 to 9 ms (`wrangler dev`, median of 15). A body is parsed once, plainly.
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
relay address in Vedette. The identity route is the same host at `/v1/submit-identity`, the route for sealed program
names at `/v1/submit-names`. Logs and traces are off in `wrangler.toml`; keep them off.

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
   released feed. On `submissions`, block force pushes and deletions.
5. The relay token: a fine-grained personal access token, repository access "Only select repositories" with only
   this repository, permission Contents: Read and write, nothing else, with an expiry date. Store it only with
   `wrangler secret put GITHUB_TOKEN`; renew it before it expires.
6. To move to a newer aggregator, change `VEDETTE_FEED_COMMIT` (and `GO_VERSION` with it) in
   `.github/workflows/aggregate.yml` through a pull request.

## Tests

```sh
cd relay && node --test
node --test scripts/maintainer-summary.test.mjs scripts/publish-release.test.mjs scripts/prune-pack-parts.test.mjs   # from the repository root
```

The tests call the Worker's exported `fetch` with a fake KV namespace and a fake GitHub. They cover the shared
vectors, extra fields at every level, the body cap, the daily limit per address and per IPv6 /64, that no address
reaches a file or a KV key, cited-page rules, quotes, ranges and defaults, schemes, that a v1 submission is refused, that nothing else is
written, normalisation and GitHub failures.

## Licence

The feed data (the release files except the CVE pack, the CVE readings and the program names' ledger, `testdata/` and the files on the `submissions` branch) is dedicated to the public domain
under [CC0 1.0](LICENSE-DATA): it is a list of facts about software, meant to be reused anywhere without
conditions, like the vulnerability catalogues it builds on. Each quote is a short excerpt of the public page whose
address accompanies it, included as a citation; the page's own terms still apply to it.

The **CVE pack** (`cve-pack.json` and its parts) is not under CC0. Its records are NVD's, which are in the public domain, and the CVE
Program's: CVE records © The MITRE Corporation, used under the [CVE Program Terms of Use](https://www.cve.org/Legal/TermsOfUse).
Whoever passes the pack on must keep that copyright notice and licence, which [NOTICE-CVE-PACK.txt](NOTICE-CVE-PACK.txt) holds.
This product uses the NVD API but is not endorsed or certified by the NVD.

The **CVE readings** and their ledger are not under CC0 either: an AI model made the readings from records of the CVE Program, and the
ledger holds those records' text, © The MITRE Corporation, under the [CVE Program Terms of Use](https://www.cve.org/Legal/TermsOfUse).
Whoever passes them on must keep what [NOTICE-CVE-READINGS.txt](NOTICE-CVE-READINGS.txt) holds.

The program names' ledger holds package identifiers of `microsoft/winget-pkgs` (MIT): whoever passes it on must keep what
[NOTICE-NAMES.txt](NOTICE-NAMES.txt) holds.

The code (`relay/`, `scripts/`, `.github/`) is licensed under the [Apache License 2.0](LICENSE), as Vedette is.
