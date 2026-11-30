---
name: date-supplementary
description: Use when a DATE paper overflows six pages or comes back as a two-page extended abstract. No appendix or supplement is described. Does not change methods.
---

# DATE supplementary

Use this near the deadline and again on the day of the decision.

Call: https://www.date-conference.com/call-for-papers

## The frame

Six pages. One more **exclusively** for references. Nothing else: the call describes no appendix and no supplementary files. Double column, single spaced, Times or similar, at least 10 pt. Baseline stretch to compress text is not allowed. No page numbers and no copyright notice in the submission. A4 or letter at submission, **A4** for the camera-ready.

Submissions not following the guidelines may be rejected without review.

## Space, by value

| Item | Columns it deserves |
|---|---|
| Page 1 figure with a result | 0.4 |
| Problem in four lines | 0.1 |
| Worked example | 0.6 |
| Algorithm | 0.5 |
| Main comparison | 0.8 |
| Flow-level proof | 0.4 |
| Ablation | 0.3 |
| Losing cases | 0.2 |
| Related work table | 0.5 |
| Everything else | what remains of 12 |

## Cuts

1. "With the continuing scaling of technology nodes".
2. An overview figure that repeats the section titles.
3. Definitions of well-known terms: cite.
4. Proofs: keep the statement and the idea, two lines.
5. Tables with 20 benchmarks and 14 columns: ratio dots, with absolute values for four.
6. Parameter settings: one line.
7. A conclusion that repeats the abstract.
8. Future work.

Ten-point text cannot shrink, and figure text should not fall under 8. At 89 mm column width a figure with twelve labels is unreadable: split it, or drop labels.

## Extended abstract: six to two

The committee reserves the right to recommend that a submission be reorganized as an extended abstract: 2 pages plus one for references. Decide as authors beforehand. If accepted in this form, keep: problem (4 lines), idea with the worked example (one column), main comparison (half a column), flow-level proof (quarter), the pointer to a full version. Posting a full version as a preprint is possible after notification.

Think of the journal: two published pages leave more room for TCAD than six do.

## Output

```text
[DATE space] body <n> of 6 · references page <only references>
[Geometry] 10 pt, no stretch, no page numbers, columns even
[Columns used] main comparison <x>, example <x>, flow proof <x>
[Cut] <items>
[Extended abstract plan] kept <4 items>, full version <where, after notification>
```

## Reverify each cycle

- Limits, page size, and the extended abstract rule.
