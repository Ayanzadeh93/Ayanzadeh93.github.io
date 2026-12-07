---
name: aamas-oral
description: Use when preparing an AAMAS talk: one agent interaction the audience can follow, the setting stated early, results with uncertainty, and answers for questions across areas. Does not assume a slot length.
---

# AAMAS oral

## What is known

AAMAS 2027 is 3 to 7 May 2027 at the JW Marriott Hotel in Hanoi. The Blue Sky call says accepted Blue Sky papers are presented orally. The pages read on 2026-12-07 do not state talk length for main-track papers, which papers get oral slots, or how Findings papers are presented. Wait for the programme chairs' instructions before cutting slides to a length.

## Build one version that stretches

Prepare a core that takes about eight minutes and two optional blocks you can add or drop. That covers a short or a longer slot without a rewrite. These timings are planning advice only.

| Block | Core | Content |
|---|---|---|
| The situation | 1 min | two or three agents doing something that goes wrong |
| The setting | 1 min | who observes, who acts, who wants what |
| The idea | 2 min | the mechanism, protocol or algorithm on the same example |
| Evidence | 3 min | one plot or one theorem, then one stress case |
| Limit and takeaway | 1 min | where it breaks, what to remember |

## Show interaction, not architecture

An AAMAS audience wants to see agents affect each other. A five-frame animation of a negotiation, a corridor deadlock, or a vote being manipulated explains more than a box diagram of modules. Colour agents consistently across all slides and keep the same positions.

## Videos and live demos

Embed the video file locally; do not depend on venue Wi-Fi even though the venue advertises it. Have a still frame ready if playback fails. For hosted language models, replay a recorded transcript instead of calling a service on stage, and say that it is a recording.

## Questions to rehearse

- What happens with a self-interested or faulty agent in the team?
- Does this survive ten times more agents?
- How does it relate to the classical protocol for this?
- Would a single agent with the same budget do as well?
- What did you have to assume about the others?

Answer in two sentences, then offer to continue afterwards. "We did not test that" is a good answer when true.

## Output

```text
[Talk] core <min>, optional blocks <list>
[Example] <the interaction shown>
[One result] <plot or theorem>
[Backup slides] <questions covered>
[Fallbacks] video local, transcript replay
```

## Reverify each cycle

- Slot lengths, formats and equipment from the programme chairs.
