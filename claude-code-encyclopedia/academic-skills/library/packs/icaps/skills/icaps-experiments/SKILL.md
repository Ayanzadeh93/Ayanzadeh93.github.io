---
name: icaps-experiments
description: Use when choosing the evidence for one ICAPS claim. Does not fill the submission form or write the response.
---

# ICAPS experiments

Use this to decide what goes in the main paper. Reproduction details belong to `icaps-reproducibility`. Extra proofs and grids belong to `icaps-supplementary`.

Evidence is a planning result: the domain, the metric, and a baseline planner or a theorem, inside the 8 or the 4 pages. Reviewers are not obligated to read supporting material, except the call's note on tools papers. A number needs a run.

Stored length, so you know what "main paper" means: ICAPS 2027: long papers are 8 pages plus references. Short papers are 4 pages plus references. Use the AAAI-27 author kit, but use these page limits, not AAAI's 7-page rule. The AAAI reproducibility checklist is not required. A paper is over length if anything other than references and the optional ethical-impact statement appears on page 9 of a long paper or page 5 of a short paper. Over-length papers are rejected without review. Supplementary material is separate and does not count. Each author may be on at most 10 submissions, long and short and both tracks together. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Main table only in the separate supplement | Reviewers need not open it | Move it into the page limit |
| Appendix inside the PDF used to exceed 8 content pages | That appendix counts | Cut |
| Checklist pages added because the AAAI kit includes them | Not required, and they can break the cap | Remove them |

## Output

```text
[ICAPS experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
