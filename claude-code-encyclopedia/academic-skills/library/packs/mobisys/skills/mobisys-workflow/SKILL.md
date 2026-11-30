---
name: mobisys-workflow
description: Use when planning a MobiSys paper from abstract registration through early reject, rebuttal, shepherding, and the conference. Puts hardware, people, and ethics approval first. Does not write text.
---

# MobiSys workflow

Use this to plan around the things that cannot be hurried: approvals, participants, parts, and weather.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

## The 2027 calendar, as read on 29 November 2026

| Event | Date |
|---|---|
| Abstract registration | 27 November 2026, 23:59 AoE. Already past |
| Paper | 4 December 2026, 23:59 AoE |
| Early rejection | 26 January 2027 |
| Rebuttal | 8 to 12 February 2027, 23:59 AoE |
| Decision (conditional) | 6 March 2027 |
| Camera-ready | 14 April 2027 |

The call states that there will be no extensions. If no abstract was registered, this cycle is closed for papers. Posters and demos have later calls whose dates and sites were still to be announced.

## Long poles

**Ethics approval, four months ahead.** Work on human subjects, or on non-public data from them even if anonymized, needs vetting that you certify on submission. Papers that do not follow the rule are rejected. Approval after data collection is not approval.

**Hardware, three months.** Boards fail in batches. Build three more units than the study needs.

**People, two months.** Recruit beyond the lab. Plan for a quarter of them to stop.

**Places and seasons.** Outdoor sensing measured only in August is a claim about August. Schedule a second place.

**Phones.** Buy the old and cheap ones first. They are what breaks your timing.

## Before registering the abstract

Title and abstract must be meaningful, at least 100 words, and reasonably match the final version. "TBD" is desk-rejected. Decide the track here: `[Emerging Ideas]` starts the title and a checkbox goes with it. Authors can still be settled until the paper deadline, and not after.

## Between stages

- **January 26.** If you are rejected early, you have the time back. Choose the next venue that day.
- **January 26 to February 8.** If you are still in, rerun what reviewers will ask about. Rebuttal may include work since submission only if it answers them directly.
- **March 6 to April 14.** Conditional acceptance. A shepherd may ask for additional evaluation, and it can decide the outcome. Keep the hardware assembled, participants reachable, and one author free. Five weeks is short for a new study.

## Where plans break

| Break | Better |
|---|---|
| Prototype lent out in February | It stays until April |
| Approval covers collection and not release | Ask for both at the start |
| The author who built it graduates in March | Transfer knowledge in December |
| App store update changes behaviour | Pin versions on study phones, disable updates |

## Output

```text
[MobiSys plan] stage <name> · next date <AoE>
[Approval] <number on file / pending / not needed, reason>
[Hardware] units <working/total> · spare <n>
[Participants] <recruited, finished>
[Shepherd readiness] hardware kept <yes/no>, author free <name>
[Track] paper / Emerging Ideas
```

## Reverify each cycle

- Every date. The notes above are for 2027.
