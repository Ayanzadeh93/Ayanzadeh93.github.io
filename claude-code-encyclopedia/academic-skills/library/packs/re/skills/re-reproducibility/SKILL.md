---
name: re-reproducibility
description: Use when writing the mandatory RE Data Availability Statement and preparing data under the RE open science policy, including industrial and interview data. Does not apply for badges.
---

# RE reproducibility

## The obligation

The RE open science policy makes one thing mandatory for research, RE@Next!, industrial, poster, demo, artifact and workshop submissions: an explicit Data Availability Statement at the end of the paper. The formatting page places it directly before the acknowledgments and references. Sharing itself is encouraged and, in the policy's words, adoption of open data and open source principles is optional and does not affect acceptance.

Policy: https://conf.researchr.org/attending/RE-2027/Conference+Policies

## Two shapes

**Something can be shared.** Name what, which repository, and the link or DOI.

> Data Availability Statement. The annotated requirements, annotation guideline and evaluation scripts for this study are available at an anonymised Zenodo record: <link>.

**Something cannot.** Say what and why.

> Data Availability Statement. The interview transcripts cannot be shared because participants consented to publication of anonymised excerpts only. The interview guide and codebook are at <link>.

Most studies need both shapes in one statement. Be item by item.

For industry data and user studies the Q&A asks authors who cannot disclose to give the reason in the submission form as well as in the statement, and notes that a subset, aggregated data, analysis procedures or scripts are already useful.

## Inventory before writing the statement

| Item | Share? | If not, reason |
|---|---|---|
| Raw requirements documents | | contract / privacy / licence |
| Labels | | |
| Guideline or codebook | | |
| Interview or survey instrument | | |
| Transcripts | | |
| Scripts and prompts | | |
| Trained model | | |

## Where to put it

The policy recommends a persistent, immutable repository with a public URL, such as Zenodo or FigShare, which give a DOI, and mentions Anonymous GitHub for anonymising a repository. The Q&A says that if anonymising an artifact is impossible, put a warning next to the link that it may reveal your identity.

## Removing people from data

Requirements material is full of names: stakeholders, customers, product codes, usernames in trackers.

```bash
D=share
grep -rniE '[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}' "$D" | head
grep -rniwf names.txt "$D" | head      # names.txt: one name or codename per line
```

An empty result covers only the strings you listed. Read a random sample of files as a stranger would.

## Interpretive work

The policy acknowledges that reproducibility is not necessarily the goal of qualitative research. Offer transparency instead: the guide, the codebook with examples, an anonymised trail from quotation to theme.

## Optional extras

The policy also suggests SciKGTeX annotation of the contribution, a licence file in `LICENSE.md` once accepted, and a citation file for code on GitHub. None of these is required.

## Check the statement against the paper

Every sentence saying "available online" elsewhere in the paper must match the statement.

## Output

```text
[Statement] drafted, position: before acknowledgments and references
[Shared] <items, link>
[Withheld] <item: reason>
[Submission form] reason entered: yes / not needed
[Identity scan] clean / <hits>
```

## Reverify each cycle

- Mandatory items, statement placement, recommended repositories.
