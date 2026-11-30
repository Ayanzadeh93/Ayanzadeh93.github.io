---
name: recsys-review-process
description: Use when RecSys reviews arrive, before the 500-character rebuttal. Separates factual errors from opinions, because only the former may be answered. Does not write the rebuttal.
---

# RecSys review process

Use this with the reviews open and the rebuttal box closed.

Call: https://recsys.acm.org/recsys26/call/

## The process (2026)

At least three committee members and a senior member. Criteria: relevance, originality, rigor, impact, and replicability. Reviews go to authors, a short rebuttal follows, then discussion and decision. Papers may be rejected without a full review if out of scope, incomplete, or unsupported. The reproducibility track had no rebuttal in the schedule, but its chairs may email technical questions.

## One test for each sentence

Ask: *can I show it is false using only the submitted PDF?*

| Comment | False by the PDF? | Rebuttal |
|---|---|---|
| "Baselines were not tuned" and Table 2 gives ranges | Yes | Eligible |
| "Only one dataset" and there are three | Yes | Eligible |
| "Random split" and 4.1 says global time | Yes | Eligible |
| "Misunderstands exposure as preference" where you define them | Yes, a misconception | Eligible |
| "Should compare with X" | No | Not eligible |
| "Novelty is limited" | No | Not eligible |
| "Please add a user study" | No | Not eligible |
| "Not significant" without a stated error | No | Not eligible |
| "Why not full ranking?" where you did full ranking | Yes | Eligible |

Most reviews contain no eligible sentence. Then nothing is sent, and this is normal.

## Choose

From eligible ones keep those a score rests on. A wrong count of datasets that no score depends on is not worth characters. Order by reviewer confidence times effect.

Give each a location: page, section, table, line. If the location is hard to find, the paper is partly to blame. Note it for the next version.

## What reviews here often mean

- *"Evaluation does not support the claim."* Alignment. Shrink the claim.
- *"Incremental."* The assumption removed was not stated.
- *"Reproducibility concerns."* Filters, splits, budget.
- *"Limited relevance."* Recommendation was not the subject.
- *"Ethics."* Missing statement, or a group harmed.

## After the decision

Accepted: registration and camera-ready have close, strict dates. Rejected: the misunderstood sentences become the first edits, and the not-eligible ones are the real list.

## Output

```text
[RecSys reviews] n <x> · eligible sentences <n>, score depends on <n>
[To answer] <reviewer: false statement -> place in PDF>
[Nothing to send] yes/no
[Real list for next version] alignment, novelty, protocol, relevance, ethics
[Unclear places] <section>
```

## Reverify each cycle

- Whether rebuttal is still limited to factual errors, and the window.
