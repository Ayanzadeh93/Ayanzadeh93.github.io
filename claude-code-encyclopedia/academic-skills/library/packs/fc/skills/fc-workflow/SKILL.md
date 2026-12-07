---
name: fc-workflow
description: Use when scheduling work toward a Financial Cryptography deadline, notification, pre-proceedings version and conference, including disclosure and ethics lead times. Gives an order of work. Does not submit anything.
---

# Financial Cryptography workflow

## The FC27 calendar

| Step | FC27 date | State on 2026-12-07 |
|---|---|---|
| Workshop proposals | 1 September 2026 | past |
| Paper submission | 24 September 2026, marked firm, 23:59 AoE | past |
| Paper notification | 12 November 2026 | past |
| Final pre-proceedings papers | 22 December 2026 | open for accepted authors |
| Conference | 8 to 12 February 2027 | ahead |

The submission site showed its deadline as 25 September 2026, 11:59:59 UTC, which is the same instant as the end of 24 September AoE (UTC-12).

Sources: https://fc27.ifca.ai/cfp.html · https://submit.inf.unibe.ch/fc27/deadlines

## What the next cycle probably looks like, and how not to rely on it

FC26 and FC27 both closed submissions in mid to late September, for meetings early in the following year. Plan a mid-September readiness date for FC28 as a working assumption, then replace it the day the call appears. No FC28 page could be read on 2026-12-07.

## Disclosure sets the real start

If the paper reports a vulnerability, the ethics page considers a disclosure window of 45 to 90 days ahead of publication consistent with authors' obligations. Disclosure need not happen before submission, but the submitted version must discuss the steps taken or planned. With submission in September and a conference in February, counting back 90 days from public appearance lands in autumn. Report early anyway: a vendor reply strengthens the paper.

Longer embargoes are for exceptional cases where the affected party gives convincing evidence. If a vendor asks for six months, write to the program chairs before submitting.

## Backwards plan for a September-style deadline

| Weeks out | Theory or protocol paper | Measurement or attack paper |
|---|---|---|
| 12 | Model and property written down | Ethics review filed, data sources agreed |
| 9 | Main proof sketched, comparison table drafted | Collection running, vendors identified |
| 6 | Full proofs, a second person reading them | Analysis frozen to a data cut-off |
| 4 | Introduction and related work | Disclosure sent, figures final |
| 2 | Page-limit pass, appendices separated | Anonymisation pass on text, code and addresses |
| 1 | Outside reader, conflicts entered | Outside reader, conflicts entered |

## Rejected? The next stops

A November decision leaves room for spring and summer security and cryptography deadlines. Revise before moving: the same reviewers serve several committees. FC27 also invited some unaccepted regular and short papers to present as posters, so read the notification fully before planning the resubmission, and ask yourself whether a poster appearance affects the next venue's novelty rules. The pages read do not say whether a poster abstract appears in the proceedings.

## Output

```text
[FC plan] target edition <year>, deadline <date or assumed>
[Critical path] <proof / data / disclosure / ethics review>
[Disclosure] not needed / sent <date> / to send <date>
[Owners] claims, evidence, ethics, file
[Next action] <one>
```

## Reverify each cycle

- Every date, the time zone, whether a grace period is announced.
