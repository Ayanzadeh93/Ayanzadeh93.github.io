---
name: fast-review-process
description: Use when a FAST early rejection, reviews, or decision arrives. Explains response eligibility, shepherding, and one-shot revision timing. Does not write the response.
---

# FAST review process

Use this when a mail comes from the chairs.

Call: https://www.usenix.org/conference/fast27/call-for-papers

## The stations

1. **Early rejection**, before the response period. You are free to submit elsewhere from that message.
2. **Reviews and response**, three days.
3. **Decision**: accept with a shepherd, one-shot revision for a few that are likely acceptable after changes, or reject.

If you disclosed a recent earlier submission, reviewers saw your summary only after completing their reviews.

## Sorting a storage review

| It says | Underneath | Deciding? |
|---|---|---|
| "Fresh device?" | Doubts all numbers | Yes, answer first |
| "What happens on crash?" | Correctness | Yes |
| "Why not compare with X?" | Fairness | If X is the closest |
| "Only YCSB" | Generality | Often |
| "Where is the cost?" | Drawbacks missing | Yes |
| "Incremental over Y" | Same three cells in your table | Yes |
| "Write amplification by host?" | Measurement | Sometimes |
| "Emulated CXL" | Realism | Depends on claim |
| "Short paper is incomplete" | Wrong category | Cannot be changed now |
| "Anecdotal" (deployed) | Evidence | Add statistics |

Mark what can be answered: in the paper, in the records, by a two-day run on an aged state you still have, or not.

Responses may include new experiments and data in response to a reviewer's request. Prepare to run on the state images that you saved.

## One-shot revision

You receive a summary of merits and a list of necessary changes, with instructions in a few days. It may demand experiments with specific results. The revision goes to the **subsequent deadline**: from spring to fall, from fall to the first deadline of the next FAST, whose proceedings it will appear in. After it, only accept or reject. Meanwhile it is under review, and cannot be elsewhere unless withdrawn.

Decide with a table: required change, days, could it come out wrong, what then. If two rows can come out wrong, talk with all authors before accepting the path.

## Accepted

Shepherd is named in HotCRP. The artifact clock started at the same moment: see `fast-artifact`.

## Rejected

Spring rejections cannot enter fall of the same edition. Look at ATC, EuroSys, VLDB's monthly rounds, MSST, SYSTOR. For the next venue keep the reviews: the 6-month summary may be asked again.

## Output

```text
[FAST stage] early reject / response / one-shot / accept / reject
[Deciding comments] <reviewer: point> · answerable by paper / records / run / not
[One-shot] changes <n>, risky <n>, due <deadline>, go: yes/no
[Shepherd] <name> contacted · [Artifact due] <date>
[Next if rejected] <venue>, cannot return before <date>
```

## Reverify each cycle

- Early rejection timing, one-shot rules, and return rules.
