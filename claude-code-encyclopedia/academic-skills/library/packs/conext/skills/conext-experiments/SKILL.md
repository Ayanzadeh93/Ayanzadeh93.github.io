---
name: conext-experiments
description: Use when designing CoNEXT evidence on testbeds, emulation, simulation, or the live Internet. Lists what each setting can and cannot show. Does not cover archival.
---

# CoNEXT experiments

Use this to pick a setting that can support the sentence you want to write.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## What each setting supports

| Setting | Can support | Cannot support alone |
|---|---|---|
| Packet simulation | Behaviour across parameters, at sizes you do not own | CPU cost, real stacks, offload effects |
| Emulation | Real stacks under controlled delay and loss | High rates: the emulator becomes the bottleneck |
| Testbed | Line rate, CPU, NIC, and switch behaviour | Diversity of paths |
| Trace replay | Arrival patterns | Reaction: the trace does not respond to you |
| Live Internet | Diversity, surprise | Cause, without a control run beside it |
| Deployment | That it matters | Why, unless it was randomized |

Use two with different weaknesses. A simulation and a testbed that agree at one shared point are worth more than either with ten more plots.

## Controls

- **Emulator.** Show that with your mechanism off it reaches the configured rate and delay.
- **Live comparison.** Alternate A and B in short random order on the same path. Morning against evening is a comparison of mornings and evenings.
- **Competition.** Your flow beside a standard one, at equal and unequal round-trip times, shallow and deep buffers, and with short flows arriving.
- **Loss.** Random and bursty. They punish different designs.
- **Offloads.** State segmentation, coalescing, and interrupt settings.

## Wireless

Report the network effect, since the call requires it: what happens to flows, applications, or capacity, in places you did not tune for. Walk, turn, block the path, add a second device.

## Learning

Keep whole networks, days, or operators out of training, not random packets. Neighbouring packets leak. Compare with a tuned rule of thumb. Give inference time against the packet budget. Show the case where the learner should say nothing. A generated configuration or protocol needs a check that does not come from the model that wrote it.

## Measurement

State vantage points, dates, rate, what failed, and which part of the Internet you cannot see. Repeat a subset later. If you scanned, describe the limits and the opt-out, and how many asked.

## Statistics people skip

A distribution needs its sample count in the caption. Percentiles of percentiles are not percentiles. Runs on one path are not independent samples of the Internet. Say what the unit is: flow, session, path, day.

## Short paper standard

One experiment, with its control, that a skeptic could not explain in another way. Broader evaluation is where the open mind applies.

## Output

```text
[CoNEXT evidence] <claim> -> <setting 1 + setting 2> -> <figure>
[Controls] emulator <ok>, interleaving <ok>, competition <list>
[Held out] <operator, day, network>
[Unit] <flow/session/path/day>, n <count>
[Where it loses] <case, figure>
[Ethics touched] <probing, users, none>
```

## Reverify each cycle

- Scope sentences on wireless and AI, since they set what must be shown.
