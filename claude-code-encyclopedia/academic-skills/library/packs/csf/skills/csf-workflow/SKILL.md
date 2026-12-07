---
name: csf-workflow
description: Use when picking a CSF 2027 cycle, planning proofs and text toward 28 January 2027, or timing a major revision or resubmission across cycles. Does not prove anything.
---

# CSF workflow

## The three cycles of 2027

| Cycle | Submission | Notification | State on 2026-12-07 |
|---|---|---|---|
| Summer | 3 August 2026 | 7 October 2026 | finished |
| Fall | 15 October 2026 | 14 December 2026 | in review |
| Winter | 28 January 2027 | 5 April 2027 | open |

Times are AoE. The symposium is 13 to 17 September 2027 in Tokyo.

## What each outcome means for planning

- **Accept**, sometimes with shepherding for minor changes.
- **Major revision**: resubmit within the following two cycles with a writeup; the same reviewers as far as possible; the next decision is accept or reject only.
- **Reject**: may return at any time, with conditions.

For a Fall paper receiving major revision on 14 December, the following cycles are Winter 2027 (28 January) and then the first cycle of the next edition, whose date the 2027 pages do not give. Aim for 28 January unless the work requested is large, and ask the chairs about the second slot before counting on it.

## The 11-month rule

A rejected paper resubmitted within 11 months of its last deadline must include the previous reviews and an explanation of how concerns were addressed, as supplementary material. Without both it is desk rejected. A paper rejected from the Summer or Fall 2026 cycle and returning on 28 January is plainly inside that window.

## Reserve reviewer: sort this out early

At least one senior author of each paper commits to review up to 3 papers if called, in this cycle or a later one. Senior means a PhD obtained before 2024, or a full-time industry position at any point before 2024 without being a degree student after 2024. The nominee needs a current TPMS profile and gives DBLP and Google Scholar links where they exist. Exempt: papers whose authors are all non-senior, or with a CSF 2027 PC member as author. Ask the senior co-author weeks before, not on the deadline night.

## Seven weeks to 28 January

| Week of | Work |
|---|---|
| 7 Dec | Freeze definitions and main theorem statements |
| 14 Dec | Proofs; note every assumption used |
| 21 Dec | Mechanisation or tool runs; half the team is away |
| 4 Jan | Complete draft with appendix |
| 11 Jan | Second reader checks proofs; ethics statement |
| 18 Jan | Cut to 12 pages, anonymize, package scripts |
| 25 Jan | Upload by the 26th, keep two days spare |

## Dependency to watch

Definitions change last in bad schedules and first in good ones. Any edit to the adversary model after week two means rechecking every theorem, so log such edits and who rechecked.

## Output

```text
[CSF cycle] summer / fall / winter, due <date>
[Status] new / major revision of <number> / resubmission of <cycle>
[Reserve reviewer] <name> / exempt because <reason>
[Frozen] definitions <date>, theorems <date>
```

## Reverify each cycle

- Cycle dates, revision window, resubmission rule, reviewer duty.
