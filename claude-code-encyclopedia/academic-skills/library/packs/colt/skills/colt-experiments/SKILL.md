---
name: colt-experiments
description: Use when choosing the evidence for one COLT claim. Does not fill the submission form or write the response.
---

# COLT experiments

Use this to decide what goes in the main paper. Reproduction details belong to `colt-reproducibility`. Extra proofs and grids belong to `colt-supplementary`.

The evidence is the theorem, the assumption, and the proof steps the main 12 pages need. A matching lower bound or a comparison to the prior bound belongs in those pages. An experiment is optional support. A plotted number still needs a run.

Stored length, so you know what "main paper" means: COLT 2026 call: the main body is limited to 12 PMLR-formatted pages, excluding references. References and appendices have no page limit. Proofs required to substantiate the results must be in the submission. Reviewers judge the main paper first, so the 12 pages have to carry the argument. Confirm the year. COLT 2026 dates are a snapshot.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Theorem only in the appendix | Reviewers may not count it | State it in the 12 pages |
| A leaderboard with no theorem | This is not a COLT claim | Move venue or add the result you can prove |
| Assumption hidden in a footnote | The theorem is stronger than the proof | State the assumption next to the theorem |
| Main body past 12 pages | Over the 2026 cap | Move proof detail to the appendix, not the theorem statement |

## Output

```text
[COLT experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
