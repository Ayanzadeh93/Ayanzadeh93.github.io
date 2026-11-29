---
name: www-experiments
description: Use when choosing the evidence for one The Web Conference claim. Does not fill the submission form or write the response.
---

# The Web Conference experiments

Use this to decide what goes in the main paper. Reproduction details belong to `www-reproducibility`. Extra proofs and grids belong to `www-supplementary`.

Put the evidence for the The Web claim in the pages the call counts. A number needs a run, a theorem needs a proof, and a study needs the method. Do not type a cell from memory. Reviewers are not required to open a supplement unless the call says they are.

Stored length, so you know what "main paper" means: No The Web Conference page limit is stored. Open the current call. Do not reuse a number from The Web Conference's sibling venues. Template and anonymity are whatever the current The Web Conference call names. Sibling conferences in this list are SIGIR, KDD, or WWW's own tracks.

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
| Template taken from SIGIR | Wrong format | Rebuild with the The Web Conference template |

## Output

```text
[The Web Conference experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
