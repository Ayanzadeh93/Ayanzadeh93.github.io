---
name: sigmod-experiments
description: Use when choosing the evidence for one SIGMOD claim. Does not fill the submission form or write the response.
---

# SIGMOD experiments

Use this to decide what goes in the main paper. Reproduction details belong to `sigmod-reproducibility`. Extra proofs and grids belong to `sigmod-supplementary`.

The result, the baseline system, and the data have to be in the 12 pages. A proof may sit in the short appendix if the theorem is stated in the paper. A number needs a run.

Stored length, so you know what "main paper" means: SIGMOD 2027 research call: at most 12 pages, plus unlimited citation pages, ACM two-column sigconf, US Letter, PDF at most 10 MB. An appendix may be a separate PDF for essential review details such as a proof. Reviewers are not required to read it. It is not published. A long appendix of extra results will be ignored. Camera-ready is 13 pages excluding references, no appendix, then converted to the PACMMOD format. Double-anonymous. ORCID is required for every author at abstract time. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Theorem only in the appendix file | It may be skipped and it will not be published | State it in the 12 pages |
| PDF over 10 MB | The form may reject it | Reduce figures |
| Baseline is a different system on unstated hardware | The comparison does not hold | Relabel or rerun |

## Output

```text
[SIGMOD experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
