---
name: ches-writing-style
description: Use when writing TCHES text for cryptographers and engineers: adversary, target, measurement, claim with numbers of traces or cycles, and an introduction for a non-specialist. Does not trim.
---

# CHES writing style

Use this when the experiments are closed.

Submission page: https://ches.iacr.org/2027/papersubmission.php

## Introduction for a non-specialist

Requested explicitly: contributions summarized at a level for a non-specialist reader. The mathematician does not know what a probe station is. The engineer does not know what a Gröbner basis is. Both are your reviewers. Write two paragraphs, one for each, saying the same.

## The four lines every CHES paper needs early

```text
Target      STM32F407, 168 MHz, code from <library, version>, compiled with <flags>
Adversary   has the device for an hour, triggers operations, knows the design, not the key
Measures    EM at decoupling capacitor, 1 GS/s, 20k traces profiled, 12 attacked
Result      full key in 12 traces, success rate 96% over 200 keys and 5 devices
```

For designs: target, workload, constraint (area, randomness, latency, leakage order), result against whom. For tools: code base, property, assumption, findings. Whoever reads these four lines can judge the rest.

## Claims

| Draft | Better |
|---|---|
| breaks the scheme | recovers the key of this implementation, the scheme is untouched |
| secure against side channels | no first-order leakage in TVLA with 1 M traces on this board. Second order visible at 200k |
| constant time | no secret-dependent branches or addresses in the binary, checked by <tool>. Divider latency on <core> not considered |
| practical | hardware for 400 euro, 2 hours with the device, steps a student repeated |
| 3x faster than the state of the art | 3x over <code, version> on the same core, same compiler, with masking in both |
| random | passes <tests>, entropy bound 0.97 per bit under <model> |

Negative results deserve the same precision: "with 5 M traces we did not".

## Countermeasures

Model, assumption on randomness and its cost, composition, what the model leaves out (glitches, transitions, couplings), what an evaluator would do. Give overhead against an unprotected **and** against a protected competitor.

## Dead words

"Novel", "ultra", "lightweight" without gates, "military grade", "robust" without fault model, "first" without a search.

## AI use

Policy of the venue: use is permitted if it does not misrepresent, the work is not primarily the tool's product, and authors take responsibility. Generated text, tables, images, or code are disclosed prominently. Entire sections need an appendix or supplement with tools, versions, prompts, and editing. A few phrases: footnote and a general disclaimer. About grammar help the page says two things: its opening asks to state use for grammar, spelling, and basic editing in the acknowledgement section, and to describe more extensive edits with version, prompt, and query. Its FAQ, paraphrased from ACM, says that grammar help need not be disclosed. Follow the opening, with a sentence that does not identify you.

## Output

```text
[CHES prose] four lines on page <n>: target, adversary, measures, result
[Two introductions] engineer <ok>, mathematician <ok>
[Claims corrected] <n> · [Not shown] "<negative result>"
[Countermeasure] model, randomness, left out
[AI] none / stated (editing) / footnote / appendix <tools, versions, prompts>
```

## Reverify each cycle

- The AI policy page.
