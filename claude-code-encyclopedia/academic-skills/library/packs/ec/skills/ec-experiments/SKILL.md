---
name: ec-experiments
description: Use when choosing the evidence for one EC claim. Does not fill the submission form or write the response.
---

# EC experiments

Use this to decide what goes in the main paper. Reproduction details belong to `ec-reproducibility`. Extra proofs and grids belong to `ec-supplementary`.

Evidence is the mechanism, the incentive property, and the proof or the theorem in the 18 pages. An experiment is support. A welfare number needs a stated model and a run if it is computational. The appendix may hold a long proof. It is not published.

Stored length, so you know what "main paper" means: EC 2026 call: the body, excluding the title page and the bibliography, may be up to 18 pages. The title page holds the title, the submission number, and the abstract, and it may hold a table of contents. An appendix of any length is allowed for review only and is not published. Reviewers need not read it. EC 2026 is a snapshot. Confirm the next year's call.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The theorem is only in the review appendix | Reviewers may skip it, and it will not be published | State it in the 18 pages |
| An ML leaderboard with no economic model | Wrong claim | Move or add the economic question |
| Title page contains author names | The 2026 format does not ask for them there | Use the submission number |
| Body past 18 pages excluding the title page and bibliography | Over the stored cap | Cut |

## Output

```text
[EC experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
