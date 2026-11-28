---
name: sigmod-supplementary
description: Use when splitting a SIGMOD paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# SIGMOD supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

The appendix is review-only. It will not be in the proceedings. Do not leave the only statement of the theorem there.

Stored rule: SIGMOD 2027 research call: at most 12 pages, plus unlimited citation pages, ACM two-column sigconf, US Letter, PDF at most 10 MB. An appendix may be a separate PDF for essential review details such as a proof. Reviewers are not required to read it. It is not published. A long appendix of extra results will be ignored. Camera-ready is 13 pages excluding references, no appendix, then converted to the PACMMOD format. Double-anonymous. ORCID is required for every author at abstract time. Confirm the year.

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
[SIGMOD supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.
