---
name: ics-supplementary
description: Use when an ICS draft exceeds 11 pages. There is no appendix and no template change, so this decides what is cut, merged, or turned into a reference. Does not touch results.
---

# ICS supplementary

Use this when the count is twelve and a half.

Call: https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html

## The rule

At most 11 pages of single-spaced two-column text, plus unlimited references. **No appendices are allowed.** Submissions that modify the official template in any way are desk-rejected. So the only tool is editing.

The page mentions no supplementary upload. A technical report under your names cannot be cited without revealing you, and an anonymous link is not described. Plan as if nothing exists beyond page 11.

## Measure what each page buys

Write beside every paragraph and figure the claim it supports. Then:

- two supports for one claim: keep the stronger
- a claim with no support: delete the claim
- support for no claim: delete it
- background: keep what a reader from another layer needs to follow the model

Most drafts lose a page in this pass, without loss.

## Compressing figures

| Instead of | Use |
|---|---|
| Bars for 14 codes by 5 versions | Ratio dots, sorted, one row per code |
| Separate strong and weak scaling | One panel of efficiency with two lines |
| A roof figure per machine | One figure with machines in small multiples |
| Counter tables | Two counters, plotted against speedup |
| Pseudocode plus text | Pseudocode with comments |
| A flow diagram of your tool | A sentence with arrows |
| Machine descriptions in text | The table |

Sorted ratio dots show distribution, median, and losers in a third of the height of grouped bars.

## Compressing text

The model replaces prose: once the reader can predict, you need not narrate each bar. Say what is unexpected. Remove roadmap, "as can be seen from Figure 7", and restated axis labels. Related work by bound takes a table and four sentences.

## Do not cut

Machine table. Baseline settings. Run count and interval. Verification. The losing regime. The line that names the new bottleneck. Limits of the model. These are the questions of the rebuttal, and three days is short.

## Second paper?

If two mechanisms survive and neither explains the other, you may have two papers. If one is only there since it was built, drop it.

## Output

```text
[ICS space] pages <n> of 11 · appendix none · template untouched
[Claim map] supported <n>, doubled <n cut>, unsupported <n deleted>
[Figures compressed] <before -> after>
[Kept] machine, baseline, runs, verification, loses when, next bottleneck
[Dropped mechanism] <one or none>
```

## Reverify each cycle

- The page limit and whether appendices are still forbidden.
