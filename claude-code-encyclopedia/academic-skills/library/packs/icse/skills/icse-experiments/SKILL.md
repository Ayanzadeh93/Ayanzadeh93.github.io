---
name: icse-experiments
description: Use when choosing the evidence for one ICSE claim. Does not fill the submission form or write the response.
---

# ICSE experiments

Use this to decide what goes in the main paper. Reproduction details belong to `icse-reproducibility`. Extra proofs and grids belong to `icse-supplementary`.

Evidence is a software engineering comparison or study in the 10 pages. Appendices count toward the 10. A number needs a run. One failure case belongs in the body.

Stored length, so you know what "main paper" means: ICSE 2026 research track: at most 10 pages of main text, including figures, tables, and appendices. Two more pages may contain only references. Use \documentclass[sigconf,review,anonymous]{acmart}. Accepted papers may take one extra page of main text at camera-ready. Confirm the year. Do not use the FSE limit. Do not use a fake ICSE that is not the IEEE/ACM software engineering conference.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The only result is in an appendix that pushes the body past 10 | Both a length problem and a structure problem | Move it and cut something else, or narrow the claim |
| Baseline from a different benchmark | The comparison does not hold | Rematch or relabel |
| A number with no run | Unsupported | Use the ledger or delete it |

## Output

```text
[ICSE experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
