---
name: assets-author-response
description: Use when writing the ASSETS rebuttal inside the posted window. Answers the points that can change the decision with evidence already in hand. Does not start a new study or add a cure claim.
---

# ASSETS author response

Use this after `assets-review-process` has ranked the comments.

The 2026 snapshot opens the rebuttal on 3 June and closes it on 10 June, Anywhere on Earth. The page does not state a word cap in the summary used here. Confirm the cap before you draft. https://assets26.sigaccess.org/technical_papers.html

## What goes in the response

For each comment that can change the decision, four lines:

1. The reviewer and the comment.
2. The evidence you already have: a count, a version, a quote from the notes.
3. Where it is in the paper, or that it is a clarification and not a new study.
4. The camera-ready edit you will make.

A promise to recruit more people later is not evidence. Do not add a contribution. Do not adopt a reviewer's cure framing.

Stay anonymous. No lab name, grant number, or public URL.

If the comment is a preference and the response is full, leave it out and record that.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Over the posted length | The response may be unread | Cut to the decision-changing points |
| A new participant count you have not run | Fabricated evidence | Use `assets-reproducibility` or omit it |
| Identity in a new figure | Anonymity break | Rebuild it |
| Agreeing to reframe the work as a cure | The paper changes its claim | Decline in one sentence |

## Output

```text
[ASSETS rebuttal] within the posted limit: yes/no/limit unchecked
[Answered] <ids>
[Left out] <ids>
[New numbers] <each one, and the session it came from>
[Camera-ready edits] <list>
```

## Reverify each cycle

- Open, close, timezone, and length.
- Whether figures are allowed.
- Whether the paper PDF may change during the rebuttal.
