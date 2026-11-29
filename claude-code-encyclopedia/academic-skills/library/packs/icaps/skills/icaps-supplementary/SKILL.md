---
name: icaps-supplementary
description: Use when splitting an ICAPS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# ICAPS supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

A separate supplement does not count toward the cap and may not be read. The plan, the theorem, or the main table stays in the 8 or the 4 pages.

Stored rule: ICAPS 2027: long papers are 8 pages plus references. Short papers are 4 pages plus references. Use the AAAI-27 author kit, but use these page limits, not AAAI's 7-page rule. The AAAI reproducibility checklist is not required. A paper is over length if anything other than references and the optional ethical-impact statement appears on page 9 of a long paper or page 5 of a short paper. Over-length papers are rejected without review. Supplementary material is separate and does not count. Each author may be on at most 10 submissions, long and short and both tracks together. Confirm the year.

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
[ICAPS supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.
