---
name: cade-workflow
description: Use when planning a CADE submission from abstract through rebuttal to final version, with proofs and implementation frozen in the right order. Does not write.
---

# CADE workflow

## Published dates

| Step | 2027 |
|---|---|
| Abstract | 15 February |
| Paper | 22 February |
| Rebuttal | 26 to 30 April on the call; the home page timeline shows 30 April |
| Notification | 17 May |
| Final version | 31 May |
| Workshops | 21 and 26 August |
| Conference | 22 to 25 August |

The pages read give no hour or time zone. Look in EasyChair and ask the chairs if you will be close.

## Order of work

Theory and tool papers fail in different places.

- Theory: statements frozen first, then proofs checked by a second person, then the story. A lemma changed in the last week invalidates pages.
- Systems: tag the release, run the benchmark set, then write. Do not change the prover while the tables are being made.

## Backwards from 22 February

- Eight weeks: main theorem stated, problem set chosen.
- Six weeks: proofs drafted, evaluation scripts run end to end on a subset.
- Four weeks: full runs. They take longer than planned.
- Two weeks: full draft inside the page limit, appendix separate.
- One week: outside reader attempts the key proof.
- 15 February: abstract in EasyChair.

## Rebuttal week

Late April. Keep the proof author and the benchmark machine available.

## FSCD as the second chance

FSCD submissions are due 26 April 2027, before CADE notification on 17 May. You cannot hold the same work at both, so do not plan on moving a CADE paper to FSCD 2027.

## Proof readiness levels

Use plain words for the state of every statement: conjectured, proved on paper by one person, checked by a second, mechanised. Do not let anything below "checked by a second" into the abstract on 15 February.

## Benchmark budget

```text
hours = problems x configurations x time limit / 3600 / parallel jobs
```

With thousands of library problems and a 60 second limit, each new configuration costs real days. Decide the ablation list before the first full run, and run a one-second pass first to catch crashes and parse errors.

## Abstract deadline

Write the abstract as a promise you can keep: logic, contribution, kind of evidence. Changing the claim between abstract and paper confuses reviewer assignment.

## Output

```text
[Plan] weeks left <n>
[Frozen] statements <date>, tool tag <date>
[Owners] proofs, runs, text, artifact
[Risk] <one> · [Next] <one>
```

## A shared state file

Keep one page with each theorem's status (stated, proved, checked by a second reader), each table's status (script, run, verified), and the pages used. Review it twice a week.

## Reverify each cycle

- All dates, and agreement between call and home page.
