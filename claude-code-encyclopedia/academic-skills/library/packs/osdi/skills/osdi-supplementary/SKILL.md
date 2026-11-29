---
name: osdi-supplementary
description: Use when splitting an OSDI paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# OSDI supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

Do not add an appendix. The call forbids using extra pages for supplementary material.

Stored rule: OSDI 27 call: at most 12 single-spaced US Letter pages, including figures and tables, plus as many reference pages as you need. Not extra pages for an appendix. 10-point type on 12-point leading, Times or similar, two columns, text block 7 by 9 inches, columns 0.33 inches apart. Pages numbered. Figures readable in black and white. Papers that miss these rules are rejected without review, and the call says there is no extension to reformat. Accepted papers may use 14 pages plus references. Abstract registration is a separate deadline. Both deadlines are described as hard. Confirm the year.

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
[OSDI supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.
