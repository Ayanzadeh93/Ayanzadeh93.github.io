---
name: kdd-experiments
description: Use when choosing the evidence for one KDD claim. Does not fill the submission form or write the response.
---

# KDD experiments

Use this to decide what goes in the main paper. Reproduction details belong to `kdd-reproducibility`. Extra proofs and grids belong to `kdd-supplementary`.

The result, the baseline, and the data definition have to be in the first 8 pages. An ablation that is only in the appendix may be skipped. A number needs a run.

Stored length, so you know what "main paper" means: KDD 2026 research track: one PDF, ACM sigconf, anonymous, review. Eight content pages, then references and an optional appendix with no page limit. The first 8 pages must be self-contained. Reviewers are not required to read past them. Camera-ready is 12 pages of which 9 are content, so references and the appendix together are limited to 3 pages in the proceedings. A resubmission adds a one-page change summary as the first page. That page is not part of the 8. A longer summary is a violation. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Baseline only in the appendix | The 8 pages do not support the claim | Move it |
| A number with no run | Unsupported | Use the ledger or delete it |
| Ninth content page | Over the submission cap | Cut |

## Output

```text
[KDD experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
