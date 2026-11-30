---
name: hpdc-submission
description: Use when auditing an HPDC PDF and HotCRP form before the firm deadline. Checks length, the two-page opening, the paper-type line, paper ID, and anonymity. Does not edit prose.
---

# HPDC submission

Run this on the exact file you will upload. Style violations are rejected without review.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

Snapshot of HPDC 2027: at most 11 pages excluding references, ACM `sigconf`, dual-anonymous, HotCRP. Optional two-page artifact description. Abstract 11 January, paper 18 January 2027, AoE.

## Title block

The last line of the title is one of these, word for word:

- `Paper Type: Regular`
- `Paper Type: Tools, Data, and Operational Experience Paper`

Where author names would be, print the paper ID assigned at registration.

```latex
\documentclass[sigconf,review]{acmart}
\title{Your Title \\ \large Paper Type: Regular}
\author{Paper \#000}
```

The class options and the size command are suggestions for producing this. The call fixes only `sigconf` and the content of the line. Adding the `anonymous` option replaces the author block, so it would hide the ID. Check the rendered page.

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Pages|Page size):'
pdftotext -l 1 "$F" - | grep -nE 'Paper Type: (Regular|Tools, Data, and Operational Experience Paper)' || echo "MISSING type line"
# Where does section 2 begin? It must not be later than the end of page 2.
for p in 1 2 3; do echo "page $p:"; pdftotext -f $p -l $p "$F" - | grep -nE '^(2|3) +[A-Z]|^RELEVANCE|Relevance to HPDC' ; done
# Identity: funding, thanks, sites, repositories, paths.
pdftotext "$F" - | grep -nEi 'acknowledg|supported by|\bgrants?\b|allocation|github|gitlab|/home/|/projects/|our (earlier|previous|prior)' || true
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"'
# Source edits that squeeze space.
grep -RnE 'enlargethispage|vspace\*?\{-|setlength\{\\(textheight|textwidth|columnsep|parskip)|fontsize|\\(tiny|scriptsize)' --include='*.tex' --include='*.sty' . || true
```

Run the sweep as a script (`bash sweep.sh`), so that a missing tool stops it instead of closing your terminal. `\tiny` inside a figure label is not a violation of the rule, but a reviewer who cannot read it will say so.

## By eye

1. Introduction ends on page 2, with its relevance part.
2. Machine names, center names, and project names are gone from text, axes, and log excerpts.
3. Own work is cited in the third person. Work cited anonymously has been emailed to the chairs.
4. The artifact line says available, on acceptance, or restricted.
5. AI use disclosed.
6. Anything on attacks says how it was disclosed to those affected.
7. Colours survive a grayscale print and colour blindness.

## On the form

Conflicts for every author, institutional, collaborative, or personal, using the site's definitions. The type on the form agrees with the title. The abstract in the form is anonymous too. ORCID for everyone, because the call says collection is mandatory for publishing. The author list is final once the paper is accepted.

## What ends a submission

| Found | Consequence under the call | Repair |
|---|---|---|
| Style altered, or over 11 pages | Rejected without review | Clean template, cut text |
| Introduction runs to page 3 | Breaks a stated must | Shorten parts 2 and 3 |
| No relevance case, or weak link | May be declined in early screening | `hpdc-writing-style` |
| Material under NDA | Not considered | Remove it or withdraw |
| Names present | Breaks dual-anonymous review | Paper ID only |

## Output

```text
[HPDC submission] ready / blocked
[Body] <n> of 11 · [Opening ends] page <n>
[Type line] <text> · [Paper ID] <id>
[Anonymity] <hits or clean> · [Overlap emailed] yes/no/na
[Form] conflicts, type, ORCID: <ok or open>
[Stored file] downloaded and compared: yes/no
[Fix first] <ordered list>
```

## Reverify each cycle

- Length, template, type lines, and paper ID rule.
- Dates, and the HotCRP link on the call page.
