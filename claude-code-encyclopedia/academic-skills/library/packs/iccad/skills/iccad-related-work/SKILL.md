---
name: iccad-related-work
description: Use when positioning an ICCAD paper against EDA literature and contest-winning tools, matching stage, benchmark and metric, while citing your own work in third person. Does not retrieve papers.
---

# ICCAD related work

## Compare at the same stage on the same inputs

A published number is comparable only if the benchmark version, technology library, flow stage and constraints match. Make the columns explicit:

| Work | Stage | Benchmarks | Library or node | Metrics | Code or binary |
|---|---|---|---|---|---|

An empty "code" column explains why you reimplemented, and the reimplementation then needs its own validation: reproduce one of their reported cases first and show the gap.

## Where to search

ICCAD, DAC, DATE and ASP-DAC proceedings; IEEE TCAD and ACM TODAES; ISPD for physical design; FPGA and FCCM for reconfigurable; DAC, ISPD and CAD Contest problem sets and their reports; arXiv for the LLM-for-hardware wave, which moves faster than proceedings.

## Industrial and open tools are prior work

A commercial tool option or an open-source flow may already do part of what you propose. Run it with the relevant switch enabled and report it. If licence terms restrict publishing comparisons with a vendor tool, check them before the deadline and anonymise the tool name as your terms require.

## Self-citation and extensions

Third person, without "our". If your workshop version appeared in archived proceedings, it counts as publication for the 2026 rules, which allow only unarchived workshop papers and preprints. Check how your earlier version was published.

```text
earlier version: preprint            -> allowed; protect anonymity
earlier version: workshop, no archive -> allowed
earlier version: archived proceedings -> do not resubmit the same work
journal version under review         -> simultaneous submission, rejected
```

## Reference page

One page of references sits outside the eight. That is perhaps 25 to 35 entries in a compact style, an estimate to verify in your own file. Prefer the works a reviewer would test you against over broad surveys. Do not let the list spill to a second page.

## A contrast paragraph, invented

"Analytical placers [a, b] optimise wirelength with a smooth surrogate and handle timing by reweighting nets after the fact. Differentiable timing engines [c] place delay in the objective but were shown on designs below a million cells. We keep the reweighting loop and change what the weights are computed from." Replace each bracket with work you have read.

## Check recency

Look at the two most recent editions of the venues above. In AI-for-EDA a baseline from three years ago is often not the one reviewers have in mind.

## Contest results as a reference point

When your problem began as a contest, the winning teams define what is already achievable. Compare on the contest's own metric first, including its penalty terms, and only then on the metric you prefer. State whether a winner's binary was run by you or its published score was copied, since machines and time limits differ.

## Output

```text
[Comparable works] <n> with matching stage and benchmarks
[Reimplemented] <list, validation gap>
[Own earlier version] <status above>
[Reference page] fits: yes/no
```

## Reverify each cycle

- Rules on prior publication; newest benchmark releases.
