---
name: ics-artifact
description: Use when preparing code and data that accompany an ICS paper. The author pages describe no artifact evaluation, so this covers anonymity before acceptance and a useful release after. Does not alter claims.
---

# ICS artifact

Use this mostly after acceptance.

Call: https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html

The 2026 call and author pages describe no artifact evaluation, badges, or repository links in review. They do warn that identity must not leak through side channels: PDF metadata, earlier work, released acronyms. They forbid advertising online repositories during the review period. So:

**Before the decision**: do not publish a repository with the paper's name, do not announce it, and do not link it. If you are asked for code in review, go through the co-chairs.

**After the decision**: release.

## What other people will use

In this field they want, in this order, the kernel, the benchmark inputs, the scripts, the raw data behind plots, and the analysis tool. Make the kernel usable without your framework: one header or one function, a test, a licence.

```text
kernel/    minimal, documented interface, reference version beside the fast one
bench/     size sweep, verification on, prints CSV
inputs/    ids and fetch script, generators with seeds
results/   raw CSV from the paper's machines, with run records
plots/     one script per figure, reads results/
model/     the small performance model, as code
MACHINES   the table, with measured bandwidth and how it was measured
```

`plots/` must work from `results/` on any laptop. This lets readers check the analysis without the machine, and it never breaks.

`model/` is rarely released, and is the part that transfers. Include its parameters for your machines and a note on how to obtain them for another.

## Portability notes

State which part assumes page size, line size, vector length, instruction set, coherence, or a counter that exists on one vendor only. Give a switch, or a clear failure message. Vendor libraries: version ranges tested. Licences of compilers that forbid publishing benchmarks: check.

## Verification

Ship a correctness test that fails loudly, and a performance smoke test with a wide tolerance that says "slower than expected, check pinning" instead of a number.

## Long life

Archive with DOI. Put hardware dates in the README. Expect that in five years only the model, the raw results, and the reference version will matter.

## Output

```text
[ICS artifact] review phase: nothing public, nothing linked
[After acceptance] kernel <interface> · bench · inputs <ids> · results <raw> · plots · model
[Plots from stored results] on a laptop: yes/no
[Assumptions listed] line, page, vector, counters
[Licences] code <x>, inputs <x>, compiler terms <ok>
[Archive] DOI <x>
```

## Reverify each cycle

- Whether the new edition introduces an artifact track. Several sister venues have one.
