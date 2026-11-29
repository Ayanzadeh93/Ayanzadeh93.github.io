---
name: vis-author-response
description: Use when IEEE VIS has opened a response or a revision. Answers challenges to the encoding with evidence already in the paper. Does not add a study or assume a one-page CVPR rebuttal.
---

# IEEE VIS author response

Use this after `vis-review-process`. If the mail does not open a response, do not write one.

No length is stored. Read the mail. https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

## What goes in the response

For each comment that can change the decision:

1. The reviewer and the point.
2. The figure or the session you already have.
3. Where it is in the 9 content pages.
4. The camera-ready change, if it is only a clarification.

Do not add a user study. Do not switch blind mode in an attachment. Do not put a new result in a response figure that the paper does not contain.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| A participant count you did not run | Fabricated evidence | Omit it |
| A CVPR one-page PDF when the form is different | Wrong artifact | Follow the mail |
| Over the posted limit | The response may be unread | Cut to the encoding challenges |
| Identifying text in a double-blind response | Anonymity break | Remove it |

## Output

```text
[VIS response] phase exists: yes/no
[Within the posted limit] yes/no/unchecked
[Answered] <ids>
[New studies] none
[Camera-ready edits] <list>
```

## Reverify each cycle

- The mail's length, deadline, and timezone.
- Whether a revised PDF is allowed.
