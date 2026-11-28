---
name: osdi-experiments
description: Use when choosing the evidence for one OSDI claim. Does not fill the submission form or write the response.
---

# OSDI experiments

Use this to decide what goes in the main paper. Reproduction details belong to `osdi-reproducibility`. Extra proofs and grids belong to `osdi-supplementary`.

Evidence is a systems comparison in the 12 pages: the machines, the workload, the baseline, and the metric. One ablation of the mechanism. One workload where it does not help. A number needs a run on a named machine.

Stored length, so you know what "main paper" means: OSDI 27 call: at most 12 single-spaced US Letter pages, including figures and tables, plus as many reference pages as you need. Not extra pages for an appendix. 10-point type on 12-point leading, Times or similar, two columns, text block 7 by 9 inches, columns 0.33 inches apart. Pages numbered. Figures readable in black and white. Papers that miss these rules are rejected without review, and the call says there is no extension to reformat. Accepted papers may use 14 pages plus references. Abstract registration is a separate deadline. Both deadlines are described as hard. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The only comparison is in an appendix | The call does not allow that appendix | Move it into the 12 pages |
| Figure unreadable in black and white | Formatting failure | Redraw |
| Baseline on different hardware that is not stated | The comparison does not hold | Relabel or rerun |

## Output

```text
[OSDI experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
