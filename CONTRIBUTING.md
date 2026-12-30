# Contributing

The feed is built from what Vedette boxes send through the relay, from public sources the daily workflow reads, and from the
maintainer's withdrawals. It takes no data by pull request.

- **A wrong claim in the released feed:** open an issue naming the claim (its CVE, product and cited page) and why it is wrong. The
  maintainer checks it and, when it is wrong, withdraws it (README, "Defences against bad data").
- **Bugs in the relay, the scripts or the workflows:** open an issue or a pull request with a test (`cd relay && node --test`).
  The aggregator itself is `cmd/vedette-feed` in the [Vedette repository](https://github.com/KNT048/vedette).

## Licence

Contributions to the code (`relay/`, `scripts/`, `.github/`) are under the [Apache License 2.0](LICENSE).
