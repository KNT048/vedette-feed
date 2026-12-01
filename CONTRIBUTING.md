# Contributing

The most useful contribution is an answer to an **unresolved CVE**: a CVE that Vedette boxes found on a product but could not settle
from public evidence, because the vendor's page says nothing more than the CVE record, cannot be read by a program, or does not make
the affected versions clear. They are listed in [unresolved/](https://github.com/KNT048/vedette-feed/tree/unresolved/unresolved) on the `unresolved` branch, known exploited first. Each page
there says what the boxes asked and has a template for the answer. The same list for programs is
[unresolved.json](https://raw.githubusercontent.com/KNT048/vedette-feed/unresolved/unresolved/unresolved.json).

An answer is a file under `community/` on `main`, added with a pull request. Once it is checked and merged, the aggregator reads it on its next
run, and an accepted answer reaches every Vedette box with the next signed feed.

## Answering an unresolved CVE

1. Open the CVE's page under [unresolved/](https://github.com/KNT048/vedette-feed/tree/unresolved/unresolved) and read the products and release lines the boxes asked about.
2. Find the page that states which versions of each product are affected. Best is the vendor's own advisory that names the CVE.
   Next best is the CVE record's own text (`https://www.cve.org/CVERecord?id=CVE-...`).
3. Copy the template from the CVE's page into `community/CVE-YYYY-NNNN/NAME.json`. NAME is any short name you choose, made of
   letters, digits, `.`, `_` or `-`. Fill it in: one item per product, and leave out a product you found nothing for.
4. Open a pull request. The **Check community answers** workflow reads your file the same way the aggregator will, and shows the
   result of each item in the run's summary. Fix what it reports, then a maintainer reviews and merges.

### Example

`community/CVE-2024-3400/vendor-advisory.json`:

```json
{
  "schema": "vedette.research.community.v1",
  "items": [
    {
      "cve": "CVE-2024-3400",
      "product": { "cpe": "cpe:2.3:o:paloaltonetworks:pan-os" },
      "line": "",
      "verdict": "affected",
      "scope": { "fixed_in": "", "introduced": "", "last_affected": "", "note": "" },
      "basis": "stated",
      "url": "https://security.paloaltonetworks.com/CVE-2024-3400",
      "quote": "This issue is fixed in PAN-OS 10.2.9, PAN-OS 11.0.4, PAN-OS 11.1.2, and all later PAN-OS versions.",
      "quote_check": "live",
      "model": "none",
      "researched_at": "2026-11-30",
      "ranges": [
        { "introduced": "10.2", "fixed": "10.2.9" },
        { "introduced": "11.0", "fixed": "11.0.4" },
        { "introduced": "11.1", "fixed": "11.1.2" }
      ],
      "applies_to": "ranges",
      "reason": "stated_range",
      "record_modified": "2026-11-20T10:15:00Z",
      "page_fetched": "2026-11-30",
      "line_rule": 1,
      "scheme": "dotted/1"
    }
  ]
}
```

(The quote and versions above are illustrative; copy yours exactly from the page you cite.)

### The fields

| Field | What to write |
|---|---|
| `cve` | The CVE of the folder the file is in. |
| `product` | As the CVE's page lists it: `cpe` (a CPE 2.3 `vendor:product` without version) and/or `purl` (a package URL without version). |
| `verdict` | `affected` for ranges of affected versions. `fixed` and `not_affected` exist too. A `not_affected` item speaks only for its own `line`, so prefer ranges. |
| `applies_to`, `ranges` | `ranges`, with one range per release train: `introduced` (`"0"` for every release before the end) and either `fixed` (the first fixed release) or `last_affected` (the last affected one). At most 8 ranges. A box compares its own version with them. |
| `line` | `""` for ranges. With `applies_to` `line`, the release line the verdict covers. |
| `scheme` | How the versions are written: `dotted/1` for plain dotted releases, or the product's own scheme the CVE's page names (for example `vmware-esxi/1` or `java/1`). Bounds must be in that scheme's canonical form ([testdata/version-vectors.json](https://github.com/KNT048/vedette-feed/blob/main/testdata/version-vectors.json)). |
| `basis`, `reason` | `stated` and `stated_range` when the page states the versions. |
| `url` | The https address of the page. It must be a public page that anyone can open without logging in. |
| `quote` | The sentence that states the versions, copied exactly from that page (at most 300 characters, one line). |
| `quote_check`, `model` | `live` and `none`. |
| `researched_at`, `page_fetched` | The days you did the research and read the page (`YYYY-MM-DD`). |
| `record_modified` | The CVE record's last change when you read it (`dateUpdated`, as `YYYY-MM-DDTHH:MM:SSZ`). The template has the date the boxes read. |
| `line_rule` | `1`. |

Any other field is refused, as is a file with more than 500 items or over 1 MiB. Put nothing about yourself, your company or your
systems in the file. Its fields have no place for that.

## How answers are checked

A community file is treated like research a box sends, never on anyone's word, whoever merged it:

- The format is checked strictly: exact field names, the same rules as a box, and every item must be of its folder's CVE.
- The cited page is read again and the quote must be on it. A page that cannot be read (a login, a page built by scripts) cannot be
  used. Cite one that can, or the CVE record.
- An answer that makes some versions not affected (any range with an end does) enters the feed only if one of these holds:
  - its quote is on the vendor's own site, on a page that names the CVE;
  - its quote is in the CVE record's own text, written by the CVE's numbering authority;
  - a Vedette box sends the same reading from a page the CVE record references.

  All community files together count as one contributor, so a second file with the same answer does not help.
- A quote "read by eye" (`quote_check` `person`) and a withdrawal are refused here: they belong to the maintainer's own files.
- The same release line with opposite verdicts is held back for a person to settle.
- Every change to the feed is reviewed by a maintainer before it is signed and released.

To correct an answer, change or delete its file with another pull request. An item already in the released feed is withdrawn only
by the maintainer; open an issue saying which item and why.

## Licence

By contributing a file under `community/`, you dedicate it to the public domain under [CC0 1.0](https://github.com/KNT048/vedette-feed/blob/main/LICENSE-DATA), like the rest of
the feed data. A quote is a short excerpt of the public page whose address accompanies it, included as a citation. Contributions to
the code (`relay/`, `scripts/`, `.github/`) are under the [Apache License 2.0](https://github.com/KNT048/vedette-feed/blob/main/LICENSE).

## Other contributions

Bugs in the relay, the scripts or the workflows: open an issue or a pull request with a test (`cd relay && node --test`). The
aggregator itself is `cmd/vedette-feed` in the [Vedette repository](https://github.com/KNT048/vedette).
