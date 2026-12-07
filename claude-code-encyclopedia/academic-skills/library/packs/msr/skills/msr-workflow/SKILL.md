---
name: msr-workflow
description: Use when scheduling work around MSR 2027 dates, including the December author response and the tracks still open, or planning the collection-to-submission pipeline for a later cycle. Does not write text.
---

# MSR workflow

All dates are Anywhere on Earth.

## Where things stand on 7 December 2026

| Date | Event |
|---|---|
| 8 Dec | Technical early reject notification |
| 9 to 13 Dec | Technical author response |
| 18 Dec | Mining challenge abstract; industry deadline |
| 23 Dec | Mining challenge paper; registered report reviews arrive |
| 5 Jan | Data and tool decisions |
| 8 Jan | Technical decisions |
| 11 Jan | Industry decisions |
| 15 Jan | Registered report response letter and revision |
| 19 Jan | Mining challenge decisions |
| 22 to 26 Jan | Camera-ready: industry 22, data and tool 24, technical and challenge 26 |
| 4 Feb | Registered report Stage 1 decisions |
| 26 to 27 Apr | Conference |

Dates page: https://conf.researchr.org/dates/msr-2027

## A conflict to know about

The running text of the technical call still lists early rejection on 3 December and a response window of 4 to 8 December. The date box on the same page and the dates page show 8 December and 9 to 13 December, marked as updated. Plan on the updated pair and confirm in HotCRP mail.

## Passed deadlines

Technical abstract 20 October and paper 23 October; showcase abstract 5 November and paper 10 November; registered report abstract 13 November and report 20 November.

## Sixteen days for a challenge paper

| Days | Work |
|---|---|
| 7 to 9 Dec | Get a sample, read the schema, pick one question |
| 10 to 13 Dec | Query on the sample, manual check of 100 rows |
| 14 to 17 Dec | Full run, freeze dataset version |
| 18 Dec | Abstract |
| 19 to 22 Dec | Write four pages, ethics section, package |
| 23 Dec | Submit |

The full GitSkills database is stated as 44GB, so check disk space and download time on day one.

## Pipeline order for a full study

1. Research question and the unit of analysis.
2. Sampling rule, written before the first API call.
3. Collection with timestamps and saved raw responses.
4. Cleaning with a log of how many items each filter removed.
5. Manual validation sample.
6. Analysis scripted end to end.
7. Writing.
8. Replication package assembled from the same scripts, not rebuilt afterwards.

Collection is where schedules slip: rate limits, deleted repositories and force-pushed history. Budget it at twice your estimate.

## Registration constraints

After acceptance the technical track does not allow changes to the author list at all, and title changes need program co-chair permission, granted only when referees asked for one. Settle authorship before submitting.

## Travel

At least one author registers and presents. The registered report and industry pages ask for full registration and in-person presentation.

## Output

```text
[MSR plan] track <x>, today <date>
[Next date] <date AoE>
[Pipeline stage] sampling / collection / cleaning / validation / analysis / writing
[Slip risk] <one>, mitigation <one>
```

## Reverify each cycle

- Dates, and whether page text and date box agree.
