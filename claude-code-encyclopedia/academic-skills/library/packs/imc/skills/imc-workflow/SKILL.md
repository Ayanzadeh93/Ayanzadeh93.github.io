---
name: imc-workflow
description: Use when planning an IMC paper around measurement windows, IRB and disclosure lead times, two cycles, rebuttal, one-shot revision, and shepherding. Does not write.
---

# IMC workflow

Use this before the first packet, because some steps cannot be done afterwards.

Call: https://conferences.sigcomm.org/imc/2027/cfp/ · Instructions: https://conferences.sigcomm.org/imc/2027/submission-instructions/

## Dates, AoE

| Step | Cycle 1 | Cycle 2 |
|---|---|---|
| Register with abstract | 10 Nov 2026 | 31 Mar 2027 |
| Paper | 17 Nov 2026 | 7 Apr 2027 |
| One-shot revisions due | 2 Dec 2026, from IMC 2026 | 28 Apr 2027, from Cycle 1 |
| Early reject | 5 Jan 2027 | 19 May 2027 |
| Rebuttal | 26 Jan to 2 Feb 2027 | none listed |
| Notification | 25 Feb 2027 | 22 Jul 2027 |
| Shepherd approval | 17 Mar 2027 | 12 Aug 2027 |
| Camera-ready | 14 Apr 2027 | 2 Sep 2027 |

Conference 25 to 29 October 2027. Hard deadlines, no extensions. The call announces a rebuttal in general, the instructions speak of "Round 2 papers", and the calendar lists dates only for Cycle 1. Round 2 may mean the second reviewing round. Do not count on a rebuttal in Cycle 2, and look at HotCRP.

## What has to happen first

| Before | Start | Why it cannot come later |
|---|---|---|
| Ethics review | 3 months before collecting | Approval must precede research with people, and the form used is uploaded with the paper |
| Opt-out page, reverse DNS, abuse contact | 1 month before scanning | Complaints arrive in the first hour |
| Platform credits and quotas | 2 months | A study cannot be extended backwards |
| Longitudinal window | 6 to 12 months | Seasons, outages, and elections exist |
| Disclosure of vulnerabilities | 90 days before submission | Must be disclosed before submission unless there is a convincing ethical argument |
| Data use agreements | 4 months | They decide what Open Science may say |

## Twelve weeks to Cycle 2

| Week | Do |
|---|---|
| 12 | Freeze collection. Declare outages and gaps |
| 10 | Validation against something independent |
| 9 | Second analyst recomputes the headline from raw data |
| 7 | Sensitivity: thresholds, vantage subsets, weeks |
| 5 | Draft. Every number has a query |
| 4 | Ethics, Open Science, Generative AI appendices |
| 3 | Anonymity decision for platforms and vantage points |
| 2 | Earlier reviews summarized, if there are any |
| 1 | Register. `.bbl` ready |
| 0 | Submit |

Plan the headline recomputation seriously. In measurement the usual retraction comes from a join, not from an idea.

## After

A one-shot revision from Cycle 1 has two months, to 28 April. From Cycle 2 it goes to Cycle 1 of 2028. All accepted papers are shepherded, also to see that the promised artifacts exist. Keep the collection running through notification: "does it still hold?" is the most common request, and you can answer only with data you have.

## Output

```text
[IMC plan] cycle <n> · next date <x>
[Prerequisites] ethics <date>, opt-out <date>, disclosure <date>, data agreement <date>
[Window] <from-to>, gaps <list>
[Headline recomputed by] <person> on <date>
[Collection continues until] <notification + 1 month>
[Desk] rebuttal <dates>, shepherd <dates>
```

## Reverify each cycle

- All dates, and in which cycle a rebuttal happens.
