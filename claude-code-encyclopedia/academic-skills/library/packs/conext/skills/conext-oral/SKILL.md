---
name: conext-oral
description: Use when preparing the CoNEXT talk for an article already in PACMNET. Follows one packet or session through the mechanism. Does not make slides for a poster.
---

# CoNEXT oral

All papers accepted to PACMNET through the two rounds are presented at CoNEXT. Your article may have been public for months, so the talk is an invitation to read it, not a summary.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

The call gives no talk length, format, or rule on remote speakers. Ask, and plan in fractions until you know.

## Follow one packet

1. **Where it is** (one slide). The path, the four owners, and the packet about to suffer.
2. **What happens** (two slides). A sequence diagram with time going down. Freeze at the bad moment. Say the measured rate of this happening.
3. **Why we tolerate it.** The assumption in the standard or the code that used to be right.
4. **What we change.** Same diagram, one arrow different. Say who installs it.
5. **What if only I install it.** Answer before someone asks.
6. **Does it work.** Testbed result, then the live or trace one. Same axis, same colours.
7. **When it hurts.** The regime to avoid, with its number.
8. **Use it.** The archive, the badge if given, and one concrete thing to try.

For measurement papers replace 4 to 6 by the finding, the control that rules out the obvious alternative, and what an operator should check tonight.

For refutations, show the original result reproduced before showing the difference. Name the authors with respect. They may be in the room.

## Time since acceptance

Between a June-issue publication and the conference, kernels and services change. Rerun the reference experiment in the week before. If something moved, say so in a sentence. Nothing builds trust faster.

## Plots that work aloud

CDFs: tell people which direction is better, every time. Two lines, at most three. Mark the median and the tail with numbers on the slide. Time series: shade the event. Maps: only if place is the finding.

## Questions

- Does it interact badly with the widely deployed default?
- What breaks with encryption, or with a middlebox?
- What does it do at a tenth of the rate, and at ten times?
- Who pays, and who gains?
- What did the ethics review change?

Have a slide for the first two.

## Output

```text
[CoNEXT talk] minutes <n, source> · published <issue>
[Packet or session] <one line>
[Beats] path, failure, assumption, change, alone, results, limits, use
[Rerun] <date>, moved: yes/no
[Backup] default interaction, middlebox, scale, ethics
```

## Reverify each cycle

- Slot, presence rules, and the program, none of which are on the call.
