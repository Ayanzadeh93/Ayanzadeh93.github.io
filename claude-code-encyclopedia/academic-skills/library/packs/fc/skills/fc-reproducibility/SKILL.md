---
name: fc-reproducibility
description: Use when making the results of a Financial Cryptography paper checkable by others: frozen datasets, block ranges, seeds, proof completeness, parameter files and environment notes. Does not publish anything.
---

# Financial Cryptography reproducibility

## What the pages require

The pages read on 2026-12-07 do not state a reproducibility checklist, a data availability section, or mandatory code release for FC27. Treat what follows as good practice that reviewers reward, not as a rule.

Sources: https://fc27.ifca.ai/cfp.html · https://fc27.ifca.ai/ethics.html

## Ledger data is public and still not reproducible

Anyone can read a public chain, yet two people rarely get the same numbers. Causes: different block ranges, reorganised blocks, different trace methods, token decimals handled differently, price feeds sampled at different times, labels from services that change without notice. Pin each one.

| Item | Record |
|---|---|
| Range | first and last block number and hash, not dates alone |
| Extraction | client or service, version, query text |
| Labels | source of address tags and the snapshot date |
| Prices | provider, sampling rule, snapshot file |
| Heuristics | code and thresholds under version control |
| Output | the intermediate table that every figure reads from |

## Cryptographic implementations

Record compiler, flags, curve or lattice parameters, library commits, and CPU features such as vector extensions, since they change timings several-fold. State whether the code is constant time; if not, say it is a prototype for measurement.

## Smart contracts

Give compiler version and optimiser settings, the network fork and block used for tests, and the script that reproduces each gas figure. Gas costs shift when networks upgrade, so name the rule set.

## Proofs

Reproducibility for a theorem means another person can follow it. List assumptions in the statement. Put full proofs in an appendix and keep the idea in the body. If you used a proof assistant or protocol verifier, name tool and version and say what was idealised.

## Simulations

Fix and report seeds, but also report variation across seeds. A single seeded run is repeatable and uninformative.

## One-command check

```bash
set -eu
test -s data/blocks.manifest || { echo "STOP: no block manifest"; exit 1; }
shasum -a 256 -c data/blocks.manifest.sha256
python3 analysis/make_tables.py --manifest data/blocks.manifest --out out/
for f in out/table*.tex; do diff -q "$f" "paper/tables/$(basename "$f")" || echo "STALE: $f differs from the paper"; done
```

The file names are placeholders. The point is that the tables in the PDF are compared with freshly generated ones before every upload.

## Output

```text
[Pinned] block range / extraction / labels / prices / environment
[Regenerates from raw] yes / partly / no
[Cannot share] <item, reason, substitute>
[Largest drift risk] <one>
```

## Reverify each cycle

- Whether a data or code policy has been introduced.
