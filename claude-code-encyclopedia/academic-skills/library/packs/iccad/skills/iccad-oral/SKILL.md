---
name: iccad-oral
description: Use when preparing an ICCAD paper presentation for an EDA audience: flow context, one worked circuit, QoR slide with trade-offs, and practical questions. Does not fix the slot length.
---

# ICCAD oral

ICCAD 2026 was held in person and at least one author had to attend and present. The final author instructions offered a PowerPoint template. The pages read do not state the talk length; take it from the session chair or the speaker email, and fetch that year's template.

## Where in the flow are you

Open with a flow drawing from RTL (or schematic, or specification) to signoff and highlight your step. Listeners from other sub-areas orient themselves in ten seconds.

## One tiny circuit

Show the method on something the room can see: six gates, a two-row placement, a three-state machine, a differential pair. Run the old method on it, show what it misses, run yours.

## Slide plan

```text
1  where in the flow, and what hurts
1  why current tools do that
3  method on the tiny example
1  how it scales (complexity or runtime curve)
2  results: trade-off, then per-design distribution
1  what it does not do, and release status
```

Adjust the counts to the real slot; the shape is the advice.

## The result slide

Not the full table. Plot per-design ratios against the baseline for the two metrics that trade off, one dot per design, with the quadrant where both improve shaded. Losses stay visible and you control how they are read.

## Industry questions to rehearse

- Does it work with incremental changes and ECOs?
- What happens on a design with macros, multiple clocks or power domains?
- How long to set up on a new node?
- Which signoff checks did you not run?
- Can it fail silently?

## Showing layouts and waveforms

Increase line widths, use two contrasting fills, annotate the region that matters. Check that nothing on screen is under a foundry or vendor confidentiality term. The talk is as public as the paper.

## Demo

A short recording of the tool on the tiny circuit is safer than a live run that needs a licence server across the conference network.

## Practice

Time it twice, once with a colleague interrupting. Prepare the answer "we have not tested that" without apology, followed by what you would expect and why.

## For the AI-for-design talk

Show one failure of the model alongside the successes: a design that synthesised but misbehaved, or a script that ran and violated a rule. Then show what catches it. The audience will assume such cases exist and will trust a speaker who brings one.

## Output

```text
[Slot] <minutes, source>
[Tiny example] <circuit>
[Trade-off slide] <metrics>
[Backups] runtime breakdown, hard design, setup details
```

## Reverify each cycle

- Presentation requirement, template, session format.
