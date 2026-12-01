---
name: ches-poster
description: Use when showing cryptographic hardware work on a poster or bench demo, at CHES or a project day. A trace people can read and a safe demonstration. Does not invent a call.
---

# CHES poster

Use this if a session is announced, or for affiliated events and industry days.

Call: https://ches.iacr.org/2027/callforpapers.php

## Status

On 30 November 2026 the site of CHES 2027 listed call, submission, artifacts, accepted papers, AI policy, sponsors, and contact. It listed no poster call, size, or date. Ask the general chairs.

## A trace at eye level

Print one trace two metres wide. Real samples, axis with time and unit. Below it the code or the schedule, aligned to the sample. Marks where it leaks. Nothing else is necessary for the first minute.

```text
+--------------------------------------------------------------+
| TITLE: <n> traces, <device>, <what is learned>                |
+--------------------------------------------------------------+
|  ~~~~/\/\~~~~~/\/\/\~~~~~~~~/\~~~~~~   trace, 2 m             |
|  load   | S-box | mask refresh | compare      code, aligned   |
|                 ^ leak 1       ^ leak 2                       |
+-----------------+---------------------+----------------------+
| four lines      | success vs traces,  | fix, and what still  |
| target/adv/...  | one line per device | remains              |
+-----------------+---------------------+----------------------+
| artifact: key from stored traces in 12 min | disclosure state |
+--------------------------------------------------------------+
```

For designs: the datapath aligned with the cycle count, leak detection below. For PUFs: response maps of twelve devices beside each other.

## Demo

A board, a probe, a laptop, running on a **laboratory key** with code you own. Recover it in under two minutes or replay stored traces, and say which. Mains-independent, since conference power is noisy: rehearse on battery. Customs: carry papers for instruments, chemicals stay at home.

Visitors may change the key by pressing buttons. Then wait. It convinces more than slides.

Never attack devices of visitors. Nothing that transmits at power in a hotel.

## Text

Units on all axes. Number of traces, devices, sessions in the caption. 24 points. Symbols in addition to colour.

## Before publication

Reviews at TCHES are double-blind, and the boards are small. A poster with your setup tells many who you are, also in later issues. Embargoed targets are not shown, also not "a popular secure element".

## Talk

"Do you attack, build, or certify?" Attackers want the probe, builders the cost, certifiers the number of traces and the hours. Collect: targets offered, ideas to break your fix (write them down with names), tools that could check it.

## Output

```text
[CHES poster] host <x>, size <given>
[Trace] 2 m, aligned with code, leaks marked <n>
[Demo] lab key, live / replay stated, rehearsed on battery
[Embargo] none shown · [Anonymity of next issue] <considered>
[Collected] targets <n>, attacks on the fix <n, names>, tools <n>
```

## Reverify each cycle

- Poster call, affiliated events, customs rules.
