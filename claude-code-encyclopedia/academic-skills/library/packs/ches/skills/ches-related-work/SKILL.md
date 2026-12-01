---
name: ches-related-work
description: Use when comparing implementations, attacks, and countermeasures across targets fairly for TCHES, with ePrints, own work anonymous, and rejected predecessors declared. Does not measure.
---

# CHES related work

Use this with a table which has one column too many.

Submission page: https://ches.iacr.org/2027/papersubmission.php

## The normalized table

Numbers from different targets do not compare. Add columns until the reader sees it:

| Work | Scheme, level | Target, process | Flags or tool | Protection | Cycles or LUT/FF/BRAM/DSP or GE | f max | Randomness | Code public | Rerun here |
|---|---|---|---|---|---|---|---|---|---|

Rows with "rerun here = yes" are a comparison. Others are context, set in grey. Area-time products only within the same technology.

For attacks: target, profiling, number of traces, post-processing cost, number of devices and keys, success rate. For countermeasures: order, model, verified by, remaining leakage.

## Rerun what can be rerun

Public code: current version, its flags and yours. If it is slower than reported, ask the authors before printing. If nothing is public: reimplement only when you can do it justice, otherwise cite the number with its conditions.

## Literature

TCHES and CHES since 1999, ePrint, COSADE, CARDIS, HOST, FDTC, standards documents, certification lab reports, vendor application notes, patents, hacker conferences, theses. Physical effects also in test, reliability, EMC, and failure-analysis literature. Names differ: DPA, CPA, MIA, template, profiled, horizontal, single-trace, SASCA. Faults: glitch, EMFI, BBI, laser, Rowhammer, undervolting.

Online preprints are not prior publication. A parallel ePrint with the same attack is cited with date and relation.

## Own work

Anonymous, no identifying citations: third person. Setups give authors away (a custom probe that only one laboratory owns): describe technically without naming the laboratory.

## Predecessors

Overlap with published work must be cited and not be substantial. Same paper under review elsewhere: irregular submission under IACR policy, instantly rejected, and information may be shared among committees.

If the paper was rejected at TCHES: approval by the Editors-in-Chief first, with draft and a document on differences and reviews. Less than 40% overlap with the rejected paper counts as a new submission.

## References

Standardized and clean: no production service exists. CryptoBib helps. Check each by hand, and prefer the published version to the ePrint.

```bash
B=refs.bib; test -s "$B" || { echo "STOP: $B is missing or empty"; exit 1; }
echo "entries $(grep -cE '^@' "$B"), ePrint only: $(grep -ciE 'cryptology eprint archive|eprint\.iacr' "$B")"
awk 'BEGIN{RS="@"} NR>1 {k=$0; sub(/^[^{]*\{/,"",k); sub(/,.*/,"",k); l=tolower($0); if (l !~ /doi *=|url *=|eprint|isbn/) print "no identifier: " k}' "$B"
grep -nEi 'et al|others *\}' "$B" | head -5
```

## Output

```text
[CHES related] table rows <n>, rerun <n>, context <n>, columns complete
[Authors asked about slower numbers] <n>
[Effects found under other names] <x>
[Own work] third person, setup not identifying
[Predecessor] none / rejected in <issue>, approval <id>, overlap <percent>
[References] opened <n>, published versions preferred
```

## Reverify each cycle

- The 40% rule and approval procedure.
