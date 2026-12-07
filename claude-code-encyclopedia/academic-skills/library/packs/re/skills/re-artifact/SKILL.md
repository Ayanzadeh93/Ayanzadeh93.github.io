---
name: re-artifact
description: Use when preparing an RE'27 artifact submission after acceptance for the Available and Reusable badges, or the open dataset and open science calls. Does not cover paper submission.
---

# RE artifact

## Eligibility and dates

Authors of accepted Research, RE@Next! and Industrial Innovation papers are encouraged to submit. The listed dates are submission 7 June 2027, a rebuttal period from 21 June, and notification 28 June. Review is single-blind, so artifacts are not anonymised. Papers with accepted artifacts get a badge on the front page, and accepted artifacts compete for a Best Artifact Award.

Page: https://conf.researchr.org/track/RE-2027/RE-2027-artifacts

## The two badges

| | Available | Reusable |
|---|---|---|
| Hosting | Immutable URL with DOI, on Zenodo or FigShare | Same, with a stated exception for confidentiality |
| Not accepted | Dropbox, Google Drive, OneDrive, institutional sites | |
| Access | Without registration | |
| README.md | Summary of Artifact, Authors Information, Artifact Location | Those plus description of files, usage, and for tools requirements, installation, steps to reproduce |
| Licence | LICENSE.md with a proper open source licence | |

The badges build on each other: Reusable normally requires everything for Available. If confidentiality blocks public release, Reusable can still be awarded when the README explains why.

## Time limits in the instructions

Automated artifacts must be runnable within at most 60 minutes. Longer installation must be flagged and explained; long scripts need a minimal working example with expected output. Reproduction should also not exceed 60 minutes, otherwise give intermediate results. State deviations from the paper's numbers openly.

## One rebuttal round

Reviewers interact through EasyChair's rebuttal feature, and there is a single round with no further back and forth. Answer every comment in that one message, with exact commands and the updated version identifier. Block time in the week of 21 June.

## Non-executable artifacts

Interview guides, protocols, codebooks and datasets are artifacts too. The "Usage Instructions" then explain how another researcher or practitioner would reuse them: in what order, with what adaptation, and what the codes mean. For NLP for RE artifacts, filling in the NLP4RE ID-Card is invited as an option.

## README outline

```text
Artifact: <name>
## Summary of Artifact
## Authors Information      (authors, how to cite)
## Artifact Location        (DOI)
## Description of Artifact  (every file)
## System Requirements
## Installation Instructions
## Usage Instructions
## Steps to Reproduce       (known deviations)
```

## DOI before the camera-ready

The artifact page notes that Zenodo can reserve a DOI before publication. Reserve it early so the paper due 14 June can carry it.

## Open dataset and competition

The RE Open Dataset Track collects industry requirements data in a Zenodo community; it needs the data owner's approval, compliance with privacy law, and a licence allowing at least non-commercial research use, and the owner may be anonymous or attributed. A separate Open Science Competition, run with the Open Research Knowledge Graph, offers awards to authors of accepted papers.

## Check

```bash
A=artifact
[ -f "$A/README.md" ] && [ -f "$A/LICENSE.md" ] || echo "README.md or LICENSE.md missing"
for h in 'Summary of Artifact' 'Authors Information' 'Artifact Location'; do grep -qi "$h" "$A/README.md" 2>/dev/null || echo "missing section: $h"; done
```

## Output

```text
[Badges sought] Available / Reusable
[DOI] <> reserved / published
[Run time] <min> of 60
[Rebuttal owner] <name>, week of 21 June
```

## Reverify each cycle

- Badge criteria, time limit, dates.
