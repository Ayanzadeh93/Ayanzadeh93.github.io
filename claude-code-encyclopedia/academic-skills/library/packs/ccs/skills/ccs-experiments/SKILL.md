---
name: ccs-experiments
description: Use when choosing the evidence for one CCS claim. Does not fill the submission form or write the response.
---

# CCS experiments

Use this to decide what goes in the main paper. Reproduction details belong to `ccs-reproducibility`. Extra proofs and grids belong to `ccs-supplementary`.

Evidence has to match the claim: an attack needs the target and the outcome, a defense needs the adversary it stops and the cost, a measurement needs the population and the dates, a proof needs the theorem in the main paper. A number needs a run or a cited source.

Stored length, so you know what "main paper" means: No CCS page limit is stored. Open the current year's call before you count pages or tell anyone a paper is over length. Recent cycles have used the ACM sigconf template. Confirm that too. Do not import a USENIX Security or IEEE S&P cap.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Threat model only in the appendix | The paper does not state what it defends | Move it into the body |
| Attack numbers with no target version | The result cannot be checked | Name the version you ran |
| A CRYPTO-style proof with no system and no adversary model CCS asked for | Wrong venue or wrong claim | Move or rewrite |
| Page count compared with another conference's cap | You may cut or pad the wrong file | Count against the current CCS call |

## Output

```text
[CCS experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
