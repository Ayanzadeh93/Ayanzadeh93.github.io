---
name: isca-experiments
description: Use when choosing the evidence for one ISCA claim. Does not fill the submission form or write the response.
---

# ISCA experiments

Use this to decide what goes in the main paper. Reproduction details belong to `isca-reproducibility`. Extra proofs and grids belong to `isca-supplementary`.

Evidence is an architecture comparison inside the 11 pages: workloads, baseline, configuration. One ablation. One workload that does not benefit. A number needs a run.

Stored length, so you know what "main paper" means: ISCA 2026 submission guidelines: a maximum of 11 pages of single-spaced two-column text, not including references. References are unlimited and must list every author. No et al. in the reference list. Other than references, all materials, including any appendix, must fit in the 11 pages. US Letter. The page gives the margins, 10pt Times body, and 12pt leading. Use the ISCA IEEE template. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Speedup with no configuration | The number is not interpretable | Name the configuration you ran |
| Page 12 that is not references | Over the cap | Cut |
| Figure text that needs magnification | The guidelines want the figure readable | Redraw |

## Output

```text
[ISCA experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
