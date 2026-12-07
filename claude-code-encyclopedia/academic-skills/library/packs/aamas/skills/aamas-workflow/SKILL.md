---
name: aamas-workflow
description: Use when planning an AAMAS submission or running the days left in the 2027 cycle: OpenReview accounts, abstract, reciprocal reviewer, paper, rebuttal, camera-ready. Sets order and owners. Does not write text.
---

# AAMAS workflow

## The 2027 main-track calendar

| Step | Date, end of day AoE | State on 7 December 2026 |
|---|---|---|
| OpenReview account for every author | 17 September 2026 | past |
| Abstract, with reciprocal reviewer or exemption | 1 October 2026 | past |
| Paper; reviewer must have accepted | 8 October 2026 | past |
| Rebuttal | 20 to 24 November 2026 | past |
| Reviewers update after rebuttal | to 3 December 2026 | past |
| Notification | 21 December 2026 | 14 days away |
| Camera-ready | 25 January 2027 | ahead |
| Conference in Hanoi | 3 to 7 May 2027 | ahead |

The home page shows several past dates struck through. The dates above are from the call page and reviewer guidelines. The home page lists a tentative early registration deadline of 17 March 2027.

## Shape of a full cycle, for planning the next one

The 2027 pattern had two fixed offsets that the instructions state: abstracts one week before papers, and OpenReview accounts two weeks before abstracts. Do not assume next year's calendar; read it when posted.

A working schedule counted back from the paper deadline:

- Ten weeks: area chosen, claim written in one sentence, game, environment or testbed fixed.
- Seven weeks: proofs sketched or training and simulation code run end to end on a small instance.
- Four weeks: final experiment matrix launched. Multiagent runs multiply by seeds, opponents and population sizes, so they run long.
- Three weeks: every author has a working OpenReview account. A late profile from one external co-author blocks the whole paper.
- Two weeks: full draft at 8 pages; abstract of about 100 to 300 words ready.
- One week: abstract registered with title, authors, area, keywords and reviewer.

## What freezes at the abstract deadline

The 2027 Q&A says title, abstract, author list, subject areas and reciprocal reviewer should not change substantively after the abstract deadline. Small editorial fixes and author order can be corrected; adding or removing authors cannot. After the paper deadline nothing at all changes, typos included. After acceptance the author list and order cannot be altered.

## The reciprocal reviewer clock

Naming a person is not enough: at least one named, qualified author must accept the reviewer invitation in OpenReview by the paper deadline. Qualified means a PhD in computer science or close, or a PhD student in the third year or later with at least three peer-reviewed publications in relevant venues. Accepting commits that person to the reviews and the post-rebuttal acknowledgment, and failure can sink the paper. Put those reviewing weeks on their calendar.

## Output

```text
[AAMAS plan] today <date>, next hard date <date>
[Frozen] title, authors, area, reviewer: yes / no
[Reviewer] <name>, accepted yes / no, review weeks booked yes / no
[Owners] theory, runs, text, supplement
[Next three actions] <list>
```

## Reverify each cycle

- Every date and both offsets.
- Reciprocal reviewer qualification and exemption wording.
