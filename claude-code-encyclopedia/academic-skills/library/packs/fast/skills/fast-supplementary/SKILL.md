---
name: fast-supplementary
description: Use when fitting FAST papers into 12 or 6 pages with an optional separate supplement reviewers may skip. Applies the 10-point rule to figures and references. Does not build artifacts.
---

# FAST supplementary

Use this when cutting.

Call: https://www.usenix.org/conference/fast27/call-for-papers

## The frame

- 12 pages long, 6 short, references excluded.
- US letter, two columns, 10-point Times Roman on 12-point leading, text block 7 by 9 inches.
- References not in smaller type. Figure text legible without magnification when printed.
- Violations are not reviewed. No extension for reformatting.

One optional supplement: a single separate PDF, no page limit, anonymized. Reviewers are not required to read it. Anything needed to judge the paper belongs in the paper.

## Use of the supplement

| Good | Bad |
|---|---|
| Anonymized workshop paper that this extends (the call asks for it) | The crash consistency argument |
| Full proofs or model | The experiment a reviewer would ask for |
| All traces' plots when the body shows the summary | Baseline settings |
| Configuration files | The drawbacks |

If there is no reason, attach nothing. The call says "if deemed really necessary".

## Cut

1. Background on SSDs or LSM trees for an audience that builds them: three sentences.
2. A motivation study that repeats a published one. Cite it.
3. The architecture figure that is also the write path figure.
4. Micro-benchmarks whose result the next figure implies.
5. YCSB A to F as six bars times five systems. Show the two that differ and say the rest agree.
6. Related work that only names.
7. Implementation trivia: lines of code, language, class names.

## Keep

State reached before measuring. Memory limits. Background work. Faults. Losing workload. Recovery time. Drawbacks. Device models and firmware.

## Figures at print size

Latency distributions on one complementary log plot, with direct labels. Time series with compaction shaded. Small multiples with the same axes. Print at 100% and read from the chair. The rule about magnification is enforced by tired people with paper.

## Twelve to six

A short paper is a smaller complete contribution, so remove a mechanism and its evaluation together. Do not compress twelve pages of prose. One problem, one mechanism, one workload family, one drawback, a conclusion. Change the prefix and box, and remember it cannot be moved back by the committee: it will not accept on condition of changing length beyond typical shepherding.

## Output

```text
[FAST space] category <x> · body <n> of <12/6> · type 10/12, refs same size
[Supplement] none / <contents>, anonymized, needed for judging: no
[Cut] <items>
[Kept] state, memory, background, faults, loser, recovery, drawbacks
[Printed check] figures legible at 100%
```

## Reverify each cycle

- Limits, type rules, and supplement rule.
