---
name: fpga-supplementary
description: Use when fitting an FPGA paper into 10 or 6 pages with nothing but references outside. Chooses between long and short and cuts for hardware readers. Does not prepare artifacts.
---

# FPGA supplementary

Use this at the point where the paper is two pages over.

Call: https://www.isfpga.org/call-for-papers/

The limits are 10 pages (long) and 6 (short), excluding references. The 2027 call describes no appendix and no supplementary file. Ask the program chair before adding one. Blind artifact links are possible and reviewers should not need them.

## Should it be the other category?

| Sign | Move |
|---|---|
| Long draft, one idea, filler from page 6 | Short |
| Short draft, main ablation missing | Long, or wait |
| Two ideas that do not need each other | One paper now |
| Cut version loses only background | Short |

Decide before submission. It is judged only where you put it.

## What to cut

1. "FPGAs consist of LUTs, flip-flops and ..." These readers know.
2. The convolution or attention equation.
3. The register map, the AXI diagram, the board photo.
4. One of two utilization tables. Merge them with seeds and clock as columns.
5. Per-layer results. Give total and the layer that limits.
6. The roadmap paragraph.
7. Comparison rows you could not make comparable.

## What to keep

- resource and timing with stage, part, and seeds
- the critical path or stall, named
- one ablation
- a case that got worse
- how GPU or CPU was run
- verification

## Fitting floorplans and reports

Floorplans: crop to the region discussed, outline with a thick line and label directly. Colour alone will not survive print. Tables: right-align, drop digits that mean nothing (LUT counts to three figures), put units in the header. Use a small-multiples slack histogram rather than four tables.

References are outside the limit. That is no reason to keep 80. Cite what you compare with.

## Squeezing is visible

The template is ACM `sigconf`. Negative space, smaller captions, and tables in tiny type are noticed at once by people who read hundreds of these. Cut a row.

## Output

```text
[FPGA space] category <long/short> · body <n> of <10/6>
[Category check] stays / moves, reason
[Cut] <items>
[Kept] stage, limit, ablation, worse case, rivals, verification
[Outside the body] references only: yes/no
```

## Reverify each cycle

- Limits, and whether an appendix has been introduced.
