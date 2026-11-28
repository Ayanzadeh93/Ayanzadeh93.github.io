---
name: rss-writing-style
description: Use when revising RSS prose. Leads with a falsifiable claim and cuts repetition, because RSS has no page cap and still rejects verbose papers. Does not check fonts or page numbers.
---

# RSS writing style

Use this on the sentences. Fonts, page numbers, and the template belong to `rss-submission`.

## What the first page has to do

State the claim in a form that could be wrong. Then say what evidence would falsify it, and what you actually measured.

Do not spend the first page on a history of robotics. The author page, https://roboticsconference.org/information/authorinfo, says reviewers may perceive a paper as too long when it is repetitive or belabors obvious points. The absence of a page cap is not permission to do that.

A demo paper can be shorter. It still opens with the claim, not with a URL.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The claim appears after a survey | The paper reads as too long | Move the claim up |
| The same method described three times | The length is not necessary | Keep one description |
| A demo paper that never states a result | There is nothing to review | Add the sentence |
| A number with no condition | The claim is not falsifiable | Name the condition |

## Output

```text
[RSS writing] ready / revise
[Claim a reader could reject] <one line or missing>
[Repeated passages] <list or none>
[Demo paper states a result] yes/no/not a demo
```

## Reverify each cycle

- Any required section the year's template adds.
- https://roboticsconference.org/information/authorinfo
