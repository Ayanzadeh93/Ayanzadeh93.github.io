---
name: fpga-related-work
description: Use when comparing an FPGA paper with prior devices, tools, and accelerators. Makes numbers from different nodes and flows comparable, or says they are not. Does not run new designs.
---

# FPGA related work

Use this for the comparison table and bibliography.

Call: https://www.isfpga.org/call-for-papers/

## The table everyone makes, made fair

Accelerator tables compare a 16 nm part at one precision with a 7 nm part at another and print a ratio. Before any ratio, add these columns and leave blanks blank:

| Column | Why |
|---|---|
| Device, node, speed grade | Half the gap may be here |
| Precision and accuracy reached | Cheaper arithmetic is a different task |
| Stage of numbers | Synthesis, route, or board |
| Includes shell, memory, host | Or only the kernel |
| Batch and input size | Changes utilization |
| Tool version | CAD improves every year |
| Source available | Whether you could rerun it |

Then choose one:

1. **Rerun theirs** with your tools and your device. The strongest comparison.
2. **Rerun yours** on their device and version.
3. **Normalize** and state the model, its weakness, and the raw numbers beside it.
4. **Say it cannot be compared**, and describe the difference in mechanism.

A bar chart of option 3 without the raw numbers is what reviewers object to.

## For CAD

Same benchmarks, versions, device model, seeds, and stopping rule. Geometric means with per-circuit ratios in view. Report quality and run time together: every placer wins if you wait. Compare with the current release of the open tool, not the one in the paper you are improving on.

## For architecture

State the baseline architecture file and whether its CAD was retuned for your change. A new block with an untuned mapper is handicapped, and an old block with one is too. Give area and delay models and their source.

## Places to look

The last five years of FPGA, FCCM, FPL, FPT, TRETS, and the vendor's own papers. Patents and data sheets matter for fabric ideas. For NPUs and AI Engines add MICRO, HPCA, and ISCA, since that literature seldom cites this one.

## Citing yourself blind

Third person, full citation. A bitstream, board, or overlay that only you have is identifying: describe it and cite the paper as anyone would. Blind repositories are required, for example through Anonymous GitHub.

Content that appeared at a venue without archived proceedings may be submitted. Anything published or under review elsewhere may not, nor anything substantially similar.

arXiv is not disqualifying and not encouraged.

## Output

```text
[FPGA closest] <work> -> rerun / ported / normalized / not comparable
[Columns filled] <n of 7 per row>
[Ratios printed] <n>, raw numbers beside them: yes/no
[CAD] same seeds, version, device, time: yes/no
[Own work] third person <n> · removed for blind review <n, why>
[Overlap] non-archival only: yes/no
```

## Reverify each cycle

- Originality sentence and blind citation rule.
