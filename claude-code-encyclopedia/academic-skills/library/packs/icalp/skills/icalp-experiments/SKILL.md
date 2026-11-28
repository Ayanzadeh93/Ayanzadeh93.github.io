---
name: icalp-experiments
description: Use when choosing the evidence for one ICALP claim. Does not fill the submission form or write the response.
---

# ICALP experiments

Use this to decide what goes in the main paper. Reproduction details belong to `icalp-reproducibility`. Extra proofs and grids belong to `icalp-supplementary`.

Evidence is the theorem and a proof the committee can check. The first ten pages have to carry the idea. A proof may continue. The statement may not start after page ten.

Stored length, so you know what "main paper" means: ICALP 2026: there is no page limit. Submit the full version. The title page has the title, no author information, and an abstract. Within the first ten pages after the title page, present the merits, the contributions, and the key ideas. Proofs must be in the submission. Anything beyond the abstract, the references, and those ten pages is read at the committee's discretion. Single column, readable fonts such as 11-point, about 1-inch margins. Track A and Track B are separate HotCRP sites. Confirm the year.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Proof missing | The call requires proofs | Add the proof |
| Two-column format | Wrong for the 2026 submission rule | Rebuild single column |
| A systems measurement as the only result | Wrong venue | Move |

## Output

```text
[ICALP experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
