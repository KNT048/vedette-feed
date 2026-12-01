# Community answers

Answers to [unresolved CVEs](https://github.com/KNT048/vedette-feed/tree/unresolved/unresolved), proposed by anyone with a pull request. Each file is
`CVE-YYYY-NNNN/NAME.json`, schema `vedette.research.community.v1`: one item per product, with the page that states the
affected versions and a quote from it. [CONTRIBUTING.md](../CONTRIBUTING.md) explains the format, gives an example and
describes how each answer is checked before it can enter the feed.

The aggregate workflow reads every file here on each run, re-reads its page and checks its quote, and lists the result
of every item in the review summary of the proposed feed.
