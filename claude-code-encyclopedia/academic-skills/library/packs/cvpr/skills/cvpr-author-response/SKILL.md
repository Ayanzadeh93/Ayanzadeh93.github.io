---
name: cvpr-author-response
description: Use when writing the CVPR author response. Fits the points that can change the decision onto one page, with evidence in the page and no external links. Does not revise the paper unless the call allows it.
---

# CVPR author response

Use this after `cvpr-review-process` has ranked the comments. Do not use it to rewrite related work or to design a new project.

CVPR 2026 snapshot: the response is a one-page PDF from the official template. Figures and references count. External links are not allowed. A longer file is not reviewed. Confirm this on the current response instructions before drafting. The submission guidelines are at https://cvpr.thecvf.com/Conferences/2026/AuthorGuidelines

## What goes on the page

Lead with the two or three comments that can change the decision. For each one, use four lines and then stop:

1. The comment, with the reviewer id.
2. The evidence. A number, a cell, or a small table. A promise to run something later is not evidence.
3. Where it already is in the paper, or a one-line label that it is new and why it answers this comment.
4. The camera-ready edit you will actually make.

New evidence has to defend a claim the paper already made. Do not add a contribution.

Stay anonymous. No author names, grant numbers, personal sites, or shortened URLs. If a reviewer asked for code, follow the year's rule for how to share it. Do not paste a public repository link into the PDF unless the instructions say to.

If the comment is a preference and the page is full, leave it out. Record that you left it out.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| More than one page, including figures and references | Not reviewed, in cycles that cap the response at one page | Cut to the comments that can change the decision |
| Any external link | Blocker under the no-link rule | State the result in the page |
| A new claim that was not in the submission | The response is a different paper | Delete it |
| Identity in the response or in a new figure | Anonymity break | Rebuild the figure without names or logos |
| A number with no run | Fabricated evidence | Use a number from `cvpr-reproducibility` or omit it |
| The same paragraph pasted under three reviewer ids | The page is wasted | Answer once and name the ids |

## Output

```text
[CVPR response] one page: yes/no
[Answered] <reviewer ids and the comment>
[Left out] <ids>
[New numbers] <each one, and the run it came from>
[Links] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- One page versus a text box, and whether references count.
- The template file for that year.
- The no-link rule and any exception for code a reviewer requested.
- Whether the main PDF may change during the response window.
- The deadline and the timezone.
