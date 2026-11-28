---
name: ijcai-experiments
description: Use when choosing the evidence for one IJCAI claim. Does not fill the submission form or write the response.
---

# IJCAI experiments

Use this to decide what goes in the main paper. Reproduction details belong to `ijcai-reproducibility`. Extra proofs and grids belong to `ijcai-supplementary`.

Put the evidence for the Artificial intelligence claim in the pages the call counts. A number needs a run, a theorem needs a proof, and a study needs the method. Do not type a cell from memory. Reviewers are not required to open a supplement unless the call says they are.

Stored length, so you know what "main paper" means: No IJCAI page limit is stored. Open the current call. Do not reuse a number from IJCAI's sibling venues. Template and anonymity are whatever the current IJCAI call names. Sibling conferences in this list are AAAI, NeurIPS, or ICAPS.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The result the claim needs is only in a supplement | Reviewers can miss it | Move it into the main file or narrow the claim |
| A number or a theorem with no source in the paper | Unsupported | Point at the run or the proof, or delete it |
| Template taken from AAAI | Wrong format | Rebuild with the IJCAI template |

## Output

```text
[IJCAI experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
