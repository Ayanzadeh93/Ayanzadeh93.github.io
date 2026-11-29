---
name: cav-supplementary
description: Use when splitting a CAV paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# CAV supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

The appendix is allowed and is outside the cap. Reviewers may skip it. The main pages have to carry the claim.

Stored rule: CAV 2026 call: regular papers 18 pages maximum, LNCS, anonymized. Short tool papers, short application papers, and industrial reports are 10 pages maximum. Limits exclude references and appendices. Reviewers need not read the appendix. Camera-ready regular papers may go to 20 pages, excluding the bibliography and the data-availability statement. Tool and application camera-ready papers may go to 12.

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
[CAV supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.
