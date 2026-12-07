---
name: icsme-reproducibility
description: Use when making an ICSME study repeatable and choosing among the three data sharing options in the 2027 open science policy. Does not package artifacts for badges.
---

# ICSME reproducibility

## What the policy asks at submission

The ICSME 2027 open science page states that sharing data sets, replication packages or preprints is expected as the default and that not sharing needs a justification. At submission, authors should do one of three things:

| Option | What it takes | How it reads |
|---|---|---|
| Share with the committee through an archival site | Anonymised deposit, link in the paper | Best case |
| Explain in the paper why sharing is not possible or not desirable | A specific reason: contract, privacy law, safety | Acceptable if concrete |
| State intent to publish after acceptance | One sentence | The page itself warns this can raise doubt |

The page strongly encourages the first two. It names Zenodo, figshare and OSF as archives that give a DOI, and mentions anonymous.4open.science for repositories. It also says committee members are not required to run code, but are asked to comment on whether promised data and code are present.

Policy: https://conf.researchr.org/attending/icsme-2027/open-science-policy

## Presence is checked, so audit it

Make a list of every promise in the paper ("our labelled dataset", "all prompts", "the analysis scripts") and tick each against a file in the package. A missing promised item is the one thing a reviewer is explicitly invited to notice.

## Repeatability for mining studies

Repositories change and disappear. Archive what you analysed.

```text
package/
  README.md            what each folder is, which table it produces
  subjects.csv         repo, commit hash at study time, licence
  raw/                 extracted data as mined, with extraction date
  scripts/             numbered in run order
  labels/              both raters' sheets and the reconciled one
  results/             generated tables and figures
  environment/         lock file or container recipe
```

Pin the commit hash of every subject. A branch name is not a version.

## When the data is industrial

Say what exactly cannot leave the company and what can. Often possible: the analysis scripts, the codebook, a synthetic sample with the same schema, aggregate tables. A reviewer can accept confidentiality; a vague sentence about sensitivity, with nothing shared, reads as avoidance. Under double anonymity, describe the company by domain and size band only.

## Output

```text
[Sharing option] archive / explain / upon acceptance
[Promises in paper] <n>, present in package <n>
[Pinned subjects] yes / no
[Cannot share] <item, reason>
```

## Reverify each cycle

- The three options and the recommended archives.
