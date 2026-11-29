---
name: dac-experiments
description: Use when choosing the evidence for one DAC claim. Does not fill the submission form or write the response.
---

# DAC experiments

Use this to decide what goes in the main paper. Reproduction details belong to `dac-reproducibility`. Extra proofs and grids belong to `dac-supplementary`.

Evidence is a comparison against a named flow on a named benchmark: area, timing, power, or the verification metric the claim uses. One ablation of the pass you claim. One design where it fails. A number needs a run.

Stored length, so you know what "main paper" means: No DAC page limit is stored. Open the current author guidelines before you count pages. Do not reuse an ICCAD or DATE cap.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The only winning benchmark is in a supplement | The paper does not contain the result | Move it or narrow the claim |
| Baseline is a different node or a different library | The comparison is not matched | Rematch or relabel |
| A microarchitecture speedup with no design-automation claim | Wrong venue | Move to ISCA or ASPLOS |
| Page count taken from ICCAD | Wrong cap | Read the DAC guidelines |

## Output

```text
[DAC experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
