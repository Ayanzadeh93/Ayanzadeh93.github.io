---
name: hpdc-poster
description: Use when an HPDC poster is possible. Checks whether a poster call exists, since the 2027 pages list only papers, then lays one out for systems readers. Does not prepare the talk.
---

# HPDC poster

On 29 November 2026 the HPDC 2027 site listed only the paper call: https://hpdc.sci.utah.edu/2027/

HPDC 2026 had a Posters page in its menu and the 2027 menu did not yet. Do not assume a poster session, a size, or that accepted papers bring posters. Look at the calls page, then ask. Federated meetings sometimes share boards between conferences with one size for all, so a size remembered from an earlier HPDC may be wrong.

## Once a session is confirmed

Get four facts in writing: board size and orientation, how it is attached, when it goes up and comes down, and whether it needs a registration of its own.

## A layout for this audience

Systems people walk up, look for a plot, and decide. Give them one within a second.

- **Top band.** A sentence with a number and a scale: "Removing the global barrier cuts step time 18% at 512 nodes." Replace it with your own.
- **Centre, largest.** The timeline before and after, aligned so the eye compares them.
- **Right.** Scaling plot with the ideal, the baseline, and you. Label lines directly instead of a legend.
- **Left.** The machine and software in a small table. Someone always asks, and then they can read it while you talk to another person.
- **Bottom left.** Where it loses. A plot is better than a sentence.
- **Bottom right.** QR code and a short URL, with the small path that runs on four nodes.

No abstract, no outline, no logos larger than the result.

## Work in progress

If the poster shows unpublished results, mark what is preliminary and at what scale. Leave out what you plan to submit elsewhere under anonymity. A poster with your name is public.

## Conversation

Prepare three lengths.

- Fifteen seconds: what waits, why, what you changed, the number.
- One minute: add the mechanism on the timeline.
- Five minutes: open the laptop with the recorded run, then ask how their site does it. Operators' answers are worth more than praise.

## Faults

| Fault | Better |
|---|---|
| Bars without node counts | Print the count under each group |
| Absolute times from one machine as the message | Ratio, with the machine named |
| Architecture diagram in the centre | Timeline in the centre, diagram small |
| Printing abroad on the last day | Carry it, or fabric |

## Output

```text
[HPDC poster] session confirmed by <page or person> / none found
[Board] <size, orientation, fixing, hours>
[Headline] <number, scale>
[Centre] <timeline or plot>
[Loses when] <shown: yes/no>
[At the board] <names, hours>
```

## Reverify each cycle

- Whether the calls page lists posters, and the FCRC rules on boards.
