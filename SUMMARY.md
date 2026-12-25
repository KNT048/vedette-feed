# Daily feed run 2026-12-25

Release **2026.12.25.1**: research.json, identity.json, advisories.json, openjdk.json, bulletins.json, cve-pack.json (carried with their signatures: openjdk.json, bulletins.json).

Submitted items: 34 released after review, 1 quarantined, 0 waiting for the next run, 0 only gained contributors.

Trust review (claude-sonnet-5-5): $0.0883 this run (29660 input and 2900 output tokens); $0.0883 of the day's cap $2.0000 spent in 35 calls.

## Quarantined this run

| Kind | Item | Page | Category | Reason |
|---|---|---|---|---|
| identity | `microsoft / outlook for windows → microsoft:outlook` |  | mismatch | `CVE-2007-0671 is an Excel vulnerability, and the new Outlook for Windows app is not the classic Outlook (microsoft:outlook) that the CPE refers to, so the mapping and example CVE do not plausibly matc…` |


# Research feed: proposed update

The feed is unchanged (version 2026.12.24.1).

A submission never removes or replaces a reviewed claim: a claim no submission repeats stays as it is, a repeated one can only gain contributors or the evidence of a newer CVE record. A claim leaves the feed only through a withdrawal in the maintainer's own files (maintainer/), which also keeps boxes from adding it back. Claims are listed by CVE, then product; a product with both affected and unaffected claims of the CVE is flagged (look at them together: no overlap is computed here, a receiving box judges a product's ranges together).

## Counts

