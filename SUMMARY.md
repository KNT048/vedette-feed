# Daily feed run 2026-12-21

Release **2026.12.21.1**: research.json, advisories.json, openjdk.json, bulletins.json (carried with their signatures: openjdk.json, bulletins.json).

Submitted items: 14 released after review, 0 quarantined, 0 waiting for the next run, 14 only gained contributors.

Trust review (claude-sonnet-5-5): $0.0000 this run (0 input and 0 output tokens); $0.0093 of the day's cap $2.0000 spent in 2 calls.


# Research feed: proposed update

Version 2026.12.21.1, after 2026.12.18.1: 14 new, 14 changed and 0 removed claims, 37 in all.

A submission never removes or replaces a reviewed claim: a claim no submission repeats stays as it is, a repeated one can only gain contributors or the evidence of a newer CVE record. A claim leaves the feed only through a withdrawal in the maintainer's own files (maintainer/), which also keeps boxes from adding it back. Claims are listed by CVE, then product; a product with both affected and unaffected claims of the CVE is flagged (look at them together: no overlap is computed here, a receiving box judges a product's ranges together).

## Counts

| What | Count |
|---|---|
| Submission files read | 5 |
| Files rejected | 0 |
| Valid claims | 145 |
| Claims rejected | 0 |
| Pages read | 0 |
| Pages that failed | 0 |
| Quotes already in the reviewed feed (not fetched again) | 8 |
| Quotes not found | 94 |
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
| CVE-2026-100210 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-100210 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-100210 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-100210 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-100211 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.0.17932.21056 | www.cve.org/CVERecord?id=CVE-2026-100211 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-102849 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102849 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-102850 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102850 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-102855 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102855 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-102857 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102857 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-102858 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-102858 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-105597 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105597 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-105598 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105598 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-105716 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105716 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-105717 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105717 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-105718 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-105718 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-105718 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0.0 to before 16.0.10417.20228 | www.cve.org/CVERecord?id=CVE-2026-105718 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-105718 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105718 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108426 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108426 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108428 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108428 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108430 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108430 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108430 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108430 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108430 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108430 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108431 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108431 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108431 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108431 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108431 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108431 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108432 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108432 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108432 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108432 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108432 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108432 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108439 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108439 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108439 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108439 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108439 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108439 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108440 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108440 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108440 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108440 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108440 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.114 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108440 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108441 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108441 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108441 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108441 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108441 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108441 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108442 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108442 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108442 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108442 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108442 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108442 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108443 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108443 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108443 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108443 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108443 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108443 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108444 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108444 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108444 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108444 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108444 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108444 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108446 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108446 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108446 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108446 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108446 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108446 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108447 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108447 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108449 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108449 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108449 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108449 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108449 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.114 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108449 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108450 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108450 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-108451 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108451 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109491 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109491 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109491 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109491 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109494 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109494 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109501 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109501 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109501 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109501 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109503 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109503 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109503 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109503 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109505 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109505 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109505 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109505 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-109505 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.115 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109505 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-112732 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-112732 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-124194 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-124194 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-70096 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-70096 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-70096 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-70096 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-70291 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-70291 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-70291 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-70291 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-78509 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.113.26091433 | www.cve.org/CVERecord?id=CVE-2026-78509 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-78509 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20906 | www.cve.org/CVERecord?id=CVE-2026-78509 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-78509 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.20326.20138 | www.cve.org/CVERecord?id=CVE-2026-78509 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-78509 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.5569.1000 | www.cve.org/CVERecord?id=CVE-2026-78509 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-88156 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-88156 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-88156 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-88156 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-88156 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-88156 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-88178 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-88178 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-88178 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-88178 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-88178 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-88178 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |
| CVE-2026-97016 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-97016 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-fcb1e80c.json |

## Pages that failed

None.

## Rejected files and claims

None.

# Identity feed: proposed update

The identity feed is unchanged (version none).

An item is published only after its first stored day ended 72 hours before the run, and only when a CVE it carries names its product key in the public data (the CISA KEV catalogue, the CVE record, or NVD). A submission never removes or replaces a published mapping; a mapping leaves the feed only through a withdrawal in the maintainer's own identity files. Contributors are informational.

## Counts

| What | Count |
|---|---|
| Files read | 1 |
| Files rejected | 0 |
| Valid items | 10 |
| Items rejected | 0 |
| New mappings | 0 |
| Removed mappings (withdrawn) | 0 |
| Conflicts | 0 |
| Pending: hold | 10 |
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

