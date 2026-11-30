---
name: wsdm-artifact
description: Use when sharing code and data for WSDM, anonymously in review and openly afterward. Covers logs, crawls, model outputs, and licences. Does not validate claims.
---

# WSDM artifact

Use this for the repository.

Call: https://www.wsdm-conference.org/2027/cffp.html

The 2027 call lets authors refer to external resources if strict anonymity can be maintained, names an anonymized GitHub repository as an option, and does not require it. It describes no artifact evaluation and no badges.

## Anonymous version

Make it from an export, never by renaming the working repository.

```bash
mkdir -p ../wsdm-anon && git archive HEAD | tar -x -C ../wsdm-anon && cd ../wsdm-anon
rm -rf .github docs/CNAME 2>/dev/null
grep -RInEi 'copyright|author|@[a-z0-9.-]+\.(com|edu|org|cn|hk)|/home/|/Users/|wandb|huggingface\.co/|s3://|hdfs://' . | head -40
find . -name '*.ipynb' -exec grep -lE '"(name|email|user)"' {} +
```

Check trackers (experiment dashboards show user names), dataset cards, container registries, and cluster paths. View the hosted copy in a private window. An expired link reads as a broken promise: set the expiry past the conference.

## What a colleague can run

1. `make small`: a sample that finishes on a laptop and prints one table row.
2. `make table-3`: the main result from stored per-query outputs, without training.
3. `make train`: full, with hours and memory stated.

The second is the most valuable and the most often missing. With stored outputs anyone can test other metrics, tests, and subgroups.

## Data you may not give

| Data | Give instead |
|---|---|
| Platform posts | Ids, and a script, if terms allow |
| Search logs | Aggregates, or a synthetic log with a description of what it loses |
| Crawl | WARC record ids from a public archive |
| Model outputs | The outputs, if the provider's terms allow. Check whether training on them is restricted |
| Human ratings | Ratings with rater codes, consent permitting |

State the licence for code, for data, and for outputs separately.

## Harm check before release

Could the resource be used to deanonymize, to spam, to manipulate rankings, to harass a community? Your ethics section described abuse. Make the release agree with it: gate, filter, document, or withhold, and say which.

## After acceptance

Replace the anonymous link, archive a tagged version with a DOI, add a data card, put the citation in the README, and delete the mirror. Both Main and Findings papers benefit, and Findings lists resources as a welcome contribution.

## Output

```text
[WSDM artifact] review copy: none / anonymous at <host>, checked in private window
[Levels] small <min> · from outputs <min> · train <hours>
[Per-query outputs] included: yes/no
[Withheld] <data -> substitute>
[Licences] code <x> · data <x> · outputs <x>
[Abuse check] <decision, matches ethics section>
[Public version] DOI <x> / pending
```

## Reverify each cycle

- Whether evaluation or badges have been introduced.
