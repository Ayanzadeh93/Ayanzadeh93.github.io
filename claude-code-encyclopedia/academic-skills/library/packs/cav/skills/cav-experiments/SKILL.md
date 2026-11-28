---
name: cav-experiments
description: Use when choosing the evidence for one CAV claim. Does not fill the submission form or write the response.
---

# CAV experiments

Use this to decide what goes in the main paper. Reproduction details belong to `cav-reproducibility`. Extra proofs and grids belong to `cav-supplementary`.

A regular paper needs the verification result in the 18 pages: the property, the system, and the comparison or the proof the claim depends on. A tool paper needs the tool, what it does, and evidence a reviewer can check in 10 pages. The appendix may hold a proof. It may not hold the only statement of the theorem.

Stored length, so you know what "main paper" means: CAV 2026 call: regular papers 18 pages maximum, LNCS, anonymized. Short tool papers, short application papers, and industrial reports are 10 pages maximum. Limits exclude references and appendices. Reviewers need not read the appendix. Camera-ready regular papers may go to 20 pages, excluding the bibliography and the data-availability statement. Tool and application camera-ready papers may go to 12.

## What the main file has to contain

1. The result named in the claim, not a pointer to an appendix.
2. The comparison, the theorem, or the attack the reviewer needs in order to believe that result.
3. One place the result fails, or one assumption the result needs. Hide neither.
4. Nothing that does not serve that claim. A second project does not fit the page cap.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The theorem is only in the appendix | Reviewers need not read it | State it in the main pages |
| Tool paper anonymized and stretched to 18 pages | Wrong category | 10 pages, names on, if the 2026 rule still applies |
| Industrial report written as an anonymous research paper | Wrong category | Use the industrial rules |
| A number with no artifact and no table | Unsupported | Add the run or delete the number |

## Output

```text
[CAV experiments] yes/no
[Evidence in the main pages] <theorem, table, or missing>
[What a skipped appendix would lose] <one line>
[Numbers with no source] <list or none>
```

## Reverify each cycle

- Whether the current call requires a checklist, a data-availability statement, or a specific baseline.
- Metric or theorem definitions from the source you cite, not from memory.
