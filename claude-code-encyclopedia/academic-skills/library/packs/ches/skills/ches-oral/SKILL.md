---
name: ches-oral
description: Use when preparing a CHES talk for hardware people and cryptographers in Cancún: the four lines, one trace or one circuit, what remains, and disclosure. Does not assume a slot.
---

# CHES oral

Use this in August 2027.

Call: https://ches.iacr.org/2027/callforpapers.php

## Known

Every paper in the associated issues is presented at CHES, 6 to 9 September 2027. Program and slot lengths were not on the site. Prepare 15 and 7 minutes. A rump session is among the pages that were not public yet: a place for jokes and late results, if it takes place.

## Open with the thing

Show the chip, the board, the layout, or the trace. Pass around a real one if possible. People come to CHES because they like objects.

| Minutes | Attack | Design | Tool |
|---|---|---|---|
| 0 to 1 | The target and who owns one | The constraint | The bug that nobody saw |
| 1 to 2 | Four lines | Four lines | Four lines |
| 2 to 7 | One trace, explained point by point | One datapath, cycle by cycle | One program, step by step |
| 7 to 10 | Success against traces, by device | Table with equal protection | Findings in code of others |
| 10 to 12 | What stopped us, what would stop you | What leaks still, at which order | What it cannot see |
| 12 to 14 | Transfer to other targets | Transfer | Transfer |
| 14 to 15 | Disclosure, fix, artifact | Artifact | Artifact |

## One trace

Draw on it. Where is the multiplication, where the comparison, where does the mask get refreshed? The audience reads traces as others read faces. Do not normalize away the units.

## Say what remains

"First order is gone, second order appears at 200 thousand traces" earns more respect than "secure". Show the positive control in one line: "masks off: 800 traces".

## Vendors

They sit there. Tell them beforehand what will be shown, agree on names, thank them. No exploit that works on devices in the field, also not as a video.

## Questions

1. How many devices?
2. What bandwidth, which probe?
3. Is it the compiler?
4. Have you tried horizontal, or higher order, or a fault in addition?
5. Randomness included?
6. Same process node?
7. Does it work on ML-KEM or ML-DSA?
8. Formally verified in which model?

Backups: cross-device table, setup photograph, cost at equal randomness.

## Slides

Numbers with units. Traces in vector or high resolution. Colour-safe. Minimum 22 points. Show the DOI of the artifact on the last slide.

## Output

```text
[CHES talk] slot <from program>, versions 15 / 7
[Object shown] <x> · [Trace or datapath] explained <n points>
[Remains] <x>, positive control <x>
[Vendors told] <date>, names agreed
[Backups] devices, setup, equal randomness
[Artifact] DOI on last slide
```

## Reverify each cycle

- Program, rump session, slots.
