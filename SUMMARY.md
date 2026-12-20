# Identity feed: proposed update

The identity feed is unchanged (version none).

An item is published only after its first stored day ended 72 hours before the run, and only when a CVE it carries names its product key in the public data (the CISA KEV catalogue, the CVE record, or NVD). A submission never removes or replaces a published mapping; a mapping leaves the feed only through a withdrawal in the maintainer's own identity files. Contributors are informational.

## Counts

| What | Count |
|---|---|
| Files read | 0 |
| Files rejected | 0 |
| Valid items | 0 |
| Items rejected | 0 |
| New mappings | 0 |
| Removed mappings (withdrawn) | 0 |
| Conflicts | 0 |
| Pending: hold | 0 |
| Pending: public data not read | 0 |
| Refused: key not in public data | 0 |
| Withdrawals read | 0 |
| Withdrawals rejected | 0 |
| Verdicts from the known-keys file | 0 |
| New verdicts | 0 |
| CVE records fetched | 0 |
| NVD requests | 0 |

## New mappings

None.

## Removed mappings (withdrawn)

None.

## Conflicts

None.

## Pending: public data not read

None.

## Pending: hold

None.

## Refused: key not in public data

None.

## Rejected files and items

None.

## Withdrawals in force

None.

# Research feed: proposed update

Version 2026.12.20.1, after 2026.12.18.1: 14 new, 14 changed and 0 removed claims, 37 in all.

A submission never removes or replaces a reviewed claim: a claim no submission repeats stays as it is, a repeated one can only gain contributors or the evidence of a newer CVE record. A claim leaves the feed only through a withdrawal in the maintainer's own files (maintainer/), which also keeps boxes from adding it back. Claims are listed by CVE, then product; a product with both affected and unaffected claims of the CVE is flagged (look at them together: no overlap is computed here, a receiving box judges a product's ranges together).

## Counts

