---
name: csf-oral
description: Use when preparing a CSF talk that carries a definition, a theorem and its limits to a mixed audience of protocol, language and privacy researchers. Does not fix slot length.
---

# CSF oral

## Slot

The 2027 pages read on 2026-12-07 have no program yet (the program link returned an error) and give no talk length. Build around one idea and expandable detail.

## Arc

| Slide group | Purpose |
|---|---|
| A broken example | The audience sees an intuition fail |
| The attacker | One picture of what it can touch and see |
| The definition | In words first, symbols second |
| The theorem | One statement, hypotheses colour-coded |
| The key idea | Why the naive proof fails and what fixes it |
| The limit | What can still go wrong |

## Mathematics on screen

One judgment or rule at a time. Name variables as in the paper but introduce no symbol you will not use again. A proof on slides should show the shape, for example a simulation diagram, not the cases.

## Keep the example alive

Return to it after the definition (it is now rejected, and here is the trace) and after the theorem (the repaired version is accepted).

## Demonstrations

For a verifier, a thirty-second recording showing a failing then passing check is enough. Live prover runs have unpredictable times.

## Audience questions worth rehearsing

- Does it compose?
- What about declassification or intentional release?
- Side channels: which are in the model?
- How does this relate to the computational setting?
- How much proof effort did the case study take?

Answer with a yes, no or "not yet" before explaining.

## Responsible examples

If the talk shows an attack on a real product, confirm disclosure is complete, avoid a copy-ready exploit on screen, and name vendors only as the paper does.

## Backup slides

Full definition, rule set, assumption list, benchmark table, related notions lattice.

## Output

```text
[Talk] minutes <known / unknown>
[Example] <one line>
[One theorem] <statement>
[Limit slide] present
[Questions] rehearsed <n>
```

## Reverify each cycle

- Program, slot length, remote exceptions.
