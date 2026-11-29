---
name: iros-author-response
description: Use when IROS has opened an author response. Answers only the points that can change the decision, inside the posted limit, with evidence already in hand. Does not start a new experiment.
---

# IROS author response

Use this after `iros-review-process` has ranked the comments. If the live call has no response phase, do not write one.

No length is stored here. The CVPR one-page PDF is not the IROS rule. Read the instructions for that year before the first sentence. https://2026.ieee-iros.org/contribute/call-for-papers/

## What goes in the response

For each comment that can change the decision:

1. The reviewer and the comment.
2. The evidence you already have: a trial count, a simulator version, a table cell.
3. Where it is in the paper, or that it is a clarification and not a new run.
4. The camera-ready edit you will make.

A promise to run the robot later is not evidence. Stay anonymous. No lab name and no public URL.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Over the posted length | The response may be unread | Cut to the decision-changing points |
| A new success rate you have not run | Fabricated evidence | Use `iros-reproducibility` or omit it |
| A CVPR-shaped one-page file when the form is a text box | The upload is the wrong artifact | Follow the form |
| Identity in a new figure | Anonymity break | Rebuild it |

## Output

```text
[IROS response] phase exists: yes/no
[Within the posted limit] yes/no/limit unchecked
[Answered] <ids>
[New numbers] <each one, and the log it came from>
[Camera-ready edits] <list>
```

## Reverify each cycle

- Whether the phase exists.
- Length, figures, and whether the PDF may change.
- The deadline and the timezone.
