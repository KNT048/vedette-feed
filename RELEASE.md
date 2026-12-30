# Releasing the feed

The feed is released **once a day by the workflow `.github/workflows/release.yml`**, with no person in the loop. It fetches the
sources (a document saved before is never fetched or read again), reads no page again when nothing changed, builds the feeds with
`cmd/vedette-feed` of Vedette's latest release, reviews what boxes submitted (deterministic checks, then one quick trust check per new
item by `claude-sonnet-5-5` that can only quarantine, at most US$2 a day), signs the files with the **feed key** and publishes them as
the latest release. Its summary (released files, counts, cost, quarantined items) is the run's summary and `SUMMARY.md`.

- The feed key (minisign key id `BABAD8B26BAF7E07`, public key `RWQHfq9rsti6uiLKrL89aiRgLaj8d0DGZeXcOnGyBdVPQBAt3Ez/ah/p`) signs the
  feed files only; Vedette builds that trust it accept a feed file signed by it or by a Vedette release key, and never accept it for
  software. Its secret half is the `FEED_SIGNING_KEY` secret of the `feed-release` environment; the model's key is
  `ANTHROPIC_API_KEY` there. The job runs only while the repository variable `FEED_DAILY_RELEASE` is `on`.
- A **withdrawal** (a file in `maintainer/` or `identity-maintainer/` on the submissions branch) is applied only when its SHA-256 is
  listed in `maintainer-approved.json` on main (`{"<sha256>": "maintainer/<file>.json"}`): whoever can write the submissions branch
  cannot withdraw a published fact.
- The **OpenJDK facts** are never built here (openjdk.org allows no automated access): each release carries the signed
  `openjdk.json` of the release before it. A new one is released by hand (below), and the next daily run carries it on.
- The **Office update facts** (`channel-builds.json`) are built with the bulletin facts, from Microsoft's public update notes
  (README, "Office update facts").
- A file that would take away an abnormal share of the facts of the release before it is not published (the signed one is carried),
  and boxes hold a release that would close an abnormal share of their open findings at once.
- The **CVE pack** is built every day by a job of its own that has no secret (`vedette-feed pack-build`; README, "The CVE pack"),
  so there is a release every day even when no feed file changed: `research.json` then has a new version and the same claims, and the
  release's tag is that version, which is the pack's too. The two parts (about 145 MB) are assets of the release and in no commit.
