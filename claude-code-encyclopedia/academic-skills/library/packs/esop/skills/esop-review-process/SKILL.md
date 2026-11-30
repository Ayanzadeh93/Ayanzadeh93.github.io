---
name: esop-review-process
description: Use when ESOP reviews or one of its outcomes arrive. Separates round 1 with revision from the final round 2, and reads doubts on soundness and originality. Does not draft the rebuttal.
---

# ESOP review process

Use this before answering anything.

Call: https://etaps.org/2027/conferences/esop/

## Structure

Program committee and external reviewers. Judged on technical soundness and originality. Rebuttal of three days. Then:

| | Round 1 | Round 2 |
|---|---|---|
| Accept | yes | yes |
| Reject | yes, and not to round 2 | yes |
| Revise | yes: concrete list, due at the round 2 deadline, same reviewers, then accept or reject | no |

In round 2 there is no middle. A paper with one repairable flaw is decided by how convincing the repair looks in the rebuttal.

## First reading: what do they believe the theorem says?

Write for each review the theorem as that reviewer would state it. Compare with yours.

- Same, and they doubt it: soundness.
- Weaker than yours: they missed a part. Presentation, and a risk for originality.
- Stronger than yours: they will find a counterexample, and it will be right about their version. Correct it first.
- Cannot tell: the overview failed.

## Sorting

| Kind | Example | Action |
|---|---|---|
| Unsound | "rule App duplicates the resource" | Try it in the executable rules or prover, today |
| Unclear scope | "does it cover higher-order state?" | Table: yes, no, open |
| Known | "follows from [X]" | Relation with support |
| Unneeded | "why not a monad?" | Separating example |
| Unproved | "Lemma 5 is not shown" | Give the proof |
| Category | "no evaluation" on a fresh perspective | Quote the category |
| Taste | notation | Accept |

External reviewers are often the author of the nearest work. A detailed technical review deserves a detailed technical answer.

## Round 1 revision

A concrete list of requests. Same reviewers. Ten weeks in the 2027 calendar. Make a table: request, what it needs, does a claim change, where in the paper. Work through it in order of danger. Send a change list and a marked copy with the revision.

Do not improve what nobody asked for. The second review compares with the list, and new material opens new questions without a third round.

## Round 1 reject

Round 2 of the same edition is closed. Next: OOPSLA, ICFP, ECOOP, POPL, CSL, CPP, TOPLAS, or next year. If soundness failed, it is the statement that changes, not the venue.

## Round 2 reject

Notified on 22 December. Then POPL is far, ECOOP round 2 and ICFP are near. Keep the LNCS and ACM versions, so that neither direction costs time.

## Output

```text
[ESOP decision] <x> in round <n>
[Theorem as read] same <n>, weaker <n>, stronger <n>, cannot tell <n>
[Suspected unsoundness] tested: holds / repaired / withdrawn
[Comments] scope <n>, known <n>, unneeded <n>, unproved <n>, category <n>, taste <n>
[Revision table] requests <n>, claims changed <n>, due <date>
[Next venue] <x, because of which failure>
```

## Reverify each cycle

- Which round allows revision.