| Publisher | Name | Maps to | CVE | Found in | Contributors | First stored | Note |
|---|---|---|---|---|---|---|---|
| microsoft | microsoft bingsearch | cpe microsoft&#58;bing&#95;search | CVE-2024-30041 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft heifimageextension | cpe microsoft&#58;heif&#95;image&#95;extension | CVE-2020-17101 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft mpeg2videoextension | cpe microsoft&#58;mpeg-2&#95;video&#95;extension | CVE-2021-38644 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft paint | cpe microsoft&#58;paint | CVE-2026-83844 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft rawimageextension | cpe microsoft&#58;raw&#95;image&#95;extension | CVE-2020-17078 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft teams | cpe microsoft&#58;teams | CVE-2023-4863 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft webmediaextensions | cpe microsoft&#58;web&#95;media&#95;extensions | CVE-2021-28465 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft webpimageextension | cpe microsoft&#58;webp&#95;image&#95;extension | CVE-2023-4863 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | microsoft windowsnotepad | cpe microsoft&#58;windows&#95;notepad | CVE-2026-20841 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |
| microsoft | power automate | cpe microsoft&#58;power&#95;automate&#95;for&#95;desktop | CVE-2025-21187 | none | 1 | 2026-12-21 | publishable from 2026-12-25 |

## Refused: key not in public data

None.

## Rejected files and items

None.

## Withdrawals in force

None.

# Vendor bulletins: proposed update

The facts are unchanged (version 2026.12.18.1, 66 facts).

A fact says the vendor names a release as fixing the CVE in the product; the quote is the page's sentence that names it. A statement is kept only when its CVE id and every release it names are on the page, its product is one of the source's, and its release reads in the product's version scheme.

## New

None.

## Changed

None.

## Withdrawn

None.

Pages: 68 saved, 0 read, 30 waiting for a reading, 38 name no CVE. Statements: 0 read, 66 facts (66 kept from pages waiting for a reading, 0 first affected releases left out), 0 not shipped.

## Not shipped

None.

## Pages waiting for a reading

- mikrotik.com/supportsec/cve-2023-47310/
- mikrotik.com/supportsec/cve-2024-27686/
- mikrotik.com/supportsec/cve-2024-54772/
- mikrotik.com/supportsec/cve-2024-54952/
- mikrotik.com/supportsec/cve-2025-10948/
- mikrotik.com/supportsec/cve-2025-42611/
- mikrotik.com/supportsec/cve-2025-6443/
- mikrotik.com/supportsec/cve-2025-6563/
- mikrotik.com/supportsec/cve-2026-52346/
- mikrotik.com/supportsec/cve-2026-84411/
- mikrotik.com/supportsec/cve-2026-88464/
- mikrotik.com/supportsec/cve-2026-89020/
- mikrotik.com/supportsec/cve-2026-89021/
- mikrotik.com/supportsec/cve-2026-98432/
- mikrotik.com/supportsec/september-2026-vulnerability/
- upgrade.mikrotik.com/routeros/6.49.22/CHANGELOG
- upgrade.mikrotik.com/routeros/6.49.23/CHANGELOG
- upgrade.mikrotik.com/routeros/6.49.24/CHANGELOG
- upgrade.mikrotik.com/routeros/7.20.1/CHANGELOG
- upgrade.mikrotik.com/routeros/7.23.6/CHANGELOG
- and 10 more


# Makers' advisory facts 2026.12.21.1

3096 facts of 224 CVEs.

Kept CVEs: the exploited lists' and 931 more with a public proof of concept that passes the quality rule (PoC-in-GitHub).

| Source | Advisories read | Not read | With an exploited CVE | Facts | Every version, no fix | Version unread | Held, not published |
|---|---|---|---|---|---|---|---|
| siemens-csaf | 898 | 0 | 95 | 1245 | 521 | 43 |  |
| cisa-csaf-ot | 3708 | 0 | 191 | 1106 | 381 | 173 |  |
| cisa-csaf-it | 121 | 0 | 7 | 38 | 0 | 6 |  |
| schneider-csaf | 299 | 0 | 15 | 110 | 27 | 28 |  |
| abb-csaf | 103 | 0 | 28 | 168 | 1 | 71 |  |
| sick-csaf | 78 | 0 | 14 | 9 | 5 | 26 |  |
| paloalto-csaf | 142 | 0 | 79 | 183 | 0 | 56 |  |
| trendmicro-csaf | 9 | 0 | 3 | 6 | 0 | 0 |  |
| hpe-bulletins | 1241 | 0 | 156 | 231 | 0 | 0 |  |

## New (3096)

