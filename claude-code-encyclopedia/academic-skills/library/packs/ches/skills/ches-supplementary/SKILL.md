---
name: ches-supplementary
description: Use when fitting a TCHES paper into 20 pages that include appendices, requesting a Long Paper, and preparing separate supplementary files and revision bundles. Does not cut evidence.
---

# CHES supplementary

Use this four weeks before the deadline.

Submission page: https://ches.iacr.org/2027/papersubmission.php

## The rule that surprises

Up to **20 pages, including all figures, tables, and appendices**, excluding the bibliography. Appendices are reviewed and come **before** the bibliography. So there is no free appendix. An "Appendix A" after the references is a violation.

Text in figures, tables, and captions must be readable at normal size: as a guideline not substantially smaller than `\footnotesize` in the style. Small fonts, compressed spacing, low-resolution images to circumvent the limit: may be returned without review.

## Class

| Issue | Class |
|---|---|
| 2027/2 and earlier | `\documentclass[submission]{iacrtrans}` |
| 2027/3 and later | `\documentclass[submission]{iacrj}` |

Submission mode prints line numbers. Conversion between the two takes a day: do it before counting pages.

## Free space: separate files

Encouraged: supplementary material needed to validate the content, such as test vectors and source code, as separate files. Anonymous in names, comments, metadata. Not a place for sections of the paper.

## Long Paper

Up to 40 pages, approved beforehand. Mail to the Editors-in-Chief no later than one week before, with number of additional pages, justification, and draft. The justification says why the material is **scientifically necessary** and why it cannot fit. Good: a proof which the claim needs, or measurements for each of five devices. Bad: we have a lot. After approval: tick the box, title begins with "Long Paper:", justification as supplement. Without approval it is returned without review. It may be designated Extended-Review, over two issues.

## Cutting to 20

1. How AES, ML-KEM, or the device works, beyond notation.
2. Photographs of the laboratory.
3. Trace plots which show that there is a signal.
4. Tables of parameters: to the supplement as a file.
5. A second board with the same result: one row.
6. The TVLA plot for each register: the worst, and a table.
7. Pseudocode beside VHDL beside text.

Keep: four lines, positive control, worst device, comparison with equal protection, what was not shown.

## Revision bundle (Major Revision)

Revised paper as "Submission". As one supplement: annotated version, document on each requirement, the original submission. Original id in the comments field to the editors. The revised paper may exceed the earlier limit as reasonably required, without approval. No new scientific content beyond that.

## Output

```text
[CHES space] <n>/20 with appendices before the bibliography
[Class] iacrtrans / iacrj, submission mode, line numbers
[Smallest text] <size, where>
[Supplement] code <x>, vectors <x>, anonymous
[Long Paper] no / approved <id>, "Long Paper:" in the title
[Revision bundle] annotated, requirements, original, id / n.a.
```

## Reverify each cycle

- Limit, class per issue, Long Paper procedure.
