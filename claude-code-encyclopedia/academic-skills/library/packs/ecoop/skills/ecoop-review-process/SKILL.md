---
name: ecoop-review-process
description: Use when ECOOP reviews, a response window, or one of three outcomes arrive, including a revision that can return at any later round. Plans the next step. Does not write replies.
---

# ECOOP review process

Use this on the day something arrives.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## The mechanism

Double-anonymous until acceptance. Reviews come before the committee meeting, with a response period. Outcome: accept, reject, revise. The chairs aim to give a revision to the reviewers of the original. The call warns that the length of feedback does not grow with the length of the paper.

Reviewers write their reviews themselves and do not use AI tools, even for summaries. Confidential material is not shared with AI tools. This holds for author responses and discussion as well. If you serve as reserve reviewer it binds you.

Members of the artifact committee: the artifact page says some will also provide paper reviews.

## What kind of doubt

| Comment | Really asks | Where the answer is |
|---|---|---|
| "Why not encode it in X?" | Is the construct needed? | The separating program |
| "Does it interact with generics, exceptions, inheritance?" | Is the core too small? | Formal gap paragraph |
| "Case T-App is unclear" | Is the theorem true? | Proof, now |
| "Only three case studies" | Is it general? | Selection rule |
| "Hard to read" | They lost the thread on page n | Find n |
| "Not research" | Category misread | Category text |
| "Where is the implementation?" | Absence of supplement | One sentence |

A doubt on truth comes first. Try the suspicious case with fresh eyes before defending it. If it is wrong, find if the theorem survives with a repaired premise. An honest correction with a repaired statement has saved papers here. A defence that fails in discussion has not.

## Category matters

Reviews of an experience paper that ask for novelty are answered by the category. Reviews of a pearl which ask for evaluation as well. But if all reviewers misread it, page 1 did not say which it is.

## Revise

You get requests. No deadline but "any later round". Estimate and choose:

| Request | Work | Changes a claim? | Fits in 25 pages? |
|---|---|---|---|

The last column is special. Every request adds text, and the final paper does not grow. Decide for each what leaves in exchange.

Return in the next round if you can: same people, fresh memory. Include a cover note and a marked copy.

## Reject

The immediate next round is open only to a paper that differs sufficiently. Otherwise it can be desk-rejected. Round 1 to Round 2 is two weeks after notification, so a real change is unlikely. OOPSLA, ESOP, ISSTA, SAS, CC, or TOPLAS, according to what failed. Keep LIPIcs source: ACM layouts are easy to reach from it and back.

## Accept

Compute the 25-page cut on the same day, register the artifact plan, and decide about TOPLAS.

## Output

```text
[ECOOP decision] accept / revise / reject · round <n>
[Doubts] truth <n>, need <n>, core size <n>, generality <n>, reading <n>, category <n>
[Suspicious case rechecked] holds / repaired: <premise>
[Requests] <n>, text in <n> pages, text out <n> pages
[Return] round <x> with same reviewers likely
[After reject] <venue>, next round only if <difference>
```

## Reverify each cycle

- Outcomes and what "sufficiently differ" is taken to mean.
