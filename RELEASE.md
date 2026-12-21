# Releasing the feed

The feed is released **once a day by the workflow `.github/workflows/release.yml`**, with no person in the loop. It fetches the
sources (a document saved before is never fetched or read again), stops early when nothing changed, builds the feeds with
`cmd/vedette-feed` of a pinned Vedette commit, reviews what boxes submitted (deterministic checks, then one quick trust check per new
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
- A file that would take away an abnormal share of the facts of the release before it is not published (the signed one is carried),
  and boxes hold a release that would close an abnormal share of their open findings at once.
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

Never replace the assets of a published release: publish a new version instead. A pre-release or a draft is not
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
