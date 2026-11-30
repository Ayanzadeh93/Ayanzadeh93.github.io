---
name: mobisys-author-response
description: Use when writing the MobiSys rebuttal of at most 500 words. Limits it to facts, answers, and results that directly address reviews. Does not promise what April cannot deliver.
---

# MobiSys author response

Use this when reviews are visible, 8 to 12 February 2027, 23:59 AoE. Only papers that reached the second round get one.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

## What the call permits

- Correcting factual errors in reviews.
- Responding to specific questions.
- New experiments or work since submission, only if they directly address reviewer feedback.
- Promising results that are expected by the camera-ready deadline, 14 April 2027.

Limit: 500 words.

## Spend the words

Five hundred words is about six answers. Give the first 250 to the one or two points that decide the paper. Do not thank in three sentences.

```text
R1, R3: performance while walking (R1-Q2, R3 weakness 1).
  Figure 11b reports walking; the caption says "mobile", which we will change.
  Since submission we also ran 6 new people outdoors: median error 5.1 cm
  against 4.4 cm indoors. We will add this as a row of Table 3.

R2: "same as [authors' 2024 paper]".
  That system needs a paired anchor. This one does not. Section 4.2 is new.
  The shared part is the chirp, Section 3.1.

R2: ethics.
  Approved before collection. The approval covers sharing. We will state this in 5.1.
```

Replace every number with yours. Shape of each item: who, what, the fact with its place, what changes.

## A promise is a test

Anything promised may become a shepherd's condition. Before writing "we will add", answer: who does it, with which unit, approved by whom, done by which day in March? If any is missing, do not promise. Offer the narrower claim instead.

## New results

Use the same protocol as the paper, or say what differed. A quick run on one friend is worse than none. Say n. Say whether the approval covers the new people. If it does not, you may not run it.

## Tone, with names visible

Reviewers know you, and you do not know them. Do not guess. Do not appeal to your record, other reviewers' scores, or a deadline. Do not disclose the work to committee members by another route: that creates a conflict of interest.

```bash
wc -w rebuttal.txt                       # 500 or fewer, as the system counts
grep -nEi 'clearly|obviously|as we (already )?(said|stated)|unfortunately the reviewer' rebuttal.txt
```

## Skip

Typos, requests for citations (just add them), matters of taste, and extra features. One line at the end: "We will fix all minor points."

## Output

```text
[MobiSys rebuttal] words <n> of 500
[Decisive points] <reviewers: point> -> <fact, place>
[New results] <n people/devices, same protocol: yes/no, approval: yes/no>
[Promises] <item -> person, unit, date before 14 April>
[Left out] <list>
```

## Reverify each cycle

- The window, the limit, and what may be included. They change from year to year.