| What | Count |
|---|---|
| Submission files read | 4 |
| Files rejected | 0 |
| Valid claims | 65 |
| Claims rejected | 0 |
| Pages read | 0 |
| Pages that failed | 0 |
| Quotes already in the reviewed feed (not fetched again) | 8 |
| Quotes not found | 14 |
| Distinct facts with a checked quote | 37 |
| New claims | 14 |
| Changed claims | 14 |
| Held back: needs a second box or the vendor's page | 0 |
| Held back: conflicts | 0 |
| Removed claims (withdrawn by the feed's maintainer) | 0 |
| Withdrawals read | 0 |
| Withdrawals rejected | 0 |
| Boxes held back by a withdrawal | 0 |
| CVE records that could not be read | 0 |

The CVE Program's CNA list read this run: 583 CNAs, sha256 477517f3ec8377548663966a46a623eaf7483496c569a63b94802ae122aa7a69.

## Held back: conflicts

None.

## New claims

Open a sample of the pages, and every page on a domain you do not recognise: the quote must be there and state the claim for the product. By CVE, then product: the unaffected claims and the defaults first within a product, then the claims whose page does not name the CVE. Sent: the first and last day the copies arrived, and whether two boxes sent identical copies (the same page, quote, model and research day), which may be one sender under two ids.

| CVE | Product | Both statuses | Scheme | Claim | Contributors | Sent | Page | Names the CVE | Accepted by | Quote |
|---|---|---|---|---|---|---|---|---|---|---|
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.50 to before 2.50.2 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.51 to before 2.51.3 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.52 to before 2.52.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.53 to before 2.53.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.54 to before 2.54.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.55 to before 2.55.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.56 to before 2.56.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114469 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.50 to before 2.50.2 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114469 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.51 to before 2.51.3 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114469 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.52 to before 2.52.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114469 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.53 to before 2.53.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114469 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.54 to before 2.54.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114469 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.55 to before 2.55.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114469 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.56 to before 2.56.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |

## Changed claims

| CVE | Product | Claim | Change | Page before | Page now |
|---|---|---|---|---|---|
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.50 to before 2.50.2 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.51 to before 2.51.3 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.52 to before 2.52.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.53 to before 2.53.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.54 to before 2.54.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.55 to before 2.55.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.56 to before 2.56.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.50 to before 2.50.2 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114466 | www.cve.org/CVERecord?id=CVE-2026-114466 |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.51 to before 2.51.3 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114466 | www.cve.org/CVERecord?id=CVE-2026-114466 |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.52 to before 2.52.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114466 | www.cve.org/CVERecord?id=CVE-2026-114466 |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.53 to before 2.53.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114466 | www.cve.org/CVERecord?id=CVE-2026-114466 |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.54 to before 2.54.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114466 | www.cve.org/CVERecord?id=CVE-2026-114466 |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.55 to before 2.55.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114466 | www.cve.org/CVERecord?id=CVE-2026-114466 |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.56 to before 2.56.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114466 | www.cve.org/CVERecord?id=CVE-2026-114466 |

## Removed claims

None.

## Withdrawals

None.

## Held back: needs a second box or the vendor's page

None.

## Quotes not found

| CVE | Product | Claim | Page | Result | File |
|---|---|---|---|---|---|
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.50 to before 2.50.2 | www.cve.org/CVERecord?id=CVE-2026-113408 | not in the CVE record&#39;s text | 2026/12/03/c-zhbrcdm5x3i7rqs6qyqihf-120c6468.json |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.51 to before 2.51.3 | www.cve.org/CVERecord?id=CVE-2026-113408 | not in the CVE record&#39;s text | 2026/12/03/c-zhbrcdm5x3i7rqs6qyqihf-120c6468.json |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.52 to before 2.52.1 | www.cve.org/CVERecord?id=CVE-2026-113408 | not in the CVE record&#39;s text | 2026/12/03/c-zhbrcdm5x3i7rqs6qyqihf-120c6468.json |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.53 to before 2.53.1 | www.cve.org/CVERecord?id=CVE-2026-113408 | not in the CVE record&#39;s text | 2026/12/03/c-zhbrcdm5x3i7rqs6qyqihf-120c6468.json |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.54 to before 2.54.1 | www.cve.org/CVERecord?id=CVE-2026-113408 | not in the CVE record&#39;s text | 2026/12/03/c-zhbrcdm5x3i7rqs6qyqihf-120c6468.json |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.55 to before 2.55.1 | www.cve.org/CVERecord?id=CVE-2026-113408 | not in the CVE record&#39;s text | 2026/12/03/c-zhbrcdm5x3i7rqs6qyqihf-120c6468.json |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.56 to before 2.56.1 | www.cve.org/CVERecord?id=CVE-2026-113408 | not in the CVE record&#39;s text | 2026/12/03/c-zhbrcdm5x3i7rqs6qyqihf-120c6468.json |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.50 to before 2.50.2 | www.cve.org/CVERecord?id=CVE-2026-114467 | not in the CVE record&#39;s text | 2026/12/08/c-kxnyenntaptz4bzbbylk4v-3b11daed.json |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.51 to before 2.51.3 | www.cve.org/CVERecord?id=CVE-2026-114467 | not in the CVE record&#39;s text | 2026/12/08/c-kxnyenntaptz4bzbbylk4v-3b11daed.json |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.52 to before 2.52.1 | www.cve.org/CVERecord?id=CVE-2026-114467 | not in the CVE record&#39;s text | 2026/12/08/c-kxnyenntaptz4bzbbylk4v-3b11daed.json |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.53 to before 2.53.1 | www.cve.org/CVERecord?id=CVE-2026-114467 | not in the CVE record&#39;s text | 2026/12/08/c-kxnyenntaptz4bzbbylk4v-3b11daed.json |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.54 to before 2.54.1 | www.cve.org/CVERecord?id=CVE-2026-114467 | not in the CVE record&#39;s text | 2026/12/08/c-kxnyenntaptz4bzbbylk4v-3b11daed.json |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.55 to before 2.55.1 | www.cve.org/CVERecord?id=CVE-2026-114467 | not in the CVE record&#39;s text | 2026/12/08/c-kxnyenntaptz4bzbbylk4v-3b11daed.json |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.56 to before 2.56.1 | www.cve.org/CVERecord?id=CVE-2026-114467 | not in the CVE record&#39;s text | 2026/12/08/c-kxnyenntaptz4bzbbylk4v-3b11daed.json |

## Pages that failed

None.

## Rejected files and claims

None.
