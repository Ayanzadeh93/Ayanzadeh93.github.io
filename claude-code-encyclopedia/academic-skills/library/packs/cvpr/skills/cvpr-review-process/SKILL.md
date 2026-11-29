---
name: cvpr-review-process
description: Use when reading CVPR reviews before any rewrite. Separates a factual error, missing evidence, and a preference, and names what the author can still change. Does not draft the response.
---

# CVPR review process

Use this when the reviews arrive and before `cvpr-author-response`. Do not rewrite the paper in this step.

CVPR decisions are not the average of the scores. An area chair reads the reviews, the discussion, and the response together. Confirm this year's score scale and decision labels on the current author or reviewer page: https://cvpr.thecvf.com/

## How to read a review

Mark each comment as one of:

- Factual error. The reviewer misread a table, a split, or a claim.
- Missing evidence. A comparison or a failure case that the claim needs.
- Clarity. A sentence or figure that confused a careful reader.
- Preference. They wanted a different paper. Answer only if it is cheap and does not start a new claim.

Sort missing evidence that touches the abstract's claim above everything else. A low score with no reason does not get a new experiment.

Confirm whether authors may post a response, revise the PDF, or both. Recent CVPR cycles used a separate one-page response and did not invite a new paper. Do not assume a PDF revision is allowed.

If the year requires authors to review other papers, name who will do those reviews before you spend the week only on your own response. Read the current policy for what happens if a review is late. Do not invent a penalty.

## What authors cannot do

| Finding | Result | Fix |
|---|---|---|
| Treating the mean score as the decision | You answer the wrong comments | List the comments that can change an area chair's read |
| New experiments that introduce a new claim | The response becomes a different paper | Run them only if they defend the existing claim, and only if they fit |
| A response that argues tone | The page is gone | Delete it |
| Identity, a grant number, or a public code URL added to convince a reviewer | Anonymity break during the discussion | Keep the response as anonymous as the paper |
| Ignoring a reviewer who misunderstood a table | The error stands | Point at the cell |

## Output

```text
[CVPR reviews] <count> reviews
[Can change the decision] <comment ids>
[Factual errors] <ids>
[Missing evidence for the claim] <ids>
[Leave unanswered] <ids and why>
[PDF revision allowed] yes/no/unchecked
[Next skill] cvpr-author-response
```

## Reverify each cycle

- Score scale and the meaning of oral, highlight, and poster.
- Whether a discussion period exists and who can post in it.
- Whether the response is a PDF, a text box, or both, and the limit.
- The author-reviewer duty, if any, and the consequence of missing it.
