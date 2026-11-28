---
name: colt-supplementary
description: Use when splitting a COLT paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# COLT supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

The appendix is for proofs. The 12 pages still have to convince a reviewer who skips it.

Stored rule: COLT 2026 call: the main body is limited to 12 PMLR-formatted pages, excluding references. References and appendices have no page limit. Proofs required to substantiate the results must be in the submission. Reviewers judge the main paper first, so the 12 pages have to carry the argument. Confirm the year. COLT 2026 dates are a snapshot.

## How to split

1. List every theorem, table, and attack in the draft.
2. Mark the ones the claim sentence needs. Those stay in the main file.
3. Mark the ones a reviewer can skip. Those may move, if the call allows an appendix.
4. If the call says the appendix is not published, treat it as review-only. Do not leave the only proof there.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The claim's theorem, attack, or table exists only in the extra file | Reviewers can miss the contribution | Move it into the main file or narrow the claim |
| The extra file is used to dodge the page cap | Over length in substance | Cut the main file honestly |
| An appendix the call says is not published, holding the only proof | The published paper will not contain it | Move the needed argument before camera-ready |
| A link that adds results the PDF does not contain | The paper is not self-contained | Put the result in the PDF or delete the claim |

## Output

```text
[COLT supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.
