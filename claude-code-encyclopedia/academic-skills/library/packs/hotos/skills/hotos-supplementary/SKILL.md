---
name: hotos-supplementary
description: Use when bringing a HotOS paper to five pages at 10 on 12 points without tricks and without appendix, and choosing what to lose. Does not write.
---

# HotOS supplementary

Use this with the class and the ruler.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

## The format, exactly

| Item | Rule |
|---|---|
| Length | 5 pages including figures and tables, as many as needed for references |
| Type | 10-point Times Roman or Libertine |
| Leading | 12 point, single-spaced |
| Paper | 8.5 x 11 inches, two columns |
| Margins | 0.75 inch |
| Gutter | 0.33 inch |
| Pages | Numbered |
| Page 1 | Title and abstract, no authors |
| Figures | No magnification needed, legible in black and white |
| Class | `\documentclass[sigconf,10pt]{acmart}` |

Submissions that do not meet the criteria are rejected without review, with no extension for reformatting. The class gets most right. Measure the margins of the result, as options and versions change them.

```latex
\documentclass[sigconf,10pt,anonymous,nonacm]{acmart}
\settopmatter{printfolios=true,printccs=false,printacmref=false}
```

`anonymous`, `nonacm`, and the settings are conveniences and not stated by the call. Numbers on pages are required, and `printfolios` gives them.

## No appendix

None is mentioned. Everything beyond five pages must be references. There is no supplement either. If a proof or a table does not fit it does not belong.

## What to lose

1. The second example.
2. The description of the implementation.
3. The paragraph which says what each section does.
4. Background on what a hypervisor is.
5. Hedging: "we believe that it may be possible".
6. Citations in groups of five.
7. The conclusion. End on the questions.

Not to lose: the received view, the objection without an answer, the questions for others.

## Five pages are an advantage

A paper with four pages and a half has been written by someone who was finished. There is no bonus for filling. White space around the central figure helps in a printout that is read on a train to Bavaria.

## One figure

Draw the argument: before, change, after. Or the crack: the line everyone expects and the one you measured. Not boxes called Runtime and Agent.

## Output

```text
[HotOS space] <n>/5 with figures and tables, then only references
[Measured] 10/12 pt, margins 0.75, gutter 0.33, letter
[Figure] <argument / crack>, b/w ok
[Lost] <items> · [Kept] received view, open objection, questions
[Tricks] none
```

## Reverify each cycle

- Every row of the format table.
