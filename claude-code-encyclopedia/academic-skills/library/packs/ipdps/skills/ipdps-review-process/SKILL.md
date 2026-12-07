---
name: ipdps-review-process
description: Use when interpreting IPDPS two-round decisions: early reject, rebuttal, accept, revise or reject, and what each criterion probes in a parallel computing paper. Does not reply to reviewers.
---

# IPDPS review process

## The sequence

1. Double-anonymous review by the program committee.
2. Some papers receive an early-reject notice and are not invited to respond.
3. The others answer reviewers' questions.
4. First-round decision: accept, revise or reject.
5. Revise: new version plus cover letter, reviewed again, then accept or reject. The call says papers are rejected if reviewers judge their issues were not satisfactorily addressed.

For 2027 those steps fall on 30 November, 30 November to 3 December, 18 December, 18 January and 2 February.

## Criteria and what they probe

| Criterion named | Question to put to your own draft |
|---|---|
| Originality | Which insight is not in the closest paper? |
| Correctness | Does the bound hold under the stated model? Is the timing boundary the same on both sides? |
| Technical strength | Would a stronger baseline erase the gain? |
| Significance and impact | Whose workload or system changes? |
| Presentation | Can the algorithm be reimplemented from the text? |
| Interest and relevance | Is the parallel or distributed aspect central? |

## Reading a revise

A revise is a contract with listed terms. Extract each request, label who asked, and write the acceptance test: what must exist in the new version for that reviewer to tick it. Distinguish "must" from "consider". When unsure, ask the chairs through the channel in the decision message.

## Early reject

No response is invited. Read the reviews a week later, then separate fit problems (wrong track, thin parallel content) from evidence problems (scale, baselines). Do not resubmit the identical text elsewhere with the same weaknesses.

## Reject after rebuttal

Check where the reviewers' concern stayed open. Often the answer promised an experiment rather than showing one. Plan the next venue around finishing it. Verify that venue's dates and double submission rule on its own site.

## Predicting trouble

Before submission, ask a lab member to review with only 45 minutes. Record the first point where they lose the thread. In parallel algorithms papers this is often the jump from model to implementation; in systems papers it is the workload description.

## Awards

The committee selects Best Paper finalists and one winner. The open-source award runs through its own committee for accepted papers that opt in.

## Conflicting reviews

When one reviewer asks for more theory and another for more experiments, answer both with the smallest addition that closes each concern, and say in the letter how space was found. Do not silently drop content a third reviewer praised.

## Output

```text
[Stage] first round / rebuttal / revise / final
[Decision] <value>
[Open concerns] <n> by criterion
[Plan] revise list / next venue
```

## Reverify each cycle

- Rounds, criteria, and which papers get a response.
