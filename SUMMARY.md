# Daily feed run 2026-12-31

Release **2026.12.31.1**: research.json, advisories.json, identity.json, openjdk.json, bulletins.json, channel-builds.json, cve-readings.json, names.json, cve-pack.json (carried with their signatures: identity.json, openjdk.json, bulletins.json, channel-builds.json).

Submitted items: 0 released after review, 0 quarantined, 0 waiting for the next run, 0 only gained contributors.

Trust review (claude-sonnet-5-5): $0.0000 this run (0 input and 0 output tokens); $0.0000 of the day's cap $2.0000 spent in 0 calls.

- CVE readings: CVE records read 2026-12-31 2778 readings, version 2026.12.31.1 (2779 before). 13637 records listed, 4476 answers in the ledger, 23 read this run, 0 left for a later run.
- Program names: Program names - packages of the index: 19143; reached by a box's own names: 2634; no product like them: 8757 - answered before: 7181; asked now: 150; left: 220 - the ledger: 331 the product, 640 of its family, 5866 none, 764 unsure, 0 refused, 0 unchecked - published hashes: 1524; offered to the ide…


# Research feed: proposed update

Version 2026.12.31.1, after 2026.12.30.1: 9 new, 0 changed and 0 removed claims, 65 in all.

A submission never removes or replaces a reviewed claim: a claim no submission repeats stays as it is, a repeated one can only gain contributors or the evidence of a newer CVE record. A claim leaves the feed only through a withdrawal in the maintainer's own files (maintainer/), which also keeps boxes from adding it back, or when the rules every claim must pass became stricter and its quote no longer carries its versions. Claims are listed by CVE, then product; a product with both affected and unaffected claims of the CVE is flagged (look at them together: no overlap is computed here, a receiving box judges a product's ranges together).

## Counts

