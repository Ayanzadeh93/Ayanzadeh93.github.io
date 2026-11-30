---
name: cidr-supplementary
description: Use when fitting a CIDR submission into six pages including references and appendix, knowing the final version is unlimited. Decides what waits. Does not draft text.
---

# CIDR supplementary

Use this when the paper is at eight.

Call: https://www.cidrdb.org/cidr2027/cfp.html

## The rule

Submission: double-column ACM `sigconf`, at most **6 pages in length including all references and appendix**. Final version: no page limit, may be significantly expanded.

So anything that merely completes can wait, and anything that persuades cannot.

## Sort

| Paragraph | Needed to accept the idea | Needed to admire the work |
|---|---|---|
| The crack's number | yes | |
| The proposal's figure | yes | |
| The best objection and answer | yes | |
| The smallest evidence | yes | |
| Consequences | yes | |
| Implementation | | yes, later |
| Second experiment | | later |
| Full related work | | later |
| Formal model | one line of it | later |
| Acknowledgements | | later |

Move the right column to `final-notes.md`, with one clause left in the paper if a reviewer might wonder.

## Six pages feel like three

People read vision papers quickly. Use one figure for the architecture and one for the evidence. Headings that say the point: not "Architecture" but "The log is the only table". A reader who reads only headings should get the argument.

## No tricks

Type size, margins, and references stay standard. A paper that argues for simplicity in six squeezed pages contradicts itself.

There is no supplement in the call. A video is the submission format for demos: HTML or MPEG. A paper may mention a public prototype, as names are visible.

## Expanding later, or not

Some of the best papers stay at six. Expand if the added pages answer a question that people ask each time. Do not expand to look like VLDB. If the long version would be a journal or conference paper by itself, consider what you give away: CIDR proceedings are published by the conference and by the VLDB Endowment, and the next venue may treat an expanded version as prior publication.

```bash
pdfinfo paper.pdf | awk '/^Pages/{print ($2<=6) ? "ok: "$2" pages" : "OVER: "$2" pages, limit 6 with references and appendix"}'
```

## Output

```text
[CIDR space] pages <n> of 6, everything included
[Persuades] kept <list> · [Completes] moved to final notes <list>
[Headings alone tell the argument] yes/no
[Figures] architecture, evidence
[Final version] sharp / expanded to <n>, next paper affected: <considered>
```

## Reverify each cycle

- That references and appendix count, and that the final version is unlimited.
