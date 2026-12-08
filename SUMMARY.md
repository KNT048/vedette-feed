# Research feed: proposed update

Version 2026.12.08.1, after 2026.12.02.1: 22 new, 0 changed and 0 removed claims, 23 in all.

A submission never removes or replaces a reviewed claim: a claim no submission repeats stays as it is, a repeated one can only gain contributors or the evidence of a newer CVE record. A claim leaves the feed only through a withdrawal in the maintainer's own files (maintainer/), which also keeps boxes from adding it back. Claims are listed by CVE, then product; a product with both affected and unaffected claims of the CVE is flagged (look at them together: no overlap is computed here, a receiving box judges a product's ranges together).

## Counts

| What | Count |
|---|---|
| Submission files read | 3 |
| Files rejected | 0 |
| Valid claims | 37 |
| Claims rejected | 0 |
| Pages read | 3 |
| Pages that failed | 0 |
| Quotes already in the reviewed feed (not fetched again) | 1 |
| Quotes not found | 14 |
| Distinct facts with a checked quote | 23 |
| New claims | 22 |
| Changed claims | 0 |
| Held back: needs a second box or the vendor's page | 0 |
| Held back: conflicts | 0 |
| Removed claims (withdrawn by the feed's maintainer) | 0 |
| Withdrawals read | 0 |
| Withdrawals rejected | 0 |
| Boxes held back by a withdrawal | 0 |
| CVE records that could not be read | 0 |

The CVE Program's CNA list read this run: 571 CNAs, sha256 1d59c50a2532c817aa346902e7551c8e00b7c24b7d9b683632db775fb3180a32.

## Held back: conflicts

None.

## New claims

Open a sample of the pages, and every page on a domain you do not recognise: the quote must be there and state the claim for the product. By CVE, then product: the unaffected claims and the defaults first within a product, then the claims whose page does not name the CVE. Sent: the first and last day the copies arrived, and whether two boxes sent identical copies (the same page, quote, model and research day), which may be one sender under two ids.

| CVE | Product | Both statuses | Scheme | Claim | Contributors | Sent | Page | Names the CVE | Accepted by | Quote |
|---|---|---|---|---|---|---|---|---|---|---|
| CVE-2025-15467 | cpe&#58;2.3&#58;a&#58;openssl&#58;openssl | - | dotted/1 | affected range 3.0 to before 3.0.19 | 1 | - | www.openwall.com/lists/oss-security/2026/02/25/6 | yes | a checked quote | OpenSSL 3.0 users should upgrade to OpenSSL 3.0.19. |
| CVE-2025-15467 | cpe&#58;2.3&#58;a&#58;openssl&#58;openssl | - | dotted/1 | affected range 3.3 to before 3.3.6 | 1 | - | www.openwall.com/lists/oss-security/2026/02/25/6 | yes | a checked quote | OpenSSL 3.3 users should upgrade to OpenSSL 3.3.6. |
| CVE-2025-15467 | cpe&#58;2.3&#58;a&#58;openssl&#58;openssl | - | dotted/1 | affected range 3.4 to before 3.4.4 | 1 | - | www.openwall.com/lists/oss-security/2026/02/25/6 | yes | a checked quote | OpenSSL 3.4 users should upgrade to OpenSSL 3.4.4. |
| CVE-2025-15467 | cpe&#58;2.3&#58;a&#58;openssl&#58;openssl | - | dotted/1 | affected range 3.5 to before 3.5.5 | 1 | - | www.openwall.com/lists/oss-security/2026/02/25/6 | yes | a checked quote | OpenSSL 3.5 users should upgrade to OpenSSL 3.5.5. |
| CVE-2025-15467 | cpe&#58;2.3&#58;a&#58;openssl&#58;openssl | - | dotted/1 | affected range 3.6 to before 3.6.1 | 1 | - | www.openwall.com/lists/oss-security/2026/02/25/6 | yes | a checked quote | OpenSSL 3.6 users should upgrade to OpenSSL 3.6.1. |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.50 to before 2.50.2 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.51 to before 2.51.3 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.52 to before 2.52.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.53 to before 2.53.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.54 to before 2.54.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.55 to before 2.55.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-113408 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.56 to before 2.56.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.50 to before 2.50.2 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.51 to before 2.51.3 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.52 to before 2.52.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.53 to before 2.53.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.54 to before 2.54.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.55 to before 2.55.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-114466 | cpe&#58;2.3&#58;a&#58;git-scm&#58;git | - | dotted/1 | affected range 2.56 to before 2.56.1 | 1 | - | the CVE record | yes | a checked quote | Upgrade to versions 2.50.2, 2.51.3, 2.52.1, 2.53.1, 2.54.1, 2.55.1, 2.56.1 or above. |
| CVE-2026-16361 | cpe&#58;2.3&#58;a&#58;mozilla&#58;firefox | - | dotted/1 | affected range 115 to before 115.38 | 1 | - | www.mozilla.org/security/advisories/mfsa2026-69/ | yes | a checked quote | &#35;&#8288;CVE-2026-16361&#58; Memory safety bugs fixed in Firefox ESR 115.38 and Firefox ESR 140.13 |
| CVE-2026-22184 | cpe&#58;2.3&#58;a&#58;zlib&#58;zlib | - | dotted/1 | affected range 0 to 1.3.1.2 | 1 | - | the CVE record | yes | a checked quote | zlib versions up to and including 1.3.1.2 include a global buffer overflow in the untgz utility located under contrib/untgz. |
| CVE-2026-85091 | cpe&#58;2.3&#58;a&#58;zlib&#58;zlib | - | dotted/1 | affected range 1 to before 1.4 | 1 | - | www.zlib.net/ChangeLog.txt | yes | a checked quote | Changes in 1.4 &#40;4 Nov 2026&#41; |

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

## Pages that failed

None.

## Rejected files and claims

None.
