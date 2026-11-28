---
name: hpca-experiments
description: Use when choosing the evidence for one HPCA claim. Does not fill the submission form or write the response.
---

# HPCA experiments

Use this to decide what goes in the main paper. Reproduction details belong to `hpca-reproducibility`. Extra proofs and grids belong to `hpca-supplementary`.

Evidence is an architecture comparison: the same workloads, a baseline configured the same way, and the machine or the simulator you name. One ablation of the structure you claim. One workload where it does not help. A speedup with no configuration is not a result.

Stored length, so you know what "main paper" means: HPCA 2027 main-track page: papers are at most 11 pages of single-spaced two-column text, not including references. US Letter. Body 10pt Times. Leading at least 12pt. No page limit on references, and references must list every author. Do not write et al. The 2026 camera-ready instructions were a different year and allowed a different published length. Do not use that length as the 2027 submission cap. Camera-ready for 2027 was marked TBA on the page used here.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The speedup is only in an appendix the call does not exclude from the cap | The 11 pages do not contain the result | Move it or cut the claim |
| References use et al. | The 2027 page forbids that | List every author |
| Baseline run with a different configuration that is not stated | The comparison does not support the sentence | Restate or rerun |

## Output

```text
[HPCA experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
