---
name: esa-workflow
description: Use when scheduling an ESA submission from result to on-site talk, with the abstract and paper deadlines, line budget, experiment runs and registration obligations. Gives a timeline. Does not do the research.
---

# ESA workflow

## Last published calendar (2026)

| Step | 2026 |
|---|---|
| Abstract | 21 April, anywhere on Earth |
| Paper | 23 April, anywhere on Earth |
| Notification | 26 June |
| ALGO | 31 August to 4 September, L'Aquila |

The call page read gives no camera-ready date and no rebuttal period. For 2027, treat late April as a planning guess only, labelled as such, until a call appears.

Source: https://algo-conference.org/2026/esa/

## The two-day gap

Abstract and paper were two days apart. That is not enough to change direction. By the abstract date the theorems or tables should be final.

## Plan by track

| Weeks before | Track A | Track E | Track S |
|---|---|---|---|
| 10 | Main bound proved in outline | Instance sets chosen, baselines compiled | Old and new proof side by side |
| 6 | All lemmas written | Harness runs end to end | New proof written fully |
| 4 | Hard lemma checked by second person | Full runs done once | Tested on a student |
| 2 | Line budget met | Final runs on frozen code | Line budget met |
| 0 | Upload | Upload | Upload |

Track E needs the most slack: reruns after a late bug take machine days that no writing effort can compress.

## Line budget from the start

The limit is 500 counted lines, so switch to the submission class on the first day. A draft written in another class gives no usable estimate. Suggested allocation, as advice:

| Part | Lines |
|---|---|
| Abstract and introduction | 130 |
| Preliminaries | 50 |
| Core idea and main proof or design | 220 |
| Experiments or remaining proofs | 80 |
| Conclusion | 20 |

## Obligations that start at submission

By submitting, authors acknowledge that on acceptance at least one of them registers for ALGO, attends on site and presents. Papers without such an author may risk removal from the proceedings, unless circumstances are extenuating. Decide before submitting who can travel in early September, and whether that person needs a visa.

At ALGO 2026, one registration fee was required per accepted paper, with each fee covering at most one paper, and ESA participants had to be EATCS members. Budget for both, and check the next registration page.

Source: https://algo-conference.org/2026/registration/

## Parallel plans

- A rejected April paper learns its fate in late June; look up which autumn or winter algorithm calls are then open.
- Do not hold the same result at a journal or another conference with proceedings while ESA has it; the call forbids it.

## Failure modes

| Failure | Prevention |
|---|---|
| Line count discovered on the last night | Class from day one |
| Baseline code does not build | Build it ten weeks out |
| Presenter cannot get a visa | Name two possible presenters early |
| Coauthor wants a second track | Settle the track at the outline stage |

## Output

```text
[ESA plan] cycle <year>, dates official / assumed
[Track] <A/E/S> [Lines used] <n>/500
[Frozen] theorems or code tag <date>
[Presenter] <name>, travel risk <note>
[Next] <action, date>
```

## Reverify each cycle

- Both deadlines and time zone, notification, venue week, registration terms.