- **When the pack fails** (a source is down, NVD's copy does not agree with NVD, too many records are gone, an upload breaks), the
  run is marked failed but the release goes out with the `cve-pack.json` and signature of the release before, unchanged. The next
  slot of the day tries again. A pack is refused beside the one before when either source has over 1% fewer records in all, a part has
  over 5% fewer of a source or over 10% less JSON, or its data is older. When the loss is right (a source withdrew records), run the
  workflow by hand with `accept_pack_loss`.
- **A published pack that does not verify** (not signed, damaged, of a later format) counts as no pack: the run warns, builds a new one
  with nothing to compare it with, and releases the other feed files as always. What the run itself publishes is verified strictly.
- **Old parts are deleted.** The last step of a release deletes the two data parts (`cve-pack-*.jsonl.xz`) of releases published more
  than 30 days ago, at most 20 files a run; a year of them would be about 53 GB, 30 days are about 4 GB. Manifests, signatures, feed
  files and releases are never deleted. The parts of the latest release stay, and so do those of every release that the latest manifest
  or a manifest of the last 30 days names; if one of those manifests cannot be read, nothing is deleted. The step cannot fail the
  release. A `dry_run` lists what would go; so does `GITHUB_REPOSITORY=KNT048/vedette-feed node scripts/prune-pack-parts.mjs`, which
  deletes only with `--apply`.
- **Never remove `cve-pack.json` from the latest release**: new boxes read it there.
- **The CVE readings** (README, "The CVE readings") are read by a job of their own with the model's key and no signing key
  (`vedette-feed readings`, at most US$1 and 150 records a day, exploited and newest records first; the summary says how many wait).
  The list the pack job writes carries each record's references, for the records that name their maker's page in place of a
  version. It can fail, be late or be missing without
  holding the release, which then carries the readings and ledger before it. A run that would lose many readings, name an abnormal
  number of new products of one maker or disagree with NVD too often keeps them back and says so in its summary; after looking at why,
  run the workflow by hand with `accept_readings`. To take a reading out, add its CVE ID to `cve-readings-withdrawn.txt`.
  It does nothing while the tool of the run does not know the command (the tool follows the newest Vedette release).
- **The program names** (README, "Program names") are placed by a job of their own with the model's key, the key that opens what
  boxes sent (`NAMES_PRIVATE_KEY`, in the `feed-release` environment) and no signing key (`vedette-feed names`, at most US$0.10 a
  run). It can fail, be late or be missing without holding the release, which then carries the names and ledger before it. A run that
  changes nothing writes no file. One that would take away more than 50 names or 5% keeps them and says so; after looking at why, run
  the workflow by hand with `accept_names`. To take a name's tie out, add an identity withdrawal (see the identity feed): it applies
  to both files. It does nothing while the tool of the run does not know the command.
- **The names key.** `vedette-feed names-key` makes a pair: the public half is `communityfeed.NamesPublicKey` in Vedette, the private
  half only the secret `NAMES_PRIVATE_KEY`. A new pair needs a Vedette release; lists sealed for the old key no longer open.
- **The schedule** has four slots a day, because GitHub starts scheduled runs hours late and drops many. The first that runs makes the
  day's release; a later one ends in its first job when the latest release holds a pack of the day.
- **The tool** is `cmd/vedette-feed` of Vedette's latest release. The first job takes it when its commit is on Vedette's main and newer than
  the commit pinned in the workflow, and when it builds, verifies the feed published now and reads it as a release does. Otherwise it
  tries the two releases before, then uses the pinned commit, with a warning. So a new Vedette release needs no change here: its fixes
  apply and the CVE pack is read by the readers its boxes run. Move the pin only when a change of the tool cannot wait for a release.
- **A claim that a stricter rule no longer accepts** (its quote does not carry its versions) leaves the feed on the first run of the tool
  that has the rule, listed in the summary. A rule that would take away an abnormal share of the CVEs stops the run instead.
- **The schedule stays on**: GitHub turns a schedule off after 60 days without activity, so every scheduled run turns it on again.
- **To stop the releases**, set `FEED_DAILY_RELEASE` to anything but `on` (Settings → Secrets and variables → Actions → Variables).

What a box checks, in this order:

1. It downloads `research.json` and `research.json.minisig` from `releases/latest/download/` (and each other feed file it reads,
   with its signature).
2. It reads `version` from the file and rebuilds the statement:

   ```text
   vedette research feed v2
   version <version>
   <SHA-256 of the exact bytes of research.json, lower-case hex> research.json
   ```

   (three lines, each ending in a newline; each feed file has a header of its own).
3. It verifies the minisign signature over that statement: prehashed (`ED`) signatures only, by the feed key or a Vedette release
   key; the trusted comment is covered by the signature.
4. It refuses a feed whose version is older than the one it already applied. Versions compare as dotted numbers,
   so use `YYYY.MM.DD.N`, for example `2026.12.01.1`.

## By hand (when the daily workflow is off)

You need minisign 0.12, Node.js 20 or newer, the GitHub CLI and the minisign secret key that signs Vedette
releases (key id `7B78764E550D48D0`, the key in use, never the offline backup key).

1. **Propose and review** the feed: run the aggregate workflow by hand (Actions, "Aggregate submissions", Run
   workflow), then read the summary on the `feed-update` branch (`git fetch origin feed-update && git show
   origin/feed-update:SUMMARY.md`): new and changed claims, conflicts held back. Open a sample of cited pages, and every
   page on a domain you do not recognise, and check that the quote is there and says what the claim says. `main` holds
   no feed files, so nothing is merged.

2. **Take the proposed file** and its version:

   ```sh
   work="$(mktemp -d)"
   git show origin/feed-update:feed/research.json > "$work/research.json"
   v="$(node -p 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).version' "$work/research.json")"
   gh release view --json tagName --jq .tagName   # the last release: $v must be newer
   ```

3. **Build the statement** (this signs nothing):

   ```sh
   node scripts/statement.mjs "$work/research.json" > "$work/research.statement"
   cat "$work/research.statement"
   ```

4. **Sign the statement** with the release key; minisign asks for the key's passphrase:

   ```sh
   minisign -S -s <path to the release minisign secret key> \
     -m "$work/research.statement" -x "$work/research.json.minisig" \
     -t "file:research.json version:$v"
   ```

5. **Verify before publishing**, with the public half of the same key (as listed in Vedette's
   `internal/release/keys.go`):

   ```sh
   minisign -V -P RWTQSA1VTnZ4e4eM2iBmUKE1/t5l9pmrScK2+wR/EohjSfFEZQ8VwT/m \
     -m "$work/research.statement" -x "$work/research.json.minisig"
   sed -n 2p "$work/research.json.minisig" | base64 -d | head -c 2; echo   # must print ED
   ```

6. **Publish** the exact file and its signature as a release (the tag is the version):

   ```sh
   gh release create "$v" "$work/research.json" "$work/research.json.minisig" \
     --target "$(git rev-parse HEAD)" --title "Research feed $v" --notes "Research feed $v" --latest
   ```

7. **Check what boxes will download**:

   ```sh
   curl -sSL "https://github.com/KNT048/vedette-feed/releases/latest/download/research.json" | shasum -a 256
   ```

   The hash must be the one on the third line of the statement. Then delete `$work`.

A release by hand must also carry `cve-pack.json` and `cve-pack.json.minisig` of the release before it, as they are, beside the other
feed files (`gh release download <tag> -p 'cve-pack.json*'`), or new boxes find no pack in the latest release; the parts stay where
they are. It also carries `cve-readings.json`, its `.minisig` and `cve-readings-ledger.jsonl.xz` of the release before it, or
boxes lose the readings and the next run pays for them again. The same holds for `names.json`, its `.minisig` and
`names-ledger.jsonl.xz`.

Never replace the assets of a published release: publish a new version instead (only the old pack parts above are ever deleted). A pre-release or a draft is not
"latest", so boxes ignore it until it is published as the latest release.

## Deploying the relay route for identities

The identity route (`POST /v1/submit-identity`) ships with the relay Worker. It uses the same bindings and secrets as
the research route; nothing new to configure. From a clean checkout of `main`:

```sh
cd relay
node --test                                  # must pass
npx wrangler@4.169.0 deploy
```

Check it: an empty body must be refused with 400, and the research route must still answer as before.

```sh
curl -sS -o /dev/null -w '%{http_code}\n' -X POST -H 'Content-Type: application/json' --data '{}' \
  https://<relay host>/v1/submit-identity     # 400
curl -sS -o /dev/null -w '%{http_code}\n' -X POST -H 'Content-Type: application/json' --data '{}' \
  https://<relay host>/v1/submit              # 400
```

## Deploying the relay route for program names

The route for sealed names (`POST /v1/submit-names`) ships with the same Worker, bindings and secrets: deploy as above,
from a clean checkout of `main`. The relay is deployed before a Vedette release sends a list it does not know yet (a new
size or schema): a box takes a 400 as the end of those names and never sends them again. Check it: an empty body must be
refused with 400. A 404 means an older Worker still answers; boxes then offer their names again the next day.

```sh
curl -sS -o /dev/null -w '%{http_code}\n' -X POST -H 'Content-Type: application/json' --data '{}' \
  https://<relay host>/v1/submit-names        # 400
```

## Releasing the identity feed

The identity feed is `identity.json`, proposed by the same workflow on the same `feed-update` branch as the
research feed. It is signed with the same key, over a statement of the same form with its own header:

```text
vedette identity feed v1
version <version>
<SHA-256 of the exact bytes of identity.json, lower-case hex> identity.json
```

In the review (step 1 above), read the new identity mappings in the summary: each publisher and program name must be what
the product key says it is, and no word may look like a person, a company of the customer or an internal name. Then, after
step 2, for the identity file:

```sh
git show origin/feed-update:feed/identity.json > "$work/identity.json"
v="$(node -p 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).version' "$work/identity.json")"
node scripts/statement.mjs "$work/identity.json" > "$work/identity.statement"
cat "$work/identity.statement"      # the first line must be: vedette identity feed v1

minisign -S -s <path to the release minisign secret key> \
  -m "$work/identity.statement" -x "$work/identity.json.minisig" \
  -t "file:identity.json version:$v"

minisign -V -P RWTQSA1VTnZ4e4eM2iBmUKE1/t5l9pmrScK2+wR/EohjSfFEZQ8VwT/m \
  -m "$work/identity.statement" -x "$work/identity.json.minisig"
sed -n 2p "$work/identity.json.minisig" | base64 -d | head -c 2; echo   # must print ED
```

Attach both files to the same release as `research.json` (the release made in step 6), before it is published. Every
release carries all four files, and when only the identity feed changed, cut a new release with the unchanged research
files and the new identity files (never replace the assets of a published release):

```sh
gh release create "$rv" "$work/research.json" "$work/research.json.minisig" \
  "$work/identity.json" "$work/identity.json.minisig" --target "$(git rev-parse HEAD)" --latest
```

`$rv` is the release tag. Check the download as in step 7 with `releases/latest/download/identity.json`. Boxes read both
files from the latest release. A box that cannot get a verified identity file (none in the release, a failed download)
uses no shared identifications until it does, and withdraws nothing on that account: findings they opened stay with the
box's closing rules.

## When the release key changes

Boxes trust only the keys compiled into the Vedette version they run. Sign the feed with whichever key signs
Vedette releases at the time, and follow Vedette's own key rotation procedure (`docs/RELEASE_KEYS.md` in the
Vedette repository) for the switch.
