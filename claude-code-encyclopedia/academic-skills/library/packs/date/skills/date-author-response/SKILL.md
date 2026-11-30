---
name: date-author-response
description: Use when someone expects a DATE rebuttal. None is described, so this covers legitimate chair messages, the camera-ready change list, and pre-empting reviews in six pages. Does not contact reviewers.
---

# DATE author response

The DATE 2027 call has no author response between submission and notification: https://www.date-conference.com/call-for-papers

## Before: answer in advance, in lines

Six pages force economy. Each of these costs one or two lines in the paper and removes a standard objection:

| Objection | Line |
|---|---|
| "Single seed" | "Values are medians of 7 seeds; bars show min and max." |
| "Does it survive routing?" | "After detailed routing the gain is 6.1% (synthesis: 9.4%)." |
| "Run time of your preprocessing?" | "Times include feature extraction." |
| "Training cost?" | "Labels: 310 tool hours, amortized over 40 designs." |
| "Similar designs in training?" | "No design family appears in both sets." |
| "What if it fails?" | "In 3 of 52 cases we fall back to the default flow." |
| "Assumptions of the bound?" | "Assumes non-preemptive DMA; otherwise add B per request." |
| "Why not tool X?" | "Its licence does not permit publication of comparisons." |

Write yours with your numbers. Then check that each line is next to the figure that provokes the question.

## After acceptance: the change list

Accepted authors prepare the camera-ready addressing the reviewers' feedback. Nobody on the pages checks it, so check yourself:

```text
R2 "only synthesis results": added Table III, post-route. Abstract changed from 9.4% to 6.1%.
R3 "compare [17]": added to Table II; [17] is better on 2 of 12.
R1 "font in Fig. 5": redrawn.
Not done: R3 "second node": no access. Limitation stated in Section V.
```

Placeholders. The honest first entry reduces the headline, and that is right: the printed paper is what people cite.

## Messages to the chairs

papers@date-conference.com. Reasons: an error that affects a claim; a missing or swapped review; presenter illness; extended abstract questions; contradictory instructions (the video, for instance). Five lines, with paper number. Not reasons: scores, adding an author, changing order, changing topics.

## After rejection

A one-page plan by root cause, from `date-review-process`. The next venue's reviewers may be the same people. Change what they asked for, visibly, or say in the text why not.

## Output

```text
[DATE response] rebuttal: none
[Pre-empting lines] <n of 8> placed beside their figures
[Change list] done <n>, not done <n with reason>, headline changed <x -> y>
[Chair message] none / <reason>
[Plan after rejection] roots <x>
```

## Reverify each cycle

- Whether a response phase appears.
