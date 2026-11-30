---
name: fast-workflow
description: Use when planning a FAST submission across spring and fall deadlines, response days, shepherding, one-shot revision, and artifacts. Orders hardware and aging work first. Does not write.
---

# FAST workflow

Use this for the calendar. FAST '27 deadlines have passed. The next are for FAST '28, 28 February to 1 March 2028 in Seattle (https://www.usenix.org/conference/fast28). On 29 November 2026 its call page existed but asked for a login, so no FAST '28 date is stored.

## FAST '27, for the shape (23:59 AoE)

| Step | Spring | Fall |
|---|---|---|
| Paper (no abstract deadline) | 17 March 2026 | 15 September 2026 |
| Response opens | 18 May | 17 November |
| Response closes | 20 May | 19 November |
| Decision | 4 June | 8 December |
| Artifact submission | 16 June | 17 December |
| Artifact decisions | 28 July | 21 January 2027 |
| Final paper | 28 July | 26 January 2027 |

Conference 23 to 25 February 2027 in Renton. Artifact submission comes 12 days after the spring decision and 9 days after the fall one. The call for artifacts urges you to prepare while the paper is in review. It is the tightest date of the year.

## Which deadline

Spring gives a second chance: a one-shot revision in spring returns in fall of the same edition. In fall it goes to the first deadline of the next FAST. A spring **rejection** cannot come back in fall of that edition. Rejections of both may be resubmitted to either deadline of the next.

Choose spring if the idea is ready. Choose fall if the aging or production evidence needs the summer.

## What takes real time

1. **Devices.** Buy two of each, from different batches. Record firmware on arrival and never update.
2. **Aging.** A file system aged by a real workload, an SSD at steady state, an index after deletes. Weeks, and not repeatable by working harder.
3. **Traces.** Permission to use, and permission to release. Ask for both in one letter.
4. **Crash testing.** Write the harness before the feature.
5. **Production numbers**, for deployed papers: legal review at both ends of the project.

## Sequence

Sixteen weeks: devices frozen, aging begins. Twelve: baseline reproduced on aged state. Eight: crash and failure runs. Six: claims frozen. Four: tail latencies and interference. Three: response rehearsal, since 1000 words with data pay back preparation. Two: anonymity, conflicts of two years, resubmission summary if the paper was elsewhere in the last six months. One: artifact dry run by someone else.

## After the decision

Early rejects are told before the response period, and are free to go elsewhere on receipt. Accepted papers get a shepherd. Coordinate at once, because the shepherd needs time too.

## Output

```text
[FAST plan] edition <28>, dates from <page, read on> / not published
[Deadline] spring / fall, because <x>
[Aging] started <date>, state <x>
[Traces] use <ok>, release <ok>
[Artifact dry run] <date, by whom>
[Response owner] <name> free on <3 days>
[If one-shot] returns at <deadline>
```

## Reverify each cycle

- Every date, and whether a separate abstract deadline appears.
