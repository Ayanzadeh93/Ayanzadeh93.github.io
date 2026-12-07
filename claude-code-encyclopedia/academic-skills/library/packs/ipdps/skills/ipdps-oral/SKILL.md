---
name: ipdps-oral
description: Use when preparing an IPDPS conference talk about a parallel or distributed result: model picture, one mechanism, scaling evidence and limits. Does not assume the slot length.
---

# IPDPS oral

Accepted papers are presented in person at the symposium, 1 to 5 June 2027 in Seattle. Workshops occupy 1 June and the morning of 2 June. The pages read do not give a talk length or a slide format. Ask your session chair or watch for speaker instructions.

## Build around a picture of the parallelism

Audiences here think in terms of who talks to whom. Show it:

- eight processes, not p;
- one round of the old method, with the wasted step circled;
- the same round of yours;
- only then the general case and the cost formula.

## Theory talks

State the model on one slide in plain words, then the bound next to the previous bound and the lower bound if one exists. Give the key idea of the analysis with a drawing. Skip lemma numbering.

## Systems and measurement talks

Open with the surprising measurement. Explain how you made sure it is real. Then the cause, then the fix.

## Timing plan

```text
slides = talk_minutes (about one per minute, fewer with animation)
question: 2  | model/background: 2 | idea: 5 | evidence: 5 | limits: 1
```

Those minutes are an illustration for a fifteen minute talk; rescale to the real slot.

## One figure, one sentence

Title each evidence slide with the finding. Highlight the series that is yours. Put the number of processes on the axis, not in a footnote, and say aloud whether scaling is strong or weak.

## Say the limitations

The review asked for them and the room will too. One slide: where it does not help, what you assumed, what broke.

## Likely questions

- How does it behave with skewed or irregular input?
- What happens with accelerators, or on a different interconnect?
- Is the preprocessing amortised, and after how many iterations?
- Does the bound hide a large constant or a log factor that matters?
- Can I use it from my code?

## Rehearse for an international room

Speak the acronyms in full once. Avoid reading code. Keep a still version of each animation in backup in case the venue machine cannot play it.

## Output

```text
[Slot] <minutes, source>
[Small example] <p processes, what is shown>
[Evidence] <n slides>
[Backup] proof sketch, extra platforms, overhead
```

## Reverify each cycle

- Dates, slot length, equipment, presenter rule.
