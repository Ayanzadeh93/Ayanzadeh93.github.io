---
name: msr-reproducibility
description: Use when writing the MSR data availability statement and assembling a replication package that satisfies the open science policy while staying anonymous. Does not decide legal questions.
---

# MSR reproducibility

Replicability is one of the five technical criteria, judged on available packages or on enough detail in the paper about how data were obtained, analysed and interpreted.

## What the policy expects

Unless ethical, legal, technical, economic or other sensible barriers apply, the technical track expects:

1. source code used or proposed, including retrieval and analysis code;
2. the data used, anonymized and curated;
3. instructions for reproducing or replicating the results.

The paper carries a statement on availability, with an argument when something cannot be shared.

## Where to put it

The policy asks for preserved archives such as Zenodo, Figshare, Software Heritage, OSF or an institutional repository. It says GitHub, GitLab and similar do not give properly archived data, and that personal sites and consumer cloud storage may not either and can break anonymity during review. Data should carry a recognised open data licence such as CC0 or CC BY 4.0, software an open source licence; other open licences are fine when an institution or law requires them. Sharing at submission, privately or publicly, is encouraged, as is public release on acceptance.

For anonymous code the policy mentions https://anonymous.4open.science/ and says reviewers are asked not to dig through histories to find authors.

## Statement templates in your own facts

- "Scripts, the list of repositories with commit hashes, and the labelled sample are archived at <anonymous link> and will be released under <licences>."
- "Telemetry from the company cannot be shared under contract. We release the analysis code and a generator for input with the same schema."
- "Raw issue text contains personal data. We release identifiers and a script that refetches public content."

The third one decays as content is deleted; say so and release derived features.

## Package skeleton

```text
README.md            claims -> script -> output file
LICENSE  LICENSE-data
sampling/query.txt   with date run
collect/             code, rate limit handling
data/raw_manifest.csv   ids, hashes, retrieval time
data/derived/        what tables are computed from
analysis/            one entry script
labels/              both raters, guide
env/                 lock file or container recipe
```

## Pseudonymize people

```python
import hashlib, hmac, os
key = os.environ["PSEUDO_KEY"].encode()   # keep out of the package
pid = lambda email: hmac.new(key, email.lower().encode(), hashlib.sha256).hexdigest()[:16]
```

A keyed hash resists the dictionary attack that a bare hash of an e-mail address does not. Still remove names from free text.

## Two-level reruns

Offer a fast path from derived data that reproduces every table in minutes, and a slow path that collects again. State that the slow path will not give identical numbers.

## Output

```text
[Statement] full / partial / none with reason
[Archive] <service>, anonymous: yes / no
[Licences] data <x>, code <x>
[Fast path] runs in <time> / missing
```

## Reverify each cycle

- Open science text, accepted archives, licence expectations.
