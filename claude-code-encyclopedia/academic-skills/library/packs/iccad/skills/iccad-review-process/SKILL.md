---
name: iccad-review-process
description: Use when anticipating or reading ICCAD reviews under double-blind review with a rebuttal, and the questions EDA reviewers raise by topic. Does not predict scores.
---

# ICCAD review process

## What was stated for 2026

- Double-blind review.
- Regular papers are reviewed as finished papers; preliminary ones are at a disadvantage.
- Reviews are shared with authors for a rebuttal, and include items headed "Rebuttal questions for authors".
- Notification about three weeks after rebuttals close.

The pages read do not publish review criteria, a scoring scale, the number of reviewers or an acceptance rate. The rebuttal instructions show an example submission with four review links; do not read that as a promise.

## Typical attacks by area (judgment)

| Area | Question likely to arrive |
|---|---|
| Physical design | Post-route numbers? Congestion and DRC? Larger designs? |
| Logic synthesis | After mapping, or only node counts? Runtime on the big ones? |
| Verification | Soundness argument? Instances solved by baseline and lost by you? |
| Analog | Across corners and mismatch? How much manual setup remains? |
| AI accelerators | Same precision and process node? Memory included in energy? |
| AI for CAD | Generalisation to unseen designs? Cost of data? Plain heuristic baseline? |
| Security | Stated attacker? Adaptive attacker? Overhead? |
| Emerging devices | Which device model, and how far from fabricated data? |

## Self-review in one hour

Give a colleague from a different EDA sub-area the paper. Ask them to write: problem in one line, the comparison they trust least, and the number they would quote. If the number they pick is not your headline, rework the results section.

## Sorting real reviews

```text
A  answerable from the paper: point to it
B  answerable with data you already have
C  needs a new run that fits in the rebuttal window
D  needs a different study
E  about fit or novelty
```

Work A and B first. For D, concede the scope.

## After the decision

Accepted: the camera-ready may include reviewer-demanded changes and error corrections, little else. Note each demand now.

Rejected: DATE, DAC and ASP-DAC cycles differ through the year; check which is open and fix the largest D item before reusing the text.

## Awards

The 2026 call describes the William J. McCalla ICCAD Best Paper Award for two papers, chosen from nominations by area selection committees and announced at the opening session. A separate award honours a paper from ten years earlier.

## Reading harsh remarks

A reviewer who says "incremental" usually means the difference from one specific paper is unclear. Find that paper in their comments and answer with the table of differences.

## Rehearsing the finished-paper standard

Because the call says preliminary submissions are at a disadvantage, search your draft for the marks of one: "we plan to", "future experiments will", a results table with dashes, a benchmark subset chosen "for brevity", or an algorithm step that is still done by hand. Each is either finished before the deadline or stated openly as a limitation of scope.

## Output

```text
[Reviews] <n> · rebuttal questions <n>
[Bins] A <n> B <n> C <n> D <n> E <n>
[Biggest risk] <one>
[Plan] rebuttal / camera-ready list / retarget
```

## Reverify each cycle

- Review model, rebuttal dates, award wording.
