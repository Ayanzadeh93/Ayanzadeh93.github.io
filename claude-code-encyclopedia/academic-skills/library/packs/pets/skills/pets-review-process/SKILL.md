---
name: pets-review-process
description: Use when reading PoPETs quick rejects, early rejects, reviews, meta-reviews, and the revise decision with its editor. Plans schedule and eligibility. Does not write rebuttals.
---

# PETS review process

Use this when a message from the editors arrives.

Process: https://petsymposium.org/reviews-2027.php

## What each word means

| Outcome | Meaning | Next |
|---|---|---|
| Desk reject | Rule broken | Repair, next issue. No appeal |
| Quick reject | Scope, quality, or too little changed. Unanimous | Appeal as the mail says, or other venue |
| Early reject | At least two reviews, all reject | No rebuttal. Skip one full issue |
| Accept | Fine, or minor changes trusted to you | Camera-ready. Not checked again |
| Revise | They would like to publish it | Interactive revision |
| Reject | Novelty, contribution, fatal flaw, scope | Skip one full issue, summary of changes |

No "accept if room": the number of accepted papers is not considered. So arguments about comparison with other papers are useless.

## Reading the meta-review

Associate editors write it after discussion, and it should give a **concrete list** of revisions, as explicit as possible. It is the contract. Individual reviews are context.

Sort the list:

| Criterion | Kind | Evidence wanted | Feasible in one month? | Might fail? |
|---|---|---|---|---|
| | text / experiment / analysis / proof | | | |

Requests are meant to be possible in one month and always within four.

## Revise: the first three days

1. Read the list with all authors. Mark anything unclear.
2. Ask the revision editor about unclear items. They are there for it, "to prevent unnecessary work".
3. Propose a schedule: early deadline (one month, same issue) or final deadline (four months, next issue). Missing the early one is not fatal.
4. Put the item that might fail first in the schedule.

Intermediate drafts may be sent without limit, each with a summary of changes and a diff. Send the risky item alone as soon as it exists. A failed experiment in week 2 with three months left is a conversation. In the last week it is a rejection.

The paper remains under review. To go elsewhere withdraw formally.

## Reject

Which kind? *Fatal and nontrivial flaw*: repair or stop. *Contribution*: another framing, or another venue. *Scope*: page 1 and the applied pages. *Unpredictable*: they could not write a list, which often means the claim is unclear.

A resubmission has the 12 pages again and needs substantial change, otherwise the quick review will stop it.

## Reviews by discipline

A cryptographer, a user researcher, and a lawyer may contradict each other. Look at who asks, find the row of the who-learns-what table they read, and answer within it. Contradictions are settled by the meta-review.

## Output

```text
[PETS decision] <x>, issue <n>
[Criteria] text <n>, experiments <n>, analysis <n>, proofs <n>; might fail <n>
[Unclear] asked editor on <date>
[Schedule] early <date> / final <date>, risky first
[Eligible again] issue <n> · [Other venue] <x>
[Withdrawal] needed / no
```

## Reverify each cycle

- Outcomes, appeal path, skip rule.
