---
name: icdar-workflow
description: Use when planning an ICDAR 2027 submission from the 26 February abstract to the June camera-ready, including annotation, compute, registration and travel. Does not write.
---

# ICDAR workflow

## Dates on the call

All deadlines are strict at 23:59 AoE, and the call says there will be no extension.

| Step | 2027 |
|---|---|
| Abstract | 26 February |
| Full paper | 5 March |
| Reviews to authors | 20 April |
| Rebuttal | 27 April |
| Notification | 15 May |
| Full registration by one author | before 1 June |
| Camera-ready window | 1 to 5 June |
| Conference | 18 to 22 August |

Submission is through CMT. Whitelist msr-cmt.org, since the organisers warn that its mail is often filtered as spam.

## What must be settled before you submit

- **Author list.** It is final once the paper is submitted; the instruction page ties this to the full paper deadline and the call to submission. Settle it before the abstract.
- **Anonymity.** No names, affiliations or acknowledgements.
- **Overlap.** No similar paper under review anywhere during the review period.

## Backwards from 5 March

| Weeks before | Document work usually needed |
|---|---|
| 12 | Choose datasets and read their licences |
| 10 | Finish any new annotation guideline and pilot it |
| 8 | Reproduce one baseline on the official split |
| 6 | Main model trained |
| 4 | Cross-collection test, error categories counted |
| 2 | Draft in llncs at or under 17 pages |
| 1 | Anonymity pass, figure legibility check |
| 26 February | Abstract in CMT |

Annotation is the item that slips. Transcribing historical handwriting needs people who can read the hand; two annotators for a subset take longer than one for everything, and you need that subset to report agreement.

## The April week

Reviews arrive 20 April and the response is due 27 April. New experiments are not meant to be part of it, so the preparation is different from other venues: keep logs and per-category numbers at hand, so that a question about existing results can be answered exactly.

## After acceptance

Notification on 15 May leaves about two weeks to the registration cutoff. A student rate does not cover a paper, so ask for the funding of a regular registration now. The registration page read on 2026-12-07 still showed fees as to be announced.

Visa processing for Malaysia depends on your nationality; start when you are notified, and check the venue pages.

## Competition authors have their own clock

Participants' suggested deadline 3 April, competition paper 17 April, camera-ready 4 May. Do not confuse these with the main dates.

## Output

```text
[Plan] days to abstract <n>, to paper <n>
[Authors] fixed yes/no
[Annotation] done <fraction>, agreement measured yes/no
[Registration funding] regular rate approved yes/no
[Next] <one action>
```

## Reverify each cycle

- Dates, AoE statement, registration rule and fees.
