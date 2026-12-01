---
name: ccc-supplementary
description: Use when dividing a CCC submission into ten pages that must be read and an unlimited rest with all proofs, AI statement, and figures, in the required format. Does not write.
---

# CCC supplementary

Use this in week 5.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## Parts

| Part | Read | Contents |
|---|---|---|
| Title page | Yes | Title, **authors**, abstract of 1 to 2 paragraphs |
| First 10 pages | Yes | Merits: importance, prior work, key ideas |
| References | Yes as needed | Not counted |
| The rest | At the committee's discretion | Proofs of all central claims, everything else |
| Video | Yes, content only | Main new ideas, 25 to 30 minutes |

No bound on total length. The wording: material other than the abstract, references, and the first ten pages is considered supplementary. Whether the title page is one of the ten is not spelled out. Safe reading: let everything needed fit if it is.

## Format

Single column, at least 11-point font, at least 1-inch margins, at least single spacing. Significant deviation risks rejection without consideration of merits.

```latex
\documentclass[11pt,letterpaper]{article}
\usepackage[margin=1in]{geometry}
```

Camera-ready instructions come later (LIPIcs). Do not submit in LIPIcs unless its type satisfies the rule: check the size.

## AI statement

Every paper must include one, describing **all** usage of AI tools in its production. If none: say none. The place is not prescribed: a short section before the references can be found, and so can a footnote on the title page that points to it.

```text
AI statement. We used <tool, version> for literature search and to look for small
counterexamples to Lemmas 3.2 and 4.5 (code in Appendix D). The proof of Claim 5.1 was first
suggested by <tool>; we rewrote and verified it. Language editing with <tool>. No other use.
```

## Order in the rest

1. Preliminaries, with notation table.
2. Full proof of the main theorem, in the order of the overview, with the same names.
3. Consequences.
4. Extensions, marked as such.
5. Appendices: known facts with proofs, parameter table, computations.

Page references from the overview to the proofs: "proved in Section 6, page 27". A committee member who wants to check one step should need one click.

## What not to move

The obstacle, the idea, the smallest case in full, the precise main theorem, barriers, and concurrent work stay in the ten.

## Figures

Useful for reductions and restrictions, rarely used. One figure with the structure of the proof saves a page of text.

## Output

```text
[CCC parts] title page with authors, abstract <n> paragraphs
[Ten pages] complete without the rest: read by <outsider>
[Format] 11 pt, 1 inch, single column
[Proofs] central claims <n of n> included, page links <n>
[AI statement] page <n>, all usage
[Extensions marked] <n>
```

## Reverify each cycle

- Formatting rules and where the AI statement goes.
