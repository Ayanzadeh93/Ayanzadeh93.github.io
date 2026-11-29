---
name: rss-author-response
description: Use when RSS has opened an author response. Answers challenges to the claim with evidence already in hand. Does not add a new result or assume a CVPR page limit.
---

# RSS author response

Use this after `rss-review-process`. If the live instructions have no response, do not write one.

No length is stored. Read the year's form before the first sentence. https://roboticsconference.org/information/authorinfo

## What goes in the response

For each challenge that could falsify the claim:

1. The reviewer and the point.
2. The evidence you already have.
3. Where it is in the paper.
4. The camera-ready sentence you will change, if any.

Do not add a contribution. Stay inside whatever anonymity rule the paper used.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| A new number that is not in a log | Fabricated evidence | Omit it |
| A one-page PDF when the form is a text box | Wrong artifact | Use the form |
| Over the posted limit | The response may be unread | Cut to the challenges |
| Identity added to persuade a reviewer | Anonymity break, if that year is anonymous | Remove it |

## Output

```text
[RSS response] phase exists: yes/no
[Within the posted limit] yes/no/unchecked
[Challenges answered] <ids>
[New numbers] none or <log id>
```

## Reverify each cycle

- Existence, length, figures, and whether the PDF may change.
- Deadline and timezone.
