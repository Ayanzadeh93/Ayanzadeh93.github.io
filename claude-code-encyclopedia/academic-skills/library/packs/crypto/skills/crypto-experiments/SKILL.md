---
name: crypto-experiments
description: Use when choosing the evidence for one CRYPTO claim. Does not fill the submission form or write the response.
---

# CRYPTO experiments

Use this to decide what goes in the main paper. Reproduction details belong to `crypto-reproducibility`. Extra proofs and grids belong to `crypto-supplementary`.

Evidence is the definition, the construction, the theorem, and the proof steps the main paper needs. An attack needs the construction it breaks and the cost. A benchmark of an implementation is not a substitute for the theorem unless the claim is about that implementation and the call accepts it.

Stored length, so you know what "main paper" means: No CRYPTO page limit is stored. Open the current IACR CRYPTO call. Do not reuse a Eurocrypt, CCS, or TCC cap from another year. The format has historically been Springer LNCS. Confirm that on the current page before you build.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Theorem stated only in a supplement | The paper does not contain the result | Move the statement into the body |
| A systems evaluation with no cryptographic theorem | Wrong claim for CRYPTO | Move or add the result |
| Page count taken from Eurocrypt | You may be over or under the real cap | Read the CRYPTO call |
| Attack cost with no model of the adversary | The attack is not specified | State the model |

## Output

```text
[CRYPTO experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
