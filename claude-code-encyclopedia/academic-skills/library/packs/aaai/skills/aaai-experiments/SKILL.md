---
name: aaai-experiments
description: Use when choosing the evidence for one AAAI claim. Does not fill the submission form or write the response.
---

# AAAI experiments

Use this to decide what goes in the main paper. Reproduction details belong to `aaai-reproducibility`. Extra proofs and grids belong to `aaai-supplementary`.

AAAI evidence is the comparison that tests the AI claim: the same split, the same metric, and a baseline that answers the same question. One ablation for the piece you claim matters. One failure the reviewer will look for. A number needs a run. The checklist, not the prose, is where the reproduction steps go.

Stored length, so you know what "main paper" means: AAAI-27 snapshot: the main PDF may have up to 9 pages. Pages 8 and 9 are only for references, so the content cap is 7 pages, including figures, tables, and any ethical statement. US Letter, two columns, the AAAI author kit. Confirm this on the current instructions before you count.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The result the claim needs is only in the checklist or an appendix | Reviewers can miss it | Move that result into the 7 content pages or narrow the claim |
| Baseline uses a different split or metric | The comparison does not support the sentence | Rematch or relabel |
| Ethical statement used as a way to add an eighth content page | Over length | The statement counts inside the 7 |
| A cell typed from memory | The checklist and the paper disagree | Use a logged run or delete the number |

## Output

```text
[AAAI experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
