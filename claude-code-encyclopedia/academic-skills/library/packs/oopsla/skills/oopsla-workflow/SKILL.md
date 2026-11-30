---
name: oopsla-workflow
description: Use when ordering an OOPSLA paper across its two rounds: claim freeze, reserve reviewer, upload, response, minor or major revision, artifact, and camera-ready. Does not write those files.
---

# OOPSLA workflow

Use this to sequence the work. Hand off to the stage skill instead of doing that stage here.

Dates move. Read them before putting a day on a calendar: https://2027.splashcon.org/track/splashoopsla2027

## The 2027 calendar (AoE)

| Step | Round 1 | Round 2 |
|---|---|---|
| Submission | 14 Oct 2026 | 7 Apr 2027 |
| Author response | 1 to 5 Dec 2026 | 15 to 19 Jun 2027 |
| Decision | 18 Dec 2026 | 2 Jul 2027 |
| Minor revision due | 22 Jan 2027 | 30 Jul 2027 |
| Decision on the revision | 12 Feb 2027 | 13 Aug 2027 |
| Camera-ready | 5 Mar 2027 | 27 Aug 2027 |

The call says all deadlines are firm. It lists no separate abstract registration. Confirm on HotCRP before you rely on that.

## Order of work

1. Freeze the claim and choose the round with `oopsla-topic-selection`.
2. Three weeks out, name the reserve reviewer. That person must register on TPMS with their HotCRP address and upload 5 to 10 papers. An exceptional exemption must be cleared with the chairs at least three days before submission.
3. Two weeks out, count submissions per author. An exception to the limits has to be requested at least one week before the deadline.
4. Lock the evidence with `oopsla-experiments` and log it with `oopsla-reproducibility`.
5. Write the Data-Availability Statement with `oopsla-artifact` before upload. It is part of the initial submission.
6. Run `oopsla-submission` in the last week, and again on the final PDF.
7. Read the artifact call the day you submit. Artifact submission follows the decision closely.
8. Response with `oopsla-author-response`, then branch on the decision.

## Branch on the decision

| Decision | What is open to you |
|---|---|
| Accept | Artifact, then camera-ready |
| Minor revision | Revise by this round's revision date, or wait for the next round. You may submit an artifact now |
| Major revision | Wait for the next round. This round's revision date is closed to you, and so is its artifact evaluation |
| Reject | Not Round 2 of the same year if this was Round 1 |

A paper with a revision decision is still under review until you withdraw it. Sending it elsewhere breaks the policy. Withdrawing means the next submission is a new paper, possibly with new reviewers and no history.

## What slips

| Finding | Result | Fix |
|---|---|---|
| Nobody registered as reserve reviewer | Desk reject is possible | Settle the name in step 2 |
| A poor review by your reserve reviewer | Your own paper can be desk-rejected | Choose someone with time in the review period |
| The artifact started after the decision | It misses the evaluation window | Build it during review |
| A major-revision paper rushed to this round's date | Not allowed | Plan for the next round |

## Output

```text
[OOPSLA workflow] <stage> · round <1 or 2>
[Frozen claim] yes/no
[Reserve reviewer] <name> · TPMS done: yes/no · or exempt because <reason>
[Next skill] oopsla-<stage>
[Next date] <date, AoE, and the page it came from>
```

## Reverify each cycle

- Every date in the table.
- The reserve reviewer rule and its exemptions.
- Whether the revision rules are still the same four outcomes.
