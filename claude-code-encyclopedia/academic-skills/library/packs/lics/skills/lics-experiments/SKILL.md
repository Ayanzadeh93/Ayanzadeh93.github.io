---
name: lics-experiments
description: Use when choosing the evidence for one LICS claim. Does not fill the submission form or write the response.
---

# LICS experiments

Use this to decide what goes in the main paper. Reproduction details belong to `lics-reproducibility`. Extra proofs and grids belong to `lics-supplementary`.

Put the evidence for the Logic in computer science claim in the pages the call counts. A number needs a run, a theorem needs a proof, and a study needs the method. Do not type a cell from memory. Reviewers are not required to open a supplement unless the call says they are.

Stored length, so you know what "main paper" means: No LICS page limit is stored. Open the current call. Do not reuse a number from LICS's sibling venues. Template and anonymity are whatever the current LICS call names. Sibling conferences in this list are POPL, ICALP, or LICS's sister meetings.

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
| Template taken from POPL | Wrong format | Rebuild with the LICS template |

## Output

```text
[LICS experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
