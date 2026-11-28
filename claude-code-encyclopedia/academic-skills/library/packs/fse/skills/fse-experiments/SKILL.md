---
name: fse-experiments
description: Use when choosing the evidence for one FSE claim. Does not fill the submission form or write the response.
---

# FSE experiments

Use this to decide what goes in the main paper. Reproduction details belong to `fse-reproducibility`. Extra proofs and grids belong to `fse-supplementary`.

Evidence is a software engineering result: the same systems or the same study design, a baseline a reviewer recognizes, and one case where the method fails. A number needs a run or a stated source.

Stored length, so you know what "main paper" means: No FSE research-track page limit is stored. The 2026 how-to-submit page says each track has its own limit and its own site, and it points the research track at a separate call. Open that call before you count. Do not reuse the ICSE 10-page cap. Do not use an IACR LNCS template.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The result is only in a tool-demo video | The research paper does not contain it | Move it or change tracks before submission |
| A crypto figure left over from the wrong FSE | The paper is in the wrong field | Rewrite or move |
| Page count taken from ICSE | Wrong cap | Open the FSE research call |

## Output

```text
[FSE experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
