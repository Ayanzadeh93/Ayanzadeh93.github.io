---
name: rss-related-work
description: Use when writing RSS related work. Keeps the closest robotic result, including ones that contradict the claim, and does not hide self-citations. Does not survey all of machine learning.
---

# RSS related work

Use this for the literature section. Start from `skills/shared/literature/` if you do not yet have a reading list.

## What to retrieve

Keep a paper only if you can finish "they do not do this," or "they contradict this." Search in this order:

1. RSS, ICRA, and IROS on the same question.
2. CoRL if the claim is a learned policy.
3. The paper this work extends, including the authors' own.
4. The strongest contradictory result. Do not drop it because it is awkward.

An ML citation counts only when the robotics claim depends on it.

## Anonymity

Open https://roboticsconference.org/information/authorinfo and follow that year's review mode. If the review is anonymous, cite your own papers in the third person and do not link a lab page. Do not anonymize the bibliography unless the call says to. If the review is not anonymous, do not strip author names that the call expects to see.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The contradictory paper is missing | The claim looks untested | Add it and say what differs |
| "We are the first" with no query | Unsupported | Name the search or delete "first" |
| A lab URL in an anonymous year | Identity leak | Remove it |
| Bibliography replaced with Anonymous when the call does not ask for that | Reviewers cannot check the prior work | Restore the references |

## Output

```text
[RSS related work] ready / gaps
[Closest paper] <citation> — does not: <one clause>
[Contradiction kept] <citation or none found>
[Unverified] <list or none>
```

## Reverify each cycle

- The review mode for that year.
- https://roboticsconference.org/information/authorinfo
