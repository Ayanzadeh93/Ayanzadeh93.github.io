---
name: focs-experiments
description: Use when choosing the evidence for one FOCS claim. Does not fill the submission form or write the response.
---

# FOCS experiments

Use this to decide what goes in the main paper. Reproduction details belong to `focs-reproducibility`. Extra proofs and grids belong to `focs-supplementary`.

Evidence is the theorem, the model, and a proof the committee can check. The first ten pages have to make the idea intelligible to a broad theory audience. A long calculation can follow. The idea cannot live only there.

Stored length, so you know what "main paper" means: FOCS 2026 call: there is no page limit. Authors are encouraged to submit the full version. Within the first ten pages after the title page, state the merits, the place in prior work, and the key ideas. Proofs must be in the submission so the main claims can be checked. Material other than the abstract, the references, and those first ten pages is read at the committee's discretion. Typeset in 11-point or larger, single column, single spaced, at least 1-inch margins, US Letter. Put references at the end. Confirm the year. This page is a chair's copy of the call, not the IEEE proceedings template.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Proof omitted because there is no page limit | The call requires proofs | Include the proof |
| Prior-work discussion only after page ten | It may not be read | Put it in the first ten pages |
| A learning bound with no broader theory question, submitted only because FOCS has no page cap | COLT may be the right desk | Move or rewrite the claim |

## Output

```text
[FOCS experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