| What | Count |
|---|---|
| Submission files read | 12 |
| Files rejected | 0 |
| Valid claims | 1437 |
| Claims rejected | 41 |
| Pages read | 19 |
| Pages that failed | 0 |
| Quotes already in the reviewed feed (not fetched again) | 25 |
| Quotes not found | 1313 |
| Distinct facts with a checked quote | 82 |
| New claims | 9 |
| Changed claims | 0 |
| Held back: needs a second box or the vendor's page | 17 |
| Held back: conflicts | 0 |
| Removed claims (withdrawn by the feed's maintainer) | 0 |
| Removed claims (the quote does not carry the versions, by today's rules) | 0 |
| Withdrawals read | 12 |
| Withdrawals rejected | 0 |
| Boxes held back by a withdrawal | 0 |
| CVE records that could not be read | 0 |

The CVE Program's CNA list read this run: 584 CNAs, sha256 3018772ef3f2cf6d02687d343d1a13fb25ed9865582e3e28d489b026e7f4feed.

## Held back: conflicts

None.

## New claims

Open a sample of the pages, and every page on a domain you do not recognise: the quote must be there and state the claim for the product. By CVE, then product: the unaffected claims and the defaults first within a product, then the claims whose page does not name the CVE. Sent: the first and last day the copies arrived, and whether two boxes sent identical copies (the same page, quote, model and research day), which may be one sender under two ids.

| CVE | Product | Both statuses | Scheme | Claim | Contributors | Sent | Page | Names the CVE | Accepted by | Quote |
|---|---|---|---|---|---|---|---|---|---|---|
| CVE-2022-34169 | cpe&#58;2.3&#58;a&#58;oracle&#58;jre | - | java/1 | affected range 11.0.0 to 11.0.15.1 | 1 | - | www.oracle.com/security-alerts/cpujul2022.html | yes | a checked quote | Oracle Java SE&#58; 7u343, 8u333, 11.0.15.1, 17.0.3.1, 18.0.1.1&#59; Oracle GraalVM Enterprise Edition&#58; 20.3.6, 21.3.2, 22.1.0 |
| CVE-2022-34169 | cpe&#58;2.3&#58;a&#58;oracle&#58;jre | - | java/1 | affected range 17.0.0 to 17.0.3.1 | 1 | - | www.oracle.com/security-alerts/cpujul2022.html | yes | a checked quote | Oracle Java SE&#58; 7u343, 8u333, 11.0.15.1, 17.0.3.1, 18.0.1.1&#59; Oracle GraalVM Enterprise Edition&#58; 20.3.6, 21.3.2, 22.1.0 |
| CVE-2022-34169 | cpe&#58;2.3&#58;a&#58;oracle&#58;jre | - | java/1 | affected range 18.0.0 to 18.0.1.1 | 1 | - | www.oracle.com/security-alerts/cpujul2022.html | yes | a checked quote | Oracle Java SE&#58; 7u343, 8u333, 11.0.15.1, 17.0.3.1, 18.0.1.1&#59; Oracle GraalVM Enterprise Edition&#58; 20.3.6, 21.3.2, 22.1.0 |
| CVE-2022-34169 | cpe&#58;2.3&#58;a&#58;oracle&#58;jre | - | java/1 | affected range 7 to 1.7.0&#95;343 | 1 | - | www.oracle.com/security-alerts/cpujul2022.html | yes | a checked quote | Oracle Java SE&#58; 7u343, 8u333, 11.0.15.1, 17.0.3.1, 18.0.1.1&#59; Oracle GraalVM Enterprise Edition&#58; 20.3.6, 21.3.2, 22.1.0 |
| CVE-2022-34169 | cpe&#58;2.3&#58;a&#58;oracle&#58;jre | - | java/1 | affected range 8 to 1.8.0&#95;333 | 1 | - | www.oracle.com/security-alerts/cpujul2022.html | yes | a checked quote | Oracle Java SE&#58; 7u343, 8u333, 11.0.15.1, 17.0.3.1, 18.0.1.1&#59; Oracle GraalVM Enterprise Edition&#58; 20.3.6, 21.3.2, 22.1.0 |
| CVE-2026-111480 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | - | dotted/1 | affected range 0 to before 8.24.0 | 1 | - | curl.se/docs/CVE-2026-111480.html | yes | a checked quote | A - Upgrade curl to version 8.24.0 |
| CVE-2026-111480 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | - | dotted/1 | affected range 8.7.0 to 8.23.0 | 1 | - | curl.se/docs/CVE-2026-111480.html | yes | a checked quote | Affected versions&#58; curl 8.7.0 to and including 8.23.0 |
| CVE-2026-111950 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 8.12.0 to 8.23.0 | 1 | - | curl.se/docs/CVE-2026-111950.html | yes | a checked quote | Affected versions&#58; curl 8.12.0 to and including 8.23.0 |
| CVE-2026-111953 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 8.18.0 to 8.23.0 | 1 | - | curl.se/docs/CVE-2026-111953.html | yes | a checked quote | Affected versions&#58; curl 8.18.0 to and including 8.23.0 |

## Changed claims

None.

## Removed claims

None.

## Withdrawals

Every withdrawal in the maintainer's own files and what it did this run. A withdrawal stays in force while its file is there; the maintainer publishes the fact again by deleting the withdrawal.

| CVE | Product | Claim | Withdrawn on | Reason | Result | Withdrawal |
|---|---|---|---|---|---|---|
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 0 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 1 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 2 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 3 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 4 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 5 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 6 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 7 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 8 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 9 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 10 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | in force, matched nothing this run | maintainer/2026-12-29-curl-branch-fixes.json, 11 |

## Held back: needs a second box or the vendor's page

Unaffected ranges with fewer than two boxes on pages the CVE record references and no checked quote on the vendor's own page naming the CVE, and defaults with no checked quote on the vendor's own page: these wait for another box or the vendor's page.

| CVE | Product | Both statuses | Scheme | Claim | Contributors | Sent | Page | Names the CVE | Accepted by | Quote |
|---|---|---|---|---|---|---|---|---|---|---|
| CVE-2026-111481 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111481.html | yes | held | Not affected versions&#58; curl &#60; 8.7.0 and &#62;= 8.24.0 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111482.html | yes | held | Not affected versions&#58; curl &#60; 7.69.0 and &#62;= 8.24.0 |
| CVE-2026-111483 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected default | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111483.html | yes | held | Not affected versions&#58; curl &#60; 8.23.0 and &#62;= 8.24.0 |
| CVE-2026-111484 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111484.html | yes | held | Not affected versions&#58; curl &#60; 8.17.0 and &#62;= 8.24.0 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111878.html | yes | held | Not affected versions&#58; curl &#60; 8.14.0 and &#62;= 8.24.0 |
| CVE-2026-111950 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111950.html | yes | held | Not affected versions&#58; curl &#60; 8.12.0 and &#62;= 8.24.0 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111951.html | yes | held | Not affected versions&#58; curl &#60; 7.61.1 and &#62;= 8.24.0 |
| CVE-2026-111952 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111952.html | yes | held | Not affected versions&#58; curl &#60; 8.14.0 and &#62;= 8.24.0 |
| CVE-2026-111953 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111953.html | yes | held | Not affected versions&#58; curl &#60; 8.18.0 and &#62;= 8.24.0 |
| CVE-2026-111954 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111954.html | yes | held | Not affected versions&#58; curl &#60; 8.7.0 and &#62;= 8.24.0 |
| CVE-2026-115528 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-115528.html | yes | held | Not affected versions&#58; curl &#60; 7.21.5 and &#62;= 8.24.0 |
| CVE-2026-115529 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-115529.html | yes | held | Not affected versions&#58; curl &#60; 8.23.0 and &#62;= 8.24.0 |
| CVE-2026-124332 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124332.html | yes | held | Not affected versions&#58; libcurl &#60; 7.62.0 and libcurl &#62;= 8.24.0 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124334.html | yes | held | Not affected versions&#58; curl &#60; 7.16.1 and &#62;= 8.24.0 |
| CVE-2026-124335 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124335.html | yes | held | Not affected versions&#58; curl &#60; 8.13.0 and &#62;= 8.24.0 |
| CVE-2026-125700 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-125700.html | yes | held | Not affected versions&#58; curl &#60; 8.3.0 and &#62;= 8.24.0 |
| CVE-2026-125701 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-125701.html | yes | held | Not affected versions&#58; curl &#60; 8.21.0 and &#62;= 8.24.0 |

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

And 1213 more not shown (the summary keeps under 60000 bytes; the feed file's diff has every claim).

## Pages that failed

None.

## Rejected files and claims

| File | Claim | Reason |
|---|---|---|
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 1 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 2 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 3 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 7 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 8 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 9 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 11 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 12 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 13 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 19 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 21 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 22 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 23 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 26 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 27 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 28 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 31 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 32 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 33 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 37 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 38 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 39 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 41 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 45 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 46 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 47 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 50 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 51 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 52 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 57 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 58 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 59 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 61 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 62 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 63 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 67 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 68 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 69 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 72 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 73 | bounds&#58; not named by the quote |
| 2026/12/26/c-73oaru36eonve4aiu5ss2y-ee9b35fa.json | 74 | bounds&#58; not named by the quote |


# Identity feed: proposed update

The identity feed is unchanged (version 2026.12.30.1).

An item is published only after its first stored day ended 72 hours before the run, and only when a CVE it carries names its product key in the public data (the CISA KEV catalogue, the CVE record, or NVD). A submission never removes or replaces a published mapping; a mapping leaves the feed only through a withdrawal in the maintainer's own identity files. Contributors are informational.

## Counts

| What | Count |
|---|---|
| Files read | 11 |
| Files rejected | 0 |
| Valid items | 166 |
| Items rejected | 0 |
| New mappings | 0 |
| Removed mappings (withdrawn) | 0 |
| Conflicts | 3 |
| Pending: hold | 29 |
| Pending: public data not read | 0 |
| Refused: key not in public data | 0 |
| Withdrawals read | 0 |
| Withdrawals rejected | 0 |
| Verdicts from the known-keys file | 5 |
| New verdicts | 0 |
| CVE records fetched | 0 |
| NVD requests | 0 |

## New mappings

None.

## Removed mappings (withdrawn)

None.

## Conflicts

One publisher and name mapped to more than one product. A published mapping is kept and its challengers are listed; with none published, nothing is published until the maintainer withdraws the wrong sides.

| Publisher | Name | Side | Maps to | CVE | Found in | Contributors | First stored |
|---|---|---|---|---|---|---|---|
| microsoft | microsoft 365 | published, kept | cpe microsoft&#58;microsoft&#95;365 | CVE-2026-44817 | none | 1 | 2026-12-21 |
| microsoft | microsoft 365 | challenger, not published | cpe microsoft&#58;365&#95;apps | CVE-2021-38646 | nvd | 1 | 2026-12-26 |
| microsoft | microsoft mpeg2videoextension | held: no side published | cpe microsoft&#58;mpeg-2&#95;video&#95;extension | CVE-2021-38644 | nvd | 2 | 2026-12-21 |
| microsoft | microsoft mpeg2videoextension | held: no side published | record microsoft&#58;mpeg2videoextension | CVE-2026-70343 | record | 1 | 2026-12-21 |
| microsoft | outlook for windows | held: no side published | cpe microsoft&#58;outlook | CVE-2007-0671 | nvd | 2 | 2026-12-21 |
| microsoft | outlook for windows | held: no side published | record microsoft&#58;outlookforwindows | CVE-2024-20670 | record | 1 | 2026-12-26 |

## Pending: public data not read

None.

## Pending: hold

| Publisher | Name | Maps to | CVE | Found in | Contributors | First stored | Note |
|---|---|---|---|---|---|---|---|
| actualbudget | actual budget | cpe actualbudget&#58;actual | CVE-2026-3089 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| amazon | aws vpn client | cpe amazon&#58;aws&#95;client&#95;vpn | CVE-2022-25165 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| asc | asc timetables | record ascappliedsoftwareconsultants&#58;asctimetables | CVE-2020-37109 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| azeus | convene | cpe convene&#58;azeus&#95;convene&#95;board&#95;management&#95;portal | CVE-2026-124498 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| bluemail | bluemail | cpe blixhq&#58;bluemail | CVE-2019-12367 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| daskeyboard | das keyboard q | cpe daskeyboard&#58;das&#95;q&#95;software | CVE-2019-14551 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| dbeaver | dbeaver | cpe dbeaver&#58;dbeaver | CVE-2021-3836 | none | 1 | 2026-12-28 | publishable from 2027-01-01 |
| gom | gom player | cpe gomlab&#58;gom&#95;player | CVE-2017-5881 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| gptload | gpt load | record tbphp&#58;gptload | CVE-2026-108754 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| grafana labs | alloy | cpe grafana&#58;alloy | CVE-2024-8975 | none | 1 | 2026-12-28 | publishable from 2027-01-01 |
| insomnia | insomnia | record kong&#58;insomnia | CVE-2025-1087 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| intel | intel wireless bluetooth | record intel&#58;wirelessbluetooth | CVE-2020-12321 | none | 1 | 2026-12-30 | publishable from 2027-01-03 |
| intel | presentmon console | cpe intel&#58;gametechdev&#95;presentmon | CVE-2022-26086 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| kameleo | kameleo app | cpe kameleo&#58;kameleo | CVE-2026-116280 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| lobsterai | lobsterai | cpe netease-youdao&#58;lobsterai | CVE-2026-18995 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| microsoft | malicious software removal tool | cpe microsoft&#58;windows&#95;malicious&#95;software&#95;removal&#95;tool | CVE-2020-0733 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| microsoft | microsoft web deploy | cpe microsoft&#58;web&#95;deploy&#95;4.0 | CVE-2025-53772 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| microsoft | process monitor | cpe microsoft&#58;sysinternals&#95;process&#95;monitor | CVE-2026-105729 | none | 1 | 2026-12-31 | publishable from 2027-01-04 |
| microsoft | sysmon | cpe microsoft&#58;windows&#95;sysmon | CVE-2022-41120 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| miller | miller | cpe johnkerl&#58;miller | CVE-2020-15167 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| piriform | ccleaner | record piriform&#58;ccleaner | CVE-2017-20201 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| royalapps | royal ts | cpe royalapps&#58;royal&#95;ts | CVE-2020-13872 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| smartdraw | smartdraw | cpe smartdraw&#58;smartdraw&#95;2020 | CVE-2020-13386 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| spacemesh | spacemesh | cpe spacemeshos&#58;go-spacemesh | CVE-2024-34360 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| steelseries | steelseries gg | cpe steelseries&#58;gg | CVE-2023-31461 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| sysinternals | sysinternals suite | record microsoft&#58;sysinternalssuite | CVE-2023-29353 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| vivaldi | vivaldi | cpe vivaldi&#58;vivaldi&#95;installer&#95;for&#95;windows | CVE-2017-2156 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| voidtools | everything | cpe voidtools&#58;everything | CVE-2020-24567 | none | 1 | 2026-12-29 | publishable from 2027-01-02 |
| zoom communications | zoom workplace | cpe zoom&#58;workplace&#95;desktop | CVE-2024-27238 | none | 1 | 2026-12-28 | publishable from 2027-01-01 |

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


# Makers' advisory facts 2026.12.31.1

Replaces 2026.12.30.1: 22 new facts, 12 withdrawn.

3114 facts of 226 CVEs.

Kept CVEs: the exploited lists' and 938 more with a public proof of concept that passes the quality rule (PoC-in-GitHub).

| Source | Advisories read | Not read | With an exploited CVE | Facts | Every version, no fix | Version unread | Held, not published |
|---|---|---|---|---|---|---|---|
| siemens-csaf | 900 | 0 | 95 | 1255 | 519 | 43 |  |
| cisa-csaf-ot | 3708 | 0 | 190 | 1112 | 382 | 173 |  |
| cisa-csaf-it | 122 | 0 | 8 | 40 | 0 | 6 |  |
| schneider-csaf | 300 | 0 | 16 | 110 | 30 | 28 |  |
| abb-csaf | 105 | 0 | 29 | 168 | 1 | 113 |  |
| sick-csaf | 78 | 0 | 14 | 9 | 5 | 26 |  |
| paloalto-csaf | 142 | 0 | 79 | 183 | 0 | 56 |  |
| trendmicro-csaf | 10 | 0 | 3 | 6 | 0 | 0 |  |
| hpe-bulletins | 1246 | 0 | 156 | 231 | 0 | 0 |  |

## New (22)

| CVE | Product | Affected | Source | Advisory |
|---|---|---|---|---|
| CVE-2026-155261 | rocket\|terminal emulator web edition | >= 10, < 10.3.1.5 | cisa-csaf-it | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/IT/white/2026/va-26-351-01.json |
| CVE-2026-155261 | rocket\|web deployment manager | >= 10, < 10.3.1.5 | cisa-csaf-it | https://raw.githubusercontent.com/cisagov/CSAF/develop/csaf_files/IT/white/2026/va-26-351-01.json |
| CVE-2026-109618 | siemens\|blueplanet 360 nx3 m6 wm od iisx | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|blueplanet 360 nx3 m6 wm od iisx | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|blueplanet 360 nx3 m6 wm od iisx - s | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|blueplanet 360 nx3 m6 wm od iisx - s | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|energy engage | < 8.1.34 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|energy engage | < 8.1.34 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|local monitoring bt-monitoring-vm | < 20261103 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|local monitoring bt-monitoring-vm | < 20261103 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-53361 | siemens\|simatic s7-1500 cpu 1518-4 pn/dp mfp | >= 3.1.7 | cisa-csaf-ot | https://cert-portal.siemens.com/productcert/csaf/ssa-457936.json |
| CVE-2026-53361 | siemens\|simatic s7-1500 cpu 1518-4 pn/dp mfp | >= 3.1.7 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-457936.html |
| CVE-2026-53361 | siemens\|simatic s7-1500 cpu 1518f-4 pn/dp mfp | >= 3.1.7 | cisa-csaf-ot | https://cert-portal.siemens.com/productcert/csaf/ssa-457936.json |
| CVE-2026-53361 | siemens\|simatic s7-1500 cpu 1518f-4 pn/dp mfp | >= 3.1.7 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-457936.html |
| CVE-2026-53361 | siemens\|siplus s7-1500 cpu 1518-4 pn/dp mfp | >= 3.1.7 | cisa-csaf-ot | https://cert-portal.siemens.com/productcert/csaf/ssa-457936.json |
| CVE-2026-53361 | siemens\|siplus s7-1500 cpu 1518-4 pn/dp mfp | >= 3.1.7 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-457936.html |
| CVE-2026-109618 | siemens\|spectrum power tg | < 8.5.12 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|spectrum power tg | < 8.5.12 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|wtv676-hb6035 firmware | < 6.9.22.3.4 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|wtv676-hb6035 firmware | < 6.9.22.3.4 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|wtv776-hb6035 firmware | < 7.0.22.3.5 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|wtv776-hb6035 firmware | < 7.0.22.3.5 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |

## Withdrawn (12)

| CVE | Product | Affected | Source | Advisory |
|---|---|---|---|---|
| CVE-2026-109618 | siemens\|blueplanet 360 nx3 m6 wm od iisx | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|blueplanet 360 nx3 m6 wm od iisx | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|blueplanet 360 nx3 m6 wm od iisx - s | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|blueplanet 360 nx3 m6 wm od iisx - s | < 2.001 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|energy engage | < 8.1.34 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|energy engage | < 8.1.34 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|local monitoring bt-monitoring-vm | < 20261103 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|local monitoring bt-monitoring-vm | < 20261103 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|spectrum power tg | < 8.5.12 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|spectrum power tg | < 8.5.12 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109618 | siemens\|wtv676-hb6035 firmware | < 6.9.22.3.4 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |
| CVE-2026-109619 | siemens\|wtv676-hb6035 firmware | < 6.9.22.3.4 | siemens-csaf | https://cert-portal.siemens.com/productcert/html/ssa-166980.html |


