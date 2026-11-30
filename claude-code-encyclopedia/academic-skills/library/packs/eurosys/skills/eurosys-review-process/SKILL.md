---
name: eurosys-review-process
description: Use when interpreting EuroSys reviews, a tentative accept, a revise and resubmit offer, or a rejection with its lock. Turns comments into a decision. Does not write the reply.
---

# EuroSys review process

Use this in the first hour after reviews or a decision arrive.

Call: https://2027.eurosys.org/cfp.html

## How it runs

Double-blind. Mostly by the program committee, with limited use of outside reviewers. Reviews become visible, two days later the response is due, then discussion and notification about three weeks after. Accepted papers are shepherded, and acceptance stays **tentative until the shepherd approves**.

The call does not describe early rejection, the number of reviewers, or a numerical scale. Read what HotCRP shows and do not import habits from other conferences.

## Sort each comment by criterion

| Criterion | Typical comment | What can move it |
|---|---|---|
| Novelty | "this is X applied to Y" | The assumption X needs and Y breaks |
| Significance | "who has this problem?" | A number already in the paper |
| Interest | "incremental" | Rarely anything in a response |
| Clarity | "I could not follow Section 4" | A pointer, and a rewrite later |
| Relevance | "better at ___" | The area list |
| Correctness | "what if the leader dies between 3 and 4?" | A precise answer now |

Work first on correctness: one open correctness doubt outweighs three mild novelty ones. Then on factual errors, then on questions.

## Two readings

Read once for what they say, then for what they believed. A reviewer who asks for an experiment you have printed did not find it. A reviewer who misstates the failure model tells you that Section 3 is written wrong even if every word is right. Record both, because the second type is fixed in the paper.

## Revise and resubmit

Offered when a paper is close. With it comes a list of specific concerns. The revised paper goes to the following cycle, counted as if submitted at that later deadline. Success is not guaranteed. If it is rejected, it cannot go to the cycle after.

Estimate before accepting:

| Concern | Needs | Days | Could it come out against us | Hardware there |
|---|---|---|---|---|

If one row could come out against you and the claim would fall with it, run that row first, in the first week, and decide after.

## Reject

Not eligible for the immediately following cycle. From a spring rejection the fall is closed. Other venues are open at once. Choose by which criterion failed: novelty, ATC or an experience paper; significance, a venue of the area; correctness, nowhere until fixed; clarity, anywhere after a rewrite.

Keep the reviews in the repository. Committees overlap, and the same person may get the paper again. A changed paper that answers the old review is noticed in a good way.

## Shepherd

Tentative means what it says. Reply within a day with a plan, agree on the list in writing, send a marked copy. Do not add material that was not asked for.

## Output

```text
[EuroSys decision] <x> · cycle <x>
[Comments] correctness <n>, facts <n>, questions <n>, other <n>
[Misbelief found] <what they believed -> section to fix>
[Revise offer] rows <n>, riskiest <x> run first · accept / decline
[Lock] not eligible <cycle> · [Next] <venue, criterion that failed>
[Shepherd] list agreed <date>
```

## Reverify each cycle

- Outcomes, lock, and revision rules.
