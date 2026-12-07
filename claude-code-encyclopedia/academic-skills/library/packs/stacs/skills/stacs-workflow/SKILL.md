---
name: stacs-workflow
description: Use when planning a STACS submission from open question to final version, including proof freezing, arXiv timing, the rebuttal window and what to do after the decision. Gives dates and an order of work. Does not write proofs.
---

# STACS workflow

## The 2027 calendar

| Step | Date (AoE, UTC-12) |
|---|---|
| Paper submission | 11 October 2026, 23:59 |
| Rebuttal | 30 November to 3 December 2026 |
| Notification | 22 December 2026 |
| Final version | listed as TBA when read |
| Conference | 8 to 12 March 2027 |

Source: https://events.gwdg.de/event/1460/overview. The pages show no separate abstract deadline. As read on 7 December 2026, submission and rebuttal are over and decisions are pending. A new paper is therefore aimed at a later STACS, whose dates are not on any page read. Earlier posted plans can differ from the final ones, so copy dates only from the live event page of the edition you are targeting.

## If you are waiting for 22 December

- Draft the camera-ready edits now from the three reviews you already have.
- Prepare the next venue's version in case of rejection, on a branch, without submitting it anywhere while STACS still holds the paper.
- Check travel documents early; March is close.

## Order of work for a proof paper

1. **State sheet.** One file with every theorem and lemma, its hypotheses and its status: guessed, sketched, written, checked by a coauthor who did not write it.
2. **Dependency graph.** Draw which lemma uses which. The longest path is your schedule.
3. **Write the technical core first**, the introduction second. Introductions written early promise theorems that later shrink.
4. **Cut to 15 pages** by moving whole proofs, never by compressing them into unreadable ones.
5. **Anonymity pass** and format check.
6. **Cold read** by someone outside the project who gets only the first six pages.

## What to do when the proof breaks late

Shrink the claim honestly: weaken the bound, restrict the graph class, or turn a theorem into a conjecture with the partial result proved. A paper with a smaller true statement can still be accepted. A paper with a gap found by a reviewer usually cannot be repaired in a rebuttal of a few days.

| Break found | Time left | Move |
|---|---|---|
| Constant or log factor wrong | any | Fix the statement everywhere, including the abstract |
| One case of a case analysis missing | over a week | Prove it; if not, add the hypothesis that excludes it |
| Main reduction fails | under two weeks | Hold the paper |

## arXiv timing

The call strongly encourages authors to post their submitted papers on the web or arXiv. Posting a named full version is therefore compatible with the anonymous submission. A practical choice is to post on the day of submission, so the priority date and the reviewed text match.

## Output

```text
[STACS plan] edition <year>, stage <idea/writing/checking/rebuttal/waiting>
[Next deadline] <date, AoE> (<days>)
[Longest unproved path] <lemma chain>
[Owners] pdf, form, rebuttal, final
[Risk] <one> [Action today] <one>
```

## Reverify each cycle

- Every date; whether an abstract deadline has appeared.
- Final version date, which was TBA for 2027.
