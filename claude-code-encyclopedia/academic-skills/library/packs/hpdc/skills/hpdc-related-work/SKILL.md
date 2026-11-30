---
name: hpdc-related-work
description: Use when writing HPDC prior-work comparison and handling your own earlier papers under dual-anonymous review. Covers arXiv, workshop versions, and tools everyone knows. Does not plan experiments.
---

# HPDC related work

Use this for comparison and citation. Two HPDC rules change what a good section looks like.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

## Who must be compared

Authors are not expected to compare against arXiv papers that have not formally appeared in proceedings or journals. That is permission, not advice. If a well-known preprint claims your result, cite it and say in one line how you differ, or a reviewer will do it for you with no chance to answer.

Published work is different. Check the last three years of HPDC, SC, IPDPS, ICS, PPoPP, Cluster, and the systems venue closest to your layer.

## Build the comparison on what operators compare

For each close system record, from its paper:

- largest scale shown, and on which network
- what had to change: application, library, runtime, kernel, or firmware
- behaviour when a node dies
- behaviour beside other jobs
- cost when the feature is not needed

Where a paper is silent write "not reported". Never fill a cell by inference. A table with three honest gaps is more useful than prose that calls every rival "limited".

## Your own earlier work

Keep it, in the third person. Omitting it is called out as a mistake, since reviewers then cannot place the paper.

Sometimes third person is not credible: the paper extends your workshop paper, or relates to another submission of yours under review. Then:

1. Cite that work anonymously.
2. Explain the differences in the text.
3. Email the version with names to the PC chairs.

## A tool people already know

If the framework is widely used, its name is your name. The call suggests another name in the submission and leaving out the repository link. Change it everywhere: figures, config keys, log excerpts, file names, the abstract in HotCRP.

## Your machine

Refer to it anonymously but give the properties needed to judge the work: hardware, size, user base, request volume. The call accepts that this may reveal the site to some reviewers. Do not remove a property that the result depends on.

## Output

```text
[HPDC closest work] <system: scale, change needed, failure, interference, idle cost>
[Not reported] <cells left empty>
[arXiv-only] <paper> -> cited / not needed, why
[Own work] third person / anonymous + emailed to chairs
[Renamed] <tool> -> <name>, places checked: <list>
```

## Reverify each cycle

- The arXiv paragraph and the instruction for overlapping work.
- Whether concurrent workshop versions are still allowed.
