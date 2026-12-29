# Daily feed run 2026-12-29

Release **2026.12.29.1**: research.json, identity.json, openjdk.json, bulletins.json, advisories.json, cve-pack.json (carried with their signatures: openjdk.json, bulletins.json, advisories.json).

Submitted items: 1 released after review, 0 quarantined, 0 waiting for the next run, 14 only gained contributors.

Trust review (claude-sonnet-5-5): $0.0033 this run (1281 input and 78 output tokens); $0.0033 of the day's cap $2.0000 spent in 1 calls.


# Research feed: proposed update

Version 2026.12.29.1, after 2026.12.28.1: 17 new, 14 changed and 12 removed claims, 72 in all.

A submission never removes or replaces a reviewed claim: a claim no submission repeats stays as it is, a repeated one can only gain contributors or the evidence of a newer CVE record. A claim leaves the feed only through a withdrawal in the maintainer's own files (maintainer/), which also keeps boxes from adding it back. Claims are listed by CVE, then product; a product with both affected and unaffected claims of the CVE is flagged (look at them together: no overlap is computed here, a receiving box judges a product's ranges together).

## Counts

| What | Count |
|---|---|
| Submission files read | 12 |
| Files rejected | 0 |
| Valid claims | 1478 |
| Claims rejected | 0 |
| Pages read | 19 |
| Pages that failed | 0 |
| Quotes already in the reviewed feed (not fetched again) | 25 |
| Quotes not found | 1313 |
| Distinct facts with a checked quote | 123 |
| New claims | 17 |
| Changed claims | 14 |
| Held back: needs a second box or the vendor's page | 39 |
| Held back: conflicts | 0 |
| Removed claims (withdrawn by the feed's maintainer) | 12 |
| Withdrawals read | 12 |
| Withdrawals rejected | 0 |
| Boxes held back by a withdrawal | 12 |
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
| CVE-2026-111480 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | - | dotted/1 | affected range 0 to before 8.14.4 | 1 | - | curl.se/docs/CVE-2026-111480.html | yes | a checked quote | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-111480 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | - | dotted/1 | affected range 0 to before 8.16.3 | 1 | - | curl.se/docs/CVE-2026-111480.html | yes | a checked quote | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-111480 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | - | dotted/1 | affected range 0 to before 8.20.3 | 1 | - | curl.se/docs/CVE-2026-111480.html | yes | a checked quote | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-111480 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | - | dotted/1 | affected range 0 to before 8.24.0 | 1 | - | curl.se/docs/CVE-2026-111480.html | yes | a checked quote | A - Upgrade curl to version 8.24.0 |
| CVE-2026-111480 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | - | dotted/1 | affected range 8.7.0 to 8.23.0 | 1 | - | curl.se/docs/CVE-2026-111480.html | yes | a checked quote | Affected versions&#58; curl 8.7.0 to and including 8.23.0 |
| CVE-2026-111950 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 0 to before 8.14.4 | 1 | - | curl.se/docs/CVE-2026-111950.html | yes | a checked quote | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-111950 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 0 to before 8.16.3 | 1 | - | curl.se/docs/CVE-2026-111950.html | yes | a checked quote | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-111950 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 0 to before 8.20.3 | 1 | - | curl.se/docs/CVE-2026-111950.html | yes | a checked quote | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-111950 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 8.12.0 to 8.23.0 | 1 | - | curl.se/docs/CVE-2026-111950.html | yes | a checked quote | Affected versions&#58; curl 8.12.0 to and including 8.23.0 |
| CVE-2026-111953 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 0 to before 8.20.3 | 1 | - | curl.se/docs/CVE-2026-111953.html | yes | a checked quote | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-111953 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | affected range 8.18.0 to 8.23.0 | 1 | - | curl.se/docs/CVE-2026-111953.html | yes | a checked quote | Affected versions&#58; curl 8.18.0 to and including 8.23.0 |
| CVE-2026-15475 | cpe&#58;2.3&#58;a&#58;minitool&#58;partition&#95;wizard | - | dotted/1 | affected range 0 to 13.6 | 1 | - | the CVE record | yes | a checked quote | A weakness has been identified in MiniTool Partition Wizard up to 13.6. |

## Changed claims

| CVE | Product | Claim | Change | Page before | Page now |
|---|---|---|---|---|---|
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.50 to before 2.50.2 | contributors 2 to 3 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.51 to before 2.51.3 | contributors 2 to 3 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.52 to before 2.52.1 | contributors 2 to 3 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.53 to before 2.53.1 | contributors 2 to 3 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.54 to before 2.54.1 | contributors 2 to 3 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.55 to before 2.55.1 | contributors 2 to 3 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.56 to before 2.56.1 | contributors 2 to 3 | www.cve.org/CVERecord?id=CVE-2026-113408 | www.cve.org/CVERecord?id=CVE-2026-113408 |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.50 to before 2.50.2 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114467 | www.cve.org/CVERecord?id=CVE-2026-114467 |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.51 to before 2.51.3 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114467 | www.cve.org/CVERecord?id=CVE-2026-114467 |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.52 to before 2.52.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114467 | www.cve.org/CVERecord?id=CVE-2026-114467 |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.53 to before 2.53.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114467 | www.cve.org/CVERecord?id=CVE-2026-114467 |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.54 to before 2.54.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114467 | www.cve.org/CVERecord?id=CVE-2026-114467 |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.55 to before 2.55.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114467 | www.cve.org/CVERecord?id=CVE-2026-114467 |
| CVE-2026-114467 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | affected range 2.56 to before 2.56.1 | contributors 1 to 2 | www.cve.org/CVERecord?id=CVE-2026-114467 | www.cve.org/CVERecord?id=CVE-2026-114467 |

## Removed claims

Withdrawn by the feed's maintainer: every claim that states the same fact leaves the feed, and a box that sends it again is held back. A receiving box closes a finding that only these claims opened.

| CVE | Product | Claim | Withdrawn on | Reason | Contributors | Withdrawal |
|---|---|---|---|---|---|---|
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 0 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 1 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 2 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 3 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 4 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 5 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 6 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 7 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 8 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 9 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 10 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | 1 | maintainer/2026-12-29-curl-branch-fixes.json, 11 |

## Withdrawals

Every withdrawal in the maintainer's own files and what it did this run. A withdrawal stays in force while its file is there; the maintainer publishes the fact again by deleting the withdrawal.

| CVE | Product | Claim | Withdrawn on | Reason | Result | Withdrawal |
|---|---|---|---|---|---|---|
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 0 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 1 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 2 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 3 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 4 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 5 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 6 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 7 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 8 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.14.4 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 9 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.16.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 10 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | affected range 0 to before 8.20.3 | 2026-12-29 | The page lists the fix of one curl branch as not affected&#59; it does not say that every earlier release is affected. | removed from the feed&#59; held back from 1 boxes that sent it again | maintainer/2026-12-29-curl-branch-fixes.json, 11 |

## Held back: needs a second box or the vendor's page

Unaffected ranges with fewer than two boxes on pages the CVE record references and no checked quote on the vendor's own page naming the CVE, and defaults with no checked quote on the vendor's own page: these wait for another box or the vendor's page.

| CVE | Product | Both statuses | Scheme | Claim | Contributors | Sent | Page | Names the CVE | Accepted by | Quote |
|---|---|---|---|---|---|---|---|---|---|---|
| CVE-2026-111481 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.14.4 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111481.html | yes | held | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-111481 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.16.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111481.html | yes | held | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-111481 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111481.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-111481 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111481.html | yes | held | Not affected versions&#58; curl &#60; 8.7.0 and &#62;= 8.24.0 |
| CVE-2026-111482 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111482.html | yes | held | Not affected versions&#58; curl &#60; 7.69.0 and &#62;= 8.24.0 |
| CVE-2026-111483 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected default | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111483.html | yes | held | Not affected versions&#58; curl &#60; 8.23.0 and &#62;= 8.24.0 |
| CVE-2026-111484 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111484.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-111484 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111484.html | yes | held | Not affected versions&#58; curl &#60; 8.17.0 and &#62;= 8.24.0 |
| CVE-2026-111878 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111878.html | yes | held | Not affected versions&#58; curl &#60; 8.14.0 and &#62;= 8.24.0 |
| CVE-2026-111950 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111950.html | yes | held | Not affected versions&#58; curl &#60; 8.12.0 and &#62;= 8.24.0 |
| CVE-2026-111951 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111951.html | yes | held | Not affected versions&#58; curl &#60; 7.61.1 and &#62;= 8.24.0 |
| CVE-2026-111952 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.14.4 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111952.html | yes | held | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-111952 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.16.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111952.html | yes | held | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-111952 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111952.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-111952 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111952.html | yes | held | Not affected versions&#58; curl &#60; 8.14.0 and &#62;= 8.24.0 |
| CVE-2026-111953 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111953.html | yes | held | Not affected versions&#58; curl &#60; 8.18.0 and &#62;= 8.24.0 |
| CVE-2026-111954 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.14.4 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111954.html | yes | held | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-111954 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.16.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111954.html | yes | held | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-111954 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111954.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-111954 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-111954.html | yes | held | Not affected versions&#58; curl &#60; 8.7.0 and &#62;= 8.24.0 |
| CVE-2026-115528 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.14.4 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-115528.html | yes | held | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-115528 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.16.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-115528.html | yes | held | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-115528 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-115528.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-115528 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-115528.html | yes | held | Not affected versions&#58; curl &#60; 7.21.5 and &#62;= 8.24.0 |
| CVE-2026-115529 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-115529.html | yes | held | Not affected versions&#58; curl &#60; 8.23.0 and &#62;= 8.24.0 |
| CVE-2026-124332 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.14.4 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124332.html | yes | held | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-124332 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.16.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124332.html | yes | held | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-124332 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124332.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-124332 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124332.html | yes | held | Not affected versions&#58; libcurl &#60; 7.62.0 and libcurl &#62;= 8.24.0 |
| CVE-2026-124334 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124334.html | yes | held | Not affected versions&#58; curl &#60; 7.16.1 and &#62;= 8.24.0 |
| CVE-2026-124335 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.14.4 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124335.html | yes | held | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-124335 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.16.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124335.html | yes | held | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-124335 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124335.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
| CVE-2026-124335 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.24.0 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-124335.html | yes | held | Not affected versions&#58; curl &#60; 8.13.0 and &#62;= 8.24.0 |
| CVE-2026-125700 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.14.4 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-125700.html | yes | held | Not affected versions&#58; curl &#62;= 8.14.4 in the 8.14.X branch |
| CVE-2026-125700 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.16.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-125700.html | yes | held | Not affected versions&#58; curl &#62;= 8.16.3 in the 8.16.X branch |
| CVE-2026-125700 | cpe&#58;2.3&#58;a&#58;haxx&#58;curl | **yes** | dotted/1 | unaffected range 8.20.3 and later | 1 | 2026-12-26, identical copies&#58; no | curl.se/docs/CVE-2026-125700.html | yes | held | Not affected versions&#58; curl &#62;= 8.20.3 in the 8.20.X branch |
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

None.

# Identity feed: proposed update

Version 2026.12.29.1, after 2026.12.27.1: 1 new and 0 removed mappings, 37 in all. Review every new mapping below before signing.

An item is published only after its first stored day ended 72 hours before the run, and only when a CVE it carries names its product key in the public data (the CISA KEV catalogue, the CVE record, or NVD). A submission never removes or replaces a published mapping; a mapping leaves the feed only through a withdrawal in the maintainer's own identity files. Contributors are informational.

## Counts

| What | Count |
|---|---|
| Files read | 8 |
| Files rejected | 0 |
| Valid items | 140 |
| Items rejected | 0 |
| New mappings | 1 |
| Removed mappings (withdrawn) | 0 |
| Conflicts | 1 |
| Pending: hold | 27 |
| Pending: public data not read | 0 |
| Refused: key not in public data | 0 |
| Withdrawals read | 0 |
| Withdrawals rejected | 0 |
| Verdicts from the known-keys file | 3 |
| New verdicts | 0 |
| CVE records fetched | 0 |
| NVD requests | 0 |

## New mappings

Each line is a mapping boxes will use without asking their own model. Note: the mapping of the same name this run removed, if any.

| Publisher | Name | Maps to | CVE | Found in | Contributors | First stored | Note |
|---|---|---|---|---|---|---|---|
| microsoft | outlook for windows | cpe microsoft&#58;outlook | CVE-2007-0671 | nvd | 2 | 2026-12-21 |  |

## Removed mappings (withdrawn)

None.

## Conflicts

One publisher and name mapped to more than one product. A published mapping is kept and its challengers are listed; with none published, nothing is published until the maintainer withdraws the wrong sides.

| Publisher | Name | Side | Maps to | CVE | Found in | Contributors | First stored |
|---|---|---|---|---|---|---|---|
| microsoft | microsoft mpeg2videoextension | held: no side published | cpe microsoft&#58;mpeg-2&#95;video&#95;extension | CVE-2021-38644 | nvd | 2 | 2026-12-21 |
| microsoft | microsoft mpeg2videoextension | held: no side published | record microsoft&#58;mpeg2videoextension | CVE-2026-70343 | record | 1 | 2026-12-21 |

## Pending: public data not read

None.

## Pending: hold

| Publisher | Name | Maps to | CVE | Found in | Contributors | First stored | Note |
|---|---|---|---|---|---|---|---|
| 2brightsparks | syncbackfree | cpe 2brightsparks&#58;syncbackfree | CVE-2025-5474 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| dbeaver | dbeaver | cpe dbeaver&#58;dbeaver | CVE-2021-3836 | none | 1 | 2026-12-28 | publishable from 2027-01-01 |
| famatech | advanced ip scanner | cpe famatech&#58;advanced&#95;ip&#95;scanner | CVE-2024-30376 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| google | google drive | cpe google&#58;drive | CVE-2022-3421 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| grafana labs | alloy | cpe grafana&#58;alloy | CVE-2024-8975 | none | 1 | 2026-12-28 | publishable from 2027-01-01 |
| intel | intel computing improvement program | cpe intel&#58;computing&#95;improvement&#95;program | CVE-2018-12168 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| kakao | potplayer | cpe kakaocorp&#58;potplayer | CVE-2018-16797 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| linkedin | linkedin | cpe linkedin&#58;linkedin | CVE-2025-56139 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | microsoft 365 | cpe microsoft&#58;365&#95;apps | CVE-2021-38646 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | microsoft av1videoextension | cpe microsoft&#58;av1&#95;video&#95;extension | CVE-2020-17105 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | microsoft hevcvideoextension | record microsoft&#58;hevcvideoextension | CVE-2022-21844 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | microsoft ole db driver for sql server | cpe microsoft&#58;ole&#95;db&#95;driver&#95;for&#95;sql&#95;server | CVE-2023-29349 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | microsoft vp9videoextensions | cpe microsoft&#58;vp9&#95;video&#95;extensions | CVE-2021-28464 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | microsoft windows photos | cpe microsoft&#58;photos | CVE-2022-30168 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | on premises data gateway | cpe microsoft&#58;on-premises&#95;data&#95;gateway | CVE-2022-23292 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| microsoft | outlook for windows | record microsoft&#58;outlookforwindows | CVE-2024-20670 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| nicke | screentogif | record nickemanarin&#58;screentogif | CVE-2026-33156 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| nmap | npcap | cpe nmap&#58;npcap | CVE-2019-11490 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| obsidian | obsidian | cpe obsidian&#58;obsidian | CVE-2021-38148 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| openai | chatgpt | cpe openai&#58;chatgpt | CVE-2025-43714 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| postman | postman | cpe postman&#58;postman | CVE-2018-17215 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| skype | skype | cpe skype&#58;skype | CVE-2024-21411 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| sophos | sophos connect | cpe sophos&#58;connect | CVE-2021-25265 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| wireguard | wireguard | cpe wireguard&#58;wireguard | CVE-2021-46873 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| wondershare software | wondershare repairit | cpe wondershare&#58;repairit | CVE-2023-27764 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| zalo | zalo | cpe zalo&#58;zalo | CVE-2024-53359 | none | 1 | 2026-12-26 | publishable from 2026-12-30 |
| zoom communications | zoom workplace | cpe zoom&#58;workplace&#95;desktop