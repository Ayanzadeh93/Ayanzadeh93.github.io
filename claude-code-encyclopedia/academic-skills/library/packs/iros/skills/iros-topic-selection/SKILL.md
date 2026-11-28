---
name: iros-topic-selection
description: Use when deciding whether a paper belongs at IROS rather than ICRA, RSS, or CoRL. Tests that the claim is about a robot or an intelligent robotic system, and labels simulation as simulation. Does not audit the PDF.
---

# IROS topic selection

Use this before a draft exists. The PDF audit is `iros-submission`.

Call: https://2026.ieee-iros.org/contribute/call-for-papers/

IROS is the IEEE/RSJ conference on intelligent robots and systems. A contribution can be a system, a planner, a perception method on a robot, or a field result. It still has to say what the robot does.

## The claim test

Write one sentence: the robot does X, in the real world or in a named simulator. If there is no robot and no control or system claim, it is not an IROS paper.

A learning method with no robot belongs at CoRL only if the claim is robot learning, or at an ML venue if it is the algorithm alone. A short scientific result aimed at a small program belongs at RSS. A manipulation or automation system paper is the usual IROS fit. Do not send the same PDF to two of these while both are under review.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| No robot, no system, and no stated simulation | Reviewers have no IROS question | Name the platform, or move the paper |
| Simulation numbers written as a field deployment | The claim is false | Label the simulator and the version |
| The same manuscript aimed at ICRA in the same review window | Dual submission if both are under review | Pick one. Confirm both calls |
| A video used as the only statement of the contribution | The paper has no claim | Put the claim in the first page |

## Output

```text
[IROS topic] submit / move
[Claim] <one sentence>
[Evidence setting] robot / named simulation / missing
[Better venue] IROS or <other>
```

## Reverify each cycle

- Whether IROS still has no RA-L joint track. The 2026 call says that option is gone.
- ICRA, RSS, and CoRL deadlines if the fallback is one of those.
- https://2026.ieee-iros.org/contribute/call-for-papers/
