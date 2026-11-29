---
name: ase-experiments
description: Use when choosing the evidence for one ASE claim. Does not fill the submission form or write the response.
---

# ASE experiments

Use this to decide what goes in the main paper. Reproduction details belong to `ase-reproducibility`. Extra proofs and grids belong to `ase-supplementary`.

Evidence is a software engineering comparison: the same systems, the same metric, and a baseline a reviewer recognizes. One ablation of the automation you claim. One case where the tool fails. A number needs a run on a named subject.

Stored length, so you know what "main paper" means: ASE 2026 instructions page, camera-ready research papers: 11 pages excluding references, plus 2 pages for the data-availability statement and references. That page does not state the submission cap in the text used here. Open the research-track tab before you count the review PDF. Do not treat 11 as the submission cap.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The only successful subject is in the supplement | The research paper does not contain the result | Move it or narrow the claim |
| Data-availability statement missing from the review copy | Incomplete under the 2026 rule | Add it inside the submission page limit if that exception still applies |
| Baseline is a different tool on a different benchmark | The comparison does not support the sentence | Rematch |
| Industry or NIER length used for a research paper | Wrong track | Check the track table |

## Output

```text
[ASE experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