| CVE | Product | Affected | Source | Advisory |
|---|---|---|---|---|
| CVE-2014-0160 | abb\|650 series | 1.3.0 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2014/icsa-14-126-01a.json |
| CVE-2022-29072 | abb\|800xa for ac 870p melody | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2024-11477 | abb\|800xa for ac 870p melody | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-0411 | abb\|800xa for ac 870p melody | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-11001 | abb\|800xa for ac 870p melody | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2022-29072 | abb\|800xa for symphony plus harmony | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2024-11477 | abb\|800xa for symphony plus harmony | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-0411 | abb\|800xa for symphony plus harmony | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-11001 | abb\|800xa for symphony plus harmony | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2022-29072 | abb\|800xa history | <= 7.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2024-11477 | abb\|800xa history | <= 7.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-0411 | abb\|800xa history | <= 7.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-11001 | abb\|800xa history | <= 7.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2016-8735 | abb\|ability™ apca model builder | 3.4 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4HZK00022&LanguageCode=en&DocumentPartId=1&Action=Launch |
| CVE-2025-24813 | abb\|ability™ apca model builder | 3.4 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4HZK00022&LanguageCode=en&DocumentPartId=1&Action=Launch |
| CVE-2026-98432 | abb\|ability™ optimax® | 6.4.x | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000117&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-98432 | abb\|ability™ optimax® | 6.5.x | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000117&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|ability™ optimax® | 6.4.1 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000118&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|ability™ optimax® | 6.5.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000118&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-123007 | abb\|ability™ optimax® | 6.4.x | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000128&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-123007 | abb\|ability™ optimax® | 6.5.x | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000128&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-123633 | abb\|ability™ optimax® | 6.4.x | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000128&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-123633 | abb\|ability™ optimax® | 6.5.x | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JXD000128&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-98432 | abb\|acf5000 ccus | 5.6.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141034R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-98432 | abb\|acf5000 ccus | 5.6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141034R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-109618 | abb\|acf5000 ccus | 5.6.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141033R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-109619 | abb\|acf5000 ccus | 5.6.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141033R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-98432 | abb\|acf5000 lcs | 5.6.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141034R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-98432 | abb\|acf5000 lcs | 5.6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141034R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-109618 | abb\|acf5000 lcs | 5.6.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141033R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-109619 | abb\|acf5000 lcs | 5.6.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=3KXG141033R4801&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|advanced batch management | 1.0 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JNO000550-1189&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|advanced batch management | 1.1 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JNO000550-1189&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|advanced batch management | 1.1b | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JNO000550-1189&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|advanced batch management | 1.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JNO000550-1189&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|advanced batch management | 1.2.1 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4JNO000550-1189&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2022-29072 | abb\|application change management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2024-11477 | abb\|application change management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-0411 | abb\|application change management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-11001 | abb\|application change management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-109618 | abb\|arc600a2323na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arc600a2323na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arc600a2324na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arc600a2324na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arc600a2325na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arc600a2325na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2024-6387 | abb\|arctic | >= 3.4.10, <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002427&LanguageCode=en&DocumentPartId=PDF&Action=Launch |
| CVE-2026-109618 | abb\|arg600a1220na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arg600a1220na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arg600a1230na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arg600a1230na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arg600a1240na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arg600a1240na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arg600a1260na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arg600a1260na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arg600a2622na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arg600a2622na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arg600a2625na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arg600a2625na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-22809 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002579&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-22809 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2025/icsa-25-105-08.json |
| CVE-2023-24329 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002579&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-24329 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2025/icsa-25-105-08.json |
| CVE-2023-25690 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002579&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-25690 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2025/icsa-25-105-08.json |
| CVE-2023-32233 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002579&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-32233 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2025/icsa-25-105-08.json |
| CVE-2023-35001 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002579&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-35001 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2025/icsa-25-105-08.json |
| CVE-2023-38408 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002579&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-38408 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2025/icsa-25-105-08.json |
| CVE-2023-48795 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA002579&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2023-48795 | abb\|arm600 | >= 4.1.2, <= 5.0.3 | cisa-csaf-ot | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/OT/white/2025/icsa-25-105-08.json |
| CVE-2026-109618 | abb\|arm600a2500na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600a2500na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600a2505na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600a2505na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600b2500na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600b2500na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600b2505na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600b2505na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600c2500na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600c2500na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600c2505na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600c2505na | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600sw1a1 | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600sw1a1 | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600sw2a3 | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600sw2a3 | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arm600sw3a3 | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arm600sw3a3 | <= 5.0.3 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arp600a2200na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arp600a2200na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arp600a2220na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arp600a2220na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arp600a2250na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arp600a2250na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arp600a2260na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arp600a2260na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arp600a2560na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arp600a2560na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arp600a2651na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arp600a2651na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3201na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3201na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3202na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3202na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3221na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3221na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3222na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3222na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3251na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3251na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3252na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3252na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3261na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3261na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109618 | abb\|arr600a3262na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2026-109619 | abb\|arr600a3262na | <= 3.4.13 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=2NGA003224&LanguageCode=en&DocumentPartId=pdf&Action=Launch |
| CVE-2022-29072 | abb\|batch management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2024-11477 | abb\|batch management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-0411 | abb\|batch management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2025-11001 | abb\|batch management | <= 6.2 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=7PAA023732&LanguageCode=en&DocumentPartId=&Action=Launch |
| CVE-2026-111497 | abb\|manufacturing execution system webui | 9.4.6 | abb-csaf | https://search.abb.com/library/Download.aspx?DocumentID=4HZK000023&LanguageCode=en&DocumentPartId=&Acti