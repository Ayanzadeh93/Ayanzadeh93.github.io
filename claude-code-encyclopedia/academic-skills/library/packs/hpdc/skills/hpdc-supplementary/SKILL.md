---
name: hpdc-supplementary
description: Use when deciding what stays in the 11 HPDC pages and what may go into the two-page artifact description. Covers the first-two-pages rule. Does not build the artifact.
---

# HPDC supplementary

Use this when the draft is too long.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

## The space you have

- 11 pages, references excluded.
- Within them, title, abstract, and introduction end by the bottom of page 2.
- An optional artifact description appendix of up to two pages, anonymous.
- After acceptance, one more page to take in reviewer feedback.

The call names no other appendix. Do not attach proofs, extra plots, or a technical report unless the chairs agree.

## What the appendix is for

Access, environment, and one simple way to reproduce key results. It is not a place for experiments. A reviewer may never open it, and a result shown only there has not been shown. If a claim needs it to stand, the claim is homeless.

## Cut in this order

1. The paragraph that explains MPI, RDMA, or what a scheduler is.
2. A second workload that repeats the first one's lesson. Keep a clause with its number.
3. The organization paragraph at the end of the introduction. It is costly in two pages.
4. Pseudocode a sentence can carry.
5. System diagrams with boxes labelled "manager" and "engine".
6. Bars that show the same value for eight applications. Use one figure of ratios with the outlier named.

## Keep even when it hurts

Baseline tuning, node topology, trial count, the losing case, limitations, and failure behaviour. Without a rebuttal these are the answers you would have given.

## Tables that save space

One dense configuration table beats four paragraphs. Columns: system, nodes, processor and accelerator, memory, network, storage, software. Put it once and refer to rows by letter. Set it at a readable size. Shrinking type is a format violation and a strict one here.

## The thirteenth page that is not there

Authors plan to "add it in the camera-ready". Reviewers grade what they see. Use the extra page for what reviewers asked, so leave nothing to it that a reviewer needs.

## Output

```text
[HPDC space] body <n> of 11 · intro ends on page <n> · AD appendix <n> of 2
[Cut] <item -> clause kept>
[Kept under pressure] tuning, topology, trials, losing case, limits: <yes/no each>
[Only in appendix] <claim> -> move or drop
```

## Reverify each cycle

- The limit, the extra page, and whether the appendix is still optional.
