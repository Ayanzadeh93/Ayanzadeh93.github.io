---
name: middleware-review-process
description: Use when Middleware sends an early rejection, reviews, or one of four decisions. Maps each to its clock and its lock. Does not write replies.
---

# Middleware review process

Use this on arrival.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## Decisions and their clocks

| Decision | Then | Clock | Same reviewers |
|---|---|---|---|
| Early rejection | No rebuttal | 2 Feb / 13 July 2027 | |
| Accept | Camera-ready | 7 May / 15 Oct 2027 | |
| Minor revision | List of necessary changes. Accepted only if satisfactory | About a month, same cycle | |
| Major revision | Revision tasks, for the following cycle | Months | To the extent possible |
| Reject | Nothing at Middleware | Full year | |

Big ideas papers get accept or reject. One major revision in a paper's life.

## Reading with the contract box

Take the box from your paper. For each comment ask which line of it the reviewer doubts:

- *Promise*: "does ordering hold after reconnection?" You need an argument or a test.
- *Price*: "overhead?" You need the idle cost.
- *Range*: "only AWS?" You need a second below.
- *Use*: "who would program against this?" You need a second above.
- *Breakage*: "what if the controller dies?" You need the fault run.
- *Contract itself*: "why these promises?" You need the introduction rewritten.
- *Outside the box*: "this exists in product X." You need the comparison by contract.

Comments that touch no line are matters of taste or of type ("not enough novelty" against a deployment paper: point to its criteria).

## Minor or major?

Minor: text, small runs, clarity. About a month. Plan it in the week of the decision, as it may coincide with holidays.

Major: the tasks are the whole of the second review. It satisfactorily fulfils them or not. Estimate each: needs what, could fail how, is the testbed alive? A summer major revision goes to the winter cycle of the next edition. During this time the paper is considered by Middleware, so going elsewhere means withdrawing. Compare with a new venue honestly: known reviewers with a known list are worth a lot.

## After reject

Full year. Put the date in the calendar. Reviews by line of the box tell which venue is next: promise and breakage, DSN or SRDS; range, EuroSys or ATC; use, OOPSLA or ICSE; price, ICDCS.

## Output

```text
[Middleware decision] <x>, type <x>, cycle <x>
[Comments by line] promise <n>, price <n>, range <n>, use <n>, breakage <n>, contract <n>, outside <n>, taste <n>
[Revision] kind <x>, tasks <n>, risky <n>, testbed alive <y/n>, due <date>
[Go / withdraw] <x>
[Lock] until <date> · [Next venue] <x>
```

## Reverify each cycle

- Decision kinds and the lock's length.
