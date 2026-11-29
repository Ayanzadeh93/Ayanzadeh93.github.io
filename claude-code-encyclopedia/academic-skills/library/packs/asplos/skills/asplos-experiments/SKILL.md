---
name: asplos-experiments
description: Use when choosing the evidence for one ASPLOS claim. Does not fill the submission form or write the response.
---

# ASPLOS experiments

Use this to decide what goes in the main paper. Reproduction details belong to `asplos-reproducibility`. Extra proofs and grids belong to `asplos-supplementary`.

Evidence is a systems comparison: the same machines, the same workload, and a baseline configured the same way. Report the machine. One ablation of the mechanism you claim. One workload where it does not help. A speedup with no machine description is not a result.

Stored length, so you know what "main paper" means: ASPLOS 2026 call: full submissions must not exceed 11 pages of single-spaced two-column text on US Letter. The limit includes text, figures, tables, and footnotes. References and appendices are outside it. The paper must stand alone. Accepted papers and major revisions may use 2 more pages. ASPLOS 2027 has its own call. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The speedup is only in the appendix | The 11 pages do not contain the claim | Move it or cut the claim |
| Baseline run on different hardware | The comparison is not matched | Rerun or relabel |
| Figure text under 8pt | The 2026 template table rejects that | Redraw |
| Page 12 of body text | Over the 11-page submission cap | Cut. The extra 2 pages are for accepted papers and major revisions |

## Output

```text
[ASPLOS experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
