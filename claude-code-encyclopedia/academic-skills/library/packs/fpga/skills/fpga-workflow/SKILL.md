---
name: fpga-workflow
description: Use when scheduling an FPGA paper around compile time, two deadlines with no extensions, rebuttal, and camera-ready. Flags moved dates. Does not design experiments.
---

# FPGA workflow

Use this to plan. Place and route decides the calendar more than writing does.

Call: https://www.isfpga.org/call-for-papers/

## 2027, read on 29 November 2026 (11:59 pm AoE)

| Step | Date | Note |
|---|---|---|
| Abstract | 1 October 2026 | No extensions. Closed |
| Paper | 8 October 2026 | No extensions. Closed |
| Rebuttal | 22 to 27 November 2026 | Moved twice. Closed |
| Notification | 8 December 2026 | Moved from 24 November |
| Camera-ready | 30 December 2026 | Moved from 15 December |
| Symposium, California | 14 to 16 March 2027 | |

The page keeps old dates struck through next to new ones. Text copied from it loses the strike marks, and three rebuttal windows appear side by side. Read the page itself.

Submission dates are firm and later dates are not. Do not book the week after a rebuttal window.

## Plan in compile days

Count first: designs, times devices, times seeds, times clock targets, times hours per run, divided by licences. A modest study of 12 designs with 5 seeds on 2 devices at 4 hours is 480 machine hours per iteration. If that number times three does not fit, shrink the study now.

| Weeks before paper | Goal | Evidence it is done |
|---|---|---|
| 12 | Tool versions frozen | Written in the repository |
| 10 | Baseline rebuilt from its source | Its published resource numbers reproduced, or the gap explained |
| 8 | Full flow runs from one command | A stranger ran it |
| 6 | All designs routed once | A table with holes |
| 4 | Seeds swept, timing closed or failure recorded | Table with no holes |
| 3 | Board measurements | Raw power logs |
| 2 | Category chosen again | 10 or 6 pages honestly filled |
| 1 | Blind repository, blind text, conflicts | Second person's check |

Abstract a week before paper: authors are final once the paper is submitted, so agree on them before the abstract.

## Between paper and decision

Freeze the machine image. Licence servers and tool updates are the usual reason a rebuttal experiment fails. Keep one build host that nobody upgrades until notification.

## Travel

An author must present. For those needing a US visa the call advises checking appointment waits and applying early. Accommodation exists for documented visa problems. Start that record early too.

## Output

```text
[FPGA plan] next date <date AoE>, read from page on <date>
[Compute] <designs x devices x seeds x hours / licences> = <days>
[Baseline rebuilt] yes/no, gap <x>
[Frozen] tools <versions>, host <name>
[Authors final] yes/no
[Visa] <who, state>
```

## Reverify each cycle

- Every date, on the rendered page, with struck text ignored.
