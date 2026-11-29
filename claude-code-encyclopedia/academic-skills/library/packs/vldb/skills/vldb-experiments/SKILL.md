---
name: vldb-experiments
description: Use when choosing the evidence for one VLDB claim. Does not fill the submission form or write the response.
---

# VLDB experiments

Use this to decide what goes in the main paper. Reproduction details belong to `vldb-reproducibility`. Extra proofs and grids belong to `vldb-supplementary`.

Evidence matches the category. A regular paper needs the system or the theorem in the 12 pages, including any appendix. An experiment paper needs the comparison in those pages. A vision paper has 6 pages and should not pretend to be a full system evaluation. A number needs a run.

Stored length, so you know what "main paper" means: PVLDB volume 19 research track, the page used here: regular research papers and experiment, analysis, and benchmark papers are up to 12 pages excluding references. Scalable data science papers are up to 8. Vision papers are up to 6. Appendices count. Only references may run past the cap, and they are unlimited. Submit in the camera-ready format. Non-regular papers add a category tag to the title, for example [Vision]. From November 2025 an author may submit at most two PVLDB papers in a month. Confirm the volume.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Experiment paper with no comparison in the 12 pages | The category is not satisfied | Add the comparison or change the claim |
| SIGMOD template used | Wrong format | Use the PVLDB template |
| A number with no run | Unsupported | Use the ledger or delete it |

## Output

```text
[VLDB experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
