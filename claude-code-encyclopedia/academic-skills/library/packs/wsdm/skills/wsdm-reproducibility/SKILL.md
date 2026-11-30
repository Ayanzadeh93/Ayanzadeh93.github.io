---
name: wsdm-reproducibility
description: Use when tracking data snapshots, prompts, and runs behind a WSDM paper. Handles sources that change or disappear. Does not prepare the repository for release.
---

# WSDM reproducibility

Use this while the Web still looks as it did when you collected it.

Call: https://www.wsdm-conference.org/2027/cffp.html

## Snapshot manifest

For every source: URL or API, query used, time range requested, time range received, collection dates, tool and version, account or tier, terms in force (saved copy), rows, hash, and what failed. Rate limits and errors are not noise: a crawl that lost 8% on mobile pages is biased toward desktop.

```text
source | window asked | window got | collected (UTC) | rows | sha256 | losses | terms copy
```

Deletion requests arrive later. Keep a list of removed ids so that a rerun excludes them, and report the size after removal.

## Run ledger

```text
run | commit | manifest rows | split file hash | config hash | seed | hardware | start | metric file | used in
```

Store per-query or per-user results, not only averages. Significance tests, subgroup analysis, and reviewers' questions all need them later.

## Model calls

Save the complete request and response: model id as returned by the service, date, system text, temperature, seed if offered, tokens, latency, and cost. Cache by the hash of the request so that reruns do not silently use a new model. When a service retires a model your result is frozen, and the cache is the only evidence. Say so in the paper.

## Splits and leakage

Write splits as files of ids. Test for:

- same item or near-duplicate in train and test
- future information in features
- test queries in the data that generated training pairs
- benchmark text in the model's training data, where it can be probed

Save the test output with the run.

## Agents

A trajectory log: observation hash, action, result, time. Plus the page snapshot. Without it a failure in August cannot be explained in November.

## From ledger to paper

A script prints each table. The last week: delete the tables, rebuild, compare. Trace five numbers in the abstract and introduction to run ids. Mark copied numbers with a symbol in the table and in the ledger.

## Personal data

Pseudonymize at collection, keep the key elsewhere, and set a deletion date. Search queries identify people. Post text is searchable, so a quote identifies its writer: paraphrase or get consent.

## Output

```text
[WSDM record] sources <n>, manifests complete <n>, losses reported <n>
[Runs] <n>, per-query files saved: yes/no
[Model cache] requests <n>, model ids <list>, retired <list>
[Leakage tests] <n passed of n>
[Tables rebuilt] <date>, numbers traced <n of n>
[Deletion] requests applied <n>, data deleted on <date>
```

## Reverify each cycle

- Data terms of each source. They change more often than the call.
