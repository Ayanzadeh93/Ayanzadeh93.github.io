---
name: eurocrypt-experiments
description: Use when choosing the evidence for one Eurocrypt claim. Does not fill the submission form or write the response.
---

# Eurocrypt experiments

Use this to decide what goes in the main paper. Reproduction details belong to `eurocrypt-reproducibility`. Extra proofs and grids belong to `eurocrypt-supplementary`.

The 27 pages have to contain the definition, the theorem, and enough of the proof that the paper is intelligible without the supplement. An implementation result is allowed. It does not replace the cryptographic claim.

Stored length, so you know what "main paper" means: Eurocrypt 2026: submissions are at most 27 pages in Springer LNCS format, including the title page and figures, excluding references. Use \documentclass{llncs} with default margins and fonts. Display page numbers. Supplementary material may follow the main body. Reviewers are not required to read it. The published version is at most 30 pages including references. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Theorem only in the supplement | Reviewers need not read it | State it in the 27 pages |
| Page 28 of body text | Over the stored cap | Cut |
| A leaderboard with no cryptographic claim | Wrong paper | Move or add the theorem |

## Output

```text
[Eurocrypt experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