| What | Count |
|---|---|
| Submission files read | 8 |
| Files rejected | 0 |
| Valid claims | 1363 |
| Claims rejected | 0 |
| Pages read | 0 |
| Pages that failed | 0 |
| Quotes already in the reviewed feed (not fetched again) | 8 |
| Quotes not found | 1312 |
| Distinct facts with a checked quote | 37 |
| New claims | 0 |
| Changed claims | 0 |
| Held back: needs a second box or the vendor's page | 0 |
| Held back: conflicts | 0 |
| Removed claims (withdrawn by the feed's maintainer) | 0 |
| Withdrawals read | 0 |
| Withdrawals rejected | 0 |
| Boxes held back by a withdrawal | 0 |
| CVE records that could not be read | 0 |

The CVE Program's CNA list read this run: 584 CNAs, sha256 3018772ef3f2cf6d02687d343d1a13fb25ed9865582e3e28d489b026e7f4feed.

## Held back: conflicts

None.

## New claims

None.

## Changed claims

None.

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
| CVE-2026-100210 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-100210 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-100210 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-100210 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-100211 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.0.17932.21056 | www.cve.org/CVERecord?id=CVE-2026-100211 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-102849 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102849 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-102850 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102850 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-102855 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102855 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-102857 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-102857 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-102858 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-102858 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-105597 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105597 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-105598 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105598 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-105716 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105716 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-105717 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105717 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-105718 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-105718 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-105718 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0.0 to before 16.0.10417.20228 | www.cve.org/CVERecord?id=CVE-2026-105718 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-105718 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-105718 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108426 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108426 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108428 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108428 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108430 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108430 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108430 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108430 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108430 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108430 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108431 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108431 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108431 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108431 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108431 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108431 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108432 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108432 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108432 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108432 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108432 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108432 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108439 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108439 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108439 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108439 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108439 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108439 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108440 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108440 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108440 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108440 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108440 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.114 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108440 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108441 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108441 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108441 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108441 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108441 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108441 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108442 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108442 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108442 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108442 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108442 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108442 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108443 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108443 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108443 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108443 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108443 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108443 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108444 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108444 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108444 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108444 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108444 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108444 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108446 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108446 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108446 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108446 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108446 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108446 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108447 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108447 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108449 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108449 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108449 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108449 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108449 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.114 to before 16.114.26101123 | www.cve.org/CVERecord?id=CVE-2026-108449 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108450 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108450 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-108451 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.20974 | www.cve.org/CVERecord?id=CVE-2026-108451 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109491 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109491 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109491 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109491 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109494 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109494 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109501 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109501 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109501 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109501 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109503 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109503 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109503 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109503 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109505 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109505 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109505 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-109505 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-109505 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.115 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-109505 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110043 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110043 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110047 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110047 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110047 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110047 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110048 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110048 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110048 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110048 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110048 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110048 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110050 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110050 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110050 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110050 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110050 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110050 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110054 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110054 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110054 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110054 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110055 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110055 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110055 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110055 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110055 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110055 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110058 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110058 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110059 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110059 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110060 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110060 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110062 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110062 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110062 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110062 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110062 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110062 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110067 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 1.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110067 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110067 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.0 to before 16.115.26110837 | www.cve.org/CVERecord?id=CVE-2026-110067 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |
| CVE-2026-110067 | cpe&#58;2.3&#58;a&#58;microsoft&#58;office | affected range 16.0.1 to before 16.0.14334.21048 | www.cve.org/CVERecord?id=CVE-2026-110067 | not in the CVE record&#39;s text | 2026/12/21/c-m7xg2nlvy7hah3u3ucfvqb-cb444715.json |

And 1212 more not shown (the summary keeps under 60000 bytes; the feed file's diff has every claim).

## Pages that failed

None.

## Rejected files and claims

None.

# Identity feed: proposed update

Version 2026.12.25.1, after none: 35 new and 0 removed mappings, 35 in all. Review every new mapping below before signing.

An item is published only after its first stored day ended 72 hours before the run, and only when a CVE it carries names its product key in the public data (the CISA KEV catalogue, the CVE record, or NVD). A submission never removes or replaces a published mapping; a mapping leaves the feed only through a withdrawal in the maintainer's own identity files. Contributors are informational.

## Counts

| What | Count |
|---|---|
| Files read | 6 |
| Files rejected | 0 |
| Valid items | 86 |
| Items rejected | 0 |
| New mappings | 35 |
| Removed mappings (withdrawn) | 0 |
| Conflicts | 1 |
| Pending: hold | 2 |
| Pending: public data not read | 0 |
| Refused: key not in public data | 0 |
| Withdrawals read | 0 |
| Withdrawals rejected | 0 |
| Verdicts from the known-keys file | 2 |
| New verdicts | 35 |
| CVE records fetched | 33 |
| NVD requests | 22 |

## New mappings

Each line is a mapping boxes will use without asking their own model. Note: the mapping of the same name this run removed, if any.

| Publisher | Name | Maps to | CVE | Found in | Contributors | First stored | Note |
|---|---|---|---|---|---|---|---|
| aomei international network | aomei backupper | cpe aomei&#58;backupper | CVE-2026-12780 | record | 1 | 2026-12-21 |  |
| aomei international network | aomei partition assistant | cpe aomei&#58;partition&#95;assistant | CVE-2026-12778 | record | 1 | 2026-12-21 |  |
| apple | icloud | cpe apple&#58;icloud | CVE-2019-8506 | nvd | 1 | 2026-12-21 |  |
| canonical group | ubuntu | cpe canonical&#58;ubuntu&#95;linux | CVE-2010-0840 | nvd | 1 | 2026-12-21 |  |
| cpuid | cpuid cpu z | cpe cpuid&#58;cpu-z | CVE-2025-65264 | nvd | 1 | 2026-12-21 |  |
| dbeaver | dbeaver | record dbeaver&#58;dbeaver | CVE-2026-59824 | record | 1 | 2026-12-21 |  |
| flexense computing systems | sysgauge | cpe flexense&#58;sysgauge | CVE-2020-36930 | nvd | 1 | 2026-12-21 |  |
| github | github cli | cpe github&#58;cli | CVE-2024-52308 | record | 1 | 2026-12-21 |  |
| grafana labs | alloy | record grafana&#58;alloy | CVE-2026-75889 | record | 1 | 2026-12-21 |  |
| intel | intel graphics software | cpe intel&#58;graphics&#95;software | CVE-2025-32092 | nvd | 1 | 2026-12-21 |  |
| intel | intel graphics software drivers | cpe intel&#58;graphics&#95;software | CVE-2025-32092 | nvd | 1 | 2026-12-21 |  |
| microsoft | copilot | cpe microsoft&#58;copilot | CVE-2026-24301 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft 365 | cpe microsoft&#58;microsoft&#95;365 | CVE-2026-44817 | nvd | 1 | 2026-12-21 |  |
| microsoft | microsoft bingsearch | cpe microsoft&#58;bing&#95;search | CVE-2026-58595 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft heifimageextension | cpe microsoft&#58;heif&#95;image&#95;extension | CVE-2025-62821 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft paint | cpe microsoft&#58;paint | CVE-2026-83844 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft power bi desktop | cpe microsoft&#58;power&#95;bi | CVE-2026-26133 | nvd | 1 | 2026-12-21 |  |
| microsoft | microsoft powerbi desktop | cpe microsoft&#58;power&#95;bi | CVE-2026-26133 | nvd | 1 | 2026-12-21 |  |
| microsoft | microsoft rawimageextension | cpe microsoft&#58;raw&#95;image&#95;extension | CVE-2026-69649 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft teams | cpe microsoft&#58;teams | CVE-2023-4863 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft visio | cpe microsoft&#58;visio | CVE-2007-0671 | nvd | 1 | 2026-12-21 |  |
| microsoft | microsoft webmediaextensions | cpe microsoft&#58;web&#95;media&#95;extensions | CVE-2026-81352 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft webpimageextension | cpe microsoft&#58;webp&#95;image&#95;extension | CVE-2023-4863 | nvd | 2 | 2026-12-21 |  |
| microsoft | microsoft windowsnotepad | cpe microsoft&#58;windows&#95;notepad | CVE-2026-20841 | nvd | 2 | 2026-12-21 |  |
| microsoft | outlook for windows | cpe microsoft&#58;outlook | CVE-2007-0671 | nvd | 2 | 2026-12-21 |  |
| microsoft | power automate | cpe microsoft&#58;power&#95;automate&#95;for&#95;desktop | CVE-2025-21187 | nvd | 1 | 2026-12-21 |  |
| microsoft | power automate for desktop | cpe microsoft&#58;power&#95;automate&#95;for&#95;desktop | CVE-2026-40374 | nvd | 1 | 2026-12-21 |  |
| microsoft | windows subsystem for linux | cpe microsoft&#58;windows&#95;subsystem&#95;for&#95;linux | CVE-2026-57968 | nvd | 2 | 2026-12-21 |  |
| minitool software | minitool partition wizard | cpe minitool&#58;partition&#95;wizard | CVE-2026-15475 | record | 1 | 2026-12-21 |  |
| tonec | internet download manager | cpe tonec&#58;internet&#95;download&#95;manager | CVE-2026-90493 | record | 1 | 2026-12-21 |  |
| vs revo group | revo uninstaller pro | cpe vs&#95;revo&#58;revouninstaller | CVE-2026-12193 | record | 1 | 2026-12-21 |  |
| watchguard technologies | watchguard system manager | record watchguard&#58;systemmanager | CVE-2026-129093 | record | 1 | 2026-12-21 |  |
| whatsapp | whatsapp | cpe whatsapp&#58;whatsapp | CVE-2019-3568 | nvd | 1 | 2026-12-21 |  |
| zoom communications | zoom workplace | cpe zoom&#58;workplace | CVE-2026-30904 | nvd | 1 | 2026-12-21 |  |
| zuler technology | deskin | record zuler&#58;deskin | CVE-2026-11318 | record | 1 | 2026-12-21 |  |

## Removed mappings (withdrawn)

None.

## Conflicts

One publisher and name mapped to more than one product. A published mapping is kept and its challengers are listed; with none published, nothing is published until the maintainer withdraws the wrong sides.

| Publisher | Name | Side | Maps to | CVE | Found in | Contributors | First stored |
|---|---|---|---|---|---|---|---|
| microsoft | microsoft mpeg2videoextension | held: no side published | cpe microsoft&#58;mpeg-2&#95;video&#95;extension | CVE-2021-38644 | nvd | 1 | 2026-12-21 |
| microsoft | microsoft mpeg2videoextension | held: no side published | record microsoft&#58;mpeg2videoextension | CVE-2026-70343 | record | 1 | 2026-12-21 |

## Pending: public data not read

None.

## Pending: hold

| Publisher | Name | Maps to | CVE | Found in | Contributors | First stored | Note |
|---|---|---|---|---|---|---|---|
| kakao | kakaotalk | cpe kakaocorp&#58;kakaotalk | CVE-2019-9132 | none | 1 | 2026-12-22 | publishable from 2026-12-26 |
| microsoft | photos | cpe microsoft&#58;photos | CVE-2022-30168 | none | 1 | 2026-12-22 | publishable from 2026-12-26 |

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


# Makers' advisory facts 2026.12.25.1

Replaces 2026.12.24.1: 74 new facts, 74 withdrawn.

3096 facts of 224 CVEs.

Kept CVEs: the exploited lists' and 931 more with a public proof of concept that passes the quality rule (PoC-in-GitHub).

| Source | Advisories read | Not read | With an exploited CVE | Facts | Every version, no fix | Version unread | Held, not published |
|---|---|---|---|---|---|---|---|
| siemens-csaf | 898 | 0 | 95 | 1245 | 521 | 43 |  |
| cisa-csaf-ot | 3708 | 0 | 191 | 1106 | 381 | 173 |  |
| cisa-csaf-it | 121 | 0 | 7 | 38 | 0 | 6 |  |
| schneider-csaf | 300 | 0 | 16 | 110 | 30 | 28 |  |
| abb-csaf | 105 | 0 | 29 | 168 | 1 | 113 |  |
| sick-csaf | 78 | 0 | 14 | 9 | 5 | 26 |  |
| paloalto-csaf | 142 | 0 | 79 | 183 | 0 | 56 |  |
| trendmicro-csaf | 10 | 0 | 3 | 6 | 0 | 0 |  |
| hpe-bulletins | 1246 | 0 | 156 | 231 | 0 | 0 |  |

## New (74)

| CVE | Product | Affected | Source | Advisory |
|---|---|---|---|---|
| CVE-2026-114938 | paloalto\|idira - privilege threat analytics | >= 14.6.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-114938.json |
| CVE-2026-114938 | paloalto\|idira - privilege threat analytics | >= 15.0.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-114938.json |
| CVE-2026-114938 | paloalto\|idira - privilege threat analytics | >= 15.2.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-114938.json |
| CVE-2024-2961 | paloalto\|pan-os | < 10.2.15 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2024-2961 | paloalto\|pan-os | < 11.1.11 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2024-2961 | paloalto\|pan-os | < 11.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2025-49844 | paloalto\|pan-os | < 11.1.14 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2025-49844 | paloalto\|pan-os | < 11.2.11 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2025-49844 | paloalto\|pan-os | < 12.1.5 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 10.2.18-h16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 11.1.16-h8 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 11.2.16-h4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 12.1.11-h1 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 12.2.4-h5 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-31431 | paloalto\|pan-os | < 11.1.17 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-31431 | paloalto\|pan-os | < 11.2.15 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-31431 | paloalto\|pan-os | < 12.1.8 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-43284 | paloalto\|pan-os | < 11.2.15 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-43284 | paloalto\|pan-os | < 12.1.8 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-43284 | paloalto\|pan-os | < 12.2.2 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.18 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.6 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.18 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.6 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 10.2.7-h39 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 11.1.4-h38 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 11.2.4-h23 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 12.1.4-h13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 12.2.4-h1 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-111497 | paloalto\|pan-os | >= 11.2.4-h23 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |
| CVE-2026-111497 | paloalto\|pan-os | >= 12.1.4-h13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |
| CVE-2026-111497 | paloalto\|pan-os | >= 12.2.4-h1 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |
| CVE-2026-123633 | paloalto\|pan-os | >= 12.2.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-123633.json |
| CVE-2026-0342 | paloalto\|prisma access | >= 10.2.10-h46 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|prisma access | >= 11.2.7-h26 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|prisma access | >= 12.1.10-h7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-125350 | paloalto\|prisma browser | < 157.19.5.51 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0016.json |
| CVE-2026-111497 | paloalto\|prisma cloud - application security transporter | >= 0.2.9 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |

## Withdrawn (74)

| CVE | Product | Affected | Source | Advisory |
|---|---|---|---|---|
| CVE-2026-114938 | paloalto\|idira - privilege threat analytics | >= 14.6.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-114938.json |
| CVE-2026-114938 | paloalto\|idira - privilege threat analytics | >= 15.0.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-114938.json |
| CVE-2026-114938 | paloalto\|idira - privilege threat analytics | >= 15.2.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-114938.json |
| CVE-2024-2961 | paloalto\|pan-os | < 10.2.15 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2024-2961 | paloalto\|pan-os | < 11.1.11 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2024-2961 | paloalto\|pan-os | < 11.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2025-49844 | paloalto\|pan-os | < 11.1.14 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2025-49844 | paloalto\|pan-os | < 11.2.11 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2025-49844 | paloalto\|pan-os | < 12.1.5 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 10.2.18-h16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 11.1.16-h8 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 11.2.16-h4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 12.1.11-h1 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|pan-os | >= 12.2.4-h5 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-31431 | paloalto\|pan-os | < 11.1.17 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-31431 | paloalto\|pan-os | < 11.2.15 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-31431 | paloalto\|pan-os | < 12.1.8 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-43284 | paloalto\|pan-os | < 11.2.15 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-43284 | paloalto\|pan-os | < 12.1.8 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-43284 | paloalto\|pan-os | < 12.2.2 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.18 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 10.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.6 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 11.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-46300 | paloalto\|pan-os | < 12.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0015.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.18 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 10.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.6 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.16 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 11.2.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.1.10 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.1.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.1.7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-98432 | paloalto\|pan-os | < 12.2.4 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0005.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 10.2.7-h39 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 11.1.4-h38 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 11.2.4-h23 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 12.1.4-h13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-109618 | paloalto\|pan-os | >= 12.2.4-h1 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-109618.json |
| CVE-2026-111497 | paloalto\|pan-os | >= 11.2.4-h23 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |
| CVE-2026-111497 | paloalto\|pan-os | >= 12.1.4-h13 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |
| CVE-2026-111497 | paloalto\|pan-os | >= 12.2.4-h1 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |
| CVE-2026-123633 | paloalto\|pan-os | >= 12.2.0 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-123633.json |
| CVE-2026-0342 | paloalto\|prisma access | >= 10.2.10-h46 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|prisma access | >= 11.2.7-h26 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-0342 | paloalto\|prisma access | >= 12.1.10-h7 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-0342.json |
| CVE-2026-125350 | paloalto\|prisma browser | < 157.19.5.51 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/pan-sa-2026-0016.json |
| CVE-2026-111497 | paloalto\|prisma cloud - application security transporter | >= 0.2.9 | paloalto-csaf | https://security.paloaltonetworks.com/.well-known/csaf/2026/cve-2026-111497.json |


