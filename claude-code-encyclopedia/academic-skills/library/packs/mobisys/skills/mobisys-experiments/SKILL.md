---
name: mobisys-experiments
description: Use when designing MobiSys evaluation on devices, people, places, and energy. Covers leakage across people, thermal effects, and what a short study can claim. Does not record logs.
---

# MobiSys experiments

Use this to design the evaluation that the call names: rigorous and practical.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

## Four axes of variety

A mobile result is a point in a space of devices, people, places, and time. Choose which axis your claim runs along and vary it hard. Vary the others enough to show they do not matter.

- **Devices.** Different makers and years, at least one slow. Report OS build. For sensing list the sensor part if you can find it.
- **People.** Size, age, skin, gait, hair, accent, handedness, whichever your signal passes through. Say who is missing.
- **Places.** Those you did not tune in. A corridor, a street, a bus, a kitchen.
- **Time.** Another day with the device put on again. Re-wearing breaks more systems than new people do.

## Splits

Leave out one person, then one place, then one device, and report all three. Random windows from the same recording appear in both train and test and measure memory. Select hyperparameters within the training folds. With twelve people report each one as a point, not only the mean.

## Energy

Measure the whole device with a power monitor where the battery can be bypassed. Where it cannot, use long runs of battery drop with the same screen and radio state, against an identical run without you. Report the idle floor, sensing, computing, radio, and the cost of waking up. State energy per useful event and per day of realistic use.

## Heat and contention

Run for thirty minutes in a hand or a pocket. Plot latency against time. Add a call, a map, and music. State the governor and whether the phone was charging, because charging changes both heat and clocks.

## People studies

Ask what the person can do, not only whether they liked it. Counterbalance order. Include a condition without your system. Report who stopped and why. A field trial of two weeks with drop-out shown says more than a lab hour with perfect attendance.

## Learning on device

Report model size, memory peak, accelerator used and what fell back to the processor, time at the 95th percentile, and accuracy after quantization, measured on the phone and not on the workstation. For a model in the cloud give model, date, network used, cost, and what is sent.

## For Emerging Ideas

Pick the single assumption that, if false, ends the idea. Test that. A breadboard, a trace study, or a hand-driven prototype may be enough if you say so.

## Where the answer is no

Find the place it fails and show the curve leading there: distance, speed, noise, number of people. A boundary is a result, and the public review printed beside the paper will mention weaknesses in any case.

## Output

```text
[MobiSys evidence] main axis <devices/people/places/time>
[Leave-out results] person <x> · place <x> · device <x>
[Energy] method <name>, per event <x>, per day <x>
[Sustained] minutes <n>, latency p95 start <x> end <x>
[Study] n started <n>, finished <n>, control condition <yes/no>
[Boundary] <variable, value>
[Approval covers this] yes/no
```

## Reverify each cycle

- The ethics requirement and what must be certified.
