---
name: hri-experiments
description: Use when choosing the evidence for one HRI claim. Does not fill the submission form or write the response.
---

# HRI experiments

Use this to decide what goes in the main paper. Reproduction details belong to `hri-reproducibility`. Extra proofs and grids belong to `hri-supplementary`.

Evidence has to match the track. A user-study paper needs the participants, the task, and the measure in the 8 pages. A technical paper needs the robot behavior and the human role. A number needs a run or a stated study. One failure or one limitation belongs in the body.

Stored length, so you know what "main paper" means: HRI 2026 full papers: up to eight pages, including figures, excluding references, in ACM sigconf, double column, US Letter. Not the SIGCHI template. Submissions longer than eight content pages are desk-rejected and not reviewed. An abstract is required about a week before the paper. Five tracks: Theory and Methods, Design, Technical, Systems, and User Studies. Pick one main track and an optional second. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The user-study result is only in the supplement | The paper does not stand alone | Move it into the 8 pages |
| SIGCHI template used | Wrong class for the 2026 page | Switch to sigconf |
| Participant count with no study behind it | Fabricated evidence | Use the ledger or delete the number |

## Output

```text
[HRI experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
