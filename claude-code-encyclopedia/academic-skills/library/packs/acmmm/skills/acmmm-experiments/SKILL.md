---
name: acmmm-experiments
description: Use when choosing the evidence for one ACM Multimedia claim. Does not fill the submission form or write the response.
---

# ACM Multimedia experiments

Use this to decide what goes in the main paper. Reproduction details belong to `acmmm-reproducibility`. Extra proofs and grids belong to `acmmm-supplementary`.

The main-track comparison has to test the multimedia claim: the modality, the metric, and a baseline on the same data. A dataset paper's evidence is the dataset itself, its split, and the link. A demo paper's evidence fits in 2 pages.

Stored length, so you know what "main paper" means: ACM Multimedia 2026 snapshot, main technical track: up to 8 pages plus 2 pages for references, ACM double column. Dataset papers are 6 pages plus 2 for references. Demo and video papers are 2 pages. Confirm the track. Do not apply the main-track cap to a dataset paper.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Main-track claim depends on a website the reviewer is not required to open | The 8 pages do not contain the result | Move it into the PDF |
| Dataset paper over 6 content pages | Over the dataset-track cap in the 2026 snapshot | Cut, or you are on the wrong track |
| No dataset link on a dataset-track paper | Reviewers cannot check the contribution | Add the link before the supplemental deadline |
| A vision metric with no multimedia baseline | The comparison is a CVPR table | Add the baseline the track expects or move venues |

## Output

```text
[ACM Multimedia experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
