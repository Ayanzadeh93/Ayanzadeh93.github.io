---
name: esop-supplementary
description: Use when fitting an ESOP paper to 25 or 15 LNCS pages, deciding what a separate appendix holds, and counting what is excluded. Does not write or prove.
---

# ESOP supplementary

Use this with the category fixed.

Call: https://etaps.org/2027/conferences/esop/ · Joint call: https://etaps.org/2027/cfp/

## What counts

| | Research | Experience, fresh perspective |
|---|---|---|
| Submission | No limit | 15 LNCS pages |
| Final | 25 LNCS pages | 15 LNCS pages |
| Bibliography | Excluded | Excluded |
| Data availability statement | Excluded | Excluded |

"No limit" comes with a warning: reviewers are likely to balance their time over all papers. The ESOP page describes no appendix for submissions. For research papers it does not matter. For the two 15-page categories text after the references would be a risk: ask the chair, or leave it out.

## The distance from PACMPL to LNCS

A research paper may be submitted in PACMPL or TOPLAS layout, and the final must be LNCS with at most 25 pages. The layouts hold different amounts per page. Do not estimate by a ratio. Pour the text into `llncs` and look:

```bash
test -f paper/main.tex || { echo "STOP: paper/main.tex not found"; exit 1; }
mkdir -p rehearsal && cp -R paper/. rehearsal/ && cd rehearsal || exit 1
sed -i.bak -E 's/\\documentclass(\[[^]]*\])?\{acmart\}/\\documentclass[runningheads]{llncs}/' main.tex
pdflatex -interaction=nonstopmode main >/dev/null; bibtex main >/dev/null; pdflatex -interaction=nonstopmode main >/dev/null
pdfinfo main.pdf | grep Pages; grep -cE '^!' main.log
```

Errors will appear, as commands of `acmart` are missing. Fix only as many as needed to see the page count. This is done at submission and not in January.

## Full version

The natural home of long proofs is a full version: archived, cited in the final paper. In the submission, attach it as anonymous supplement if EasyChair offers a field, or keep everything in the paper, as no limit applies to research papers.

## What leaves first

1. Cases that use only the induction hypothesis.
2. Syntax and rules identical with a cited system: print the difference.
3. Definitions used once.
4. The second logic, type system, or semantics that "also works".
5. Encodings of booleans, pairs, and lists.
6. Examples after the third.
7. Paragraphs in related work without a relation.

## What does not leave

The overview section. Counterexample to the naive fix. One hard case in full. Assumptions. Limitations. The unsuccessful case study.

## Fifteen pages

The short categories are not the long one squeezed. Fifteen pages hold one idea. An experience report has no room for the history of the tool. A fresh perspective has none for an evaluation section. If you need 17, remove a thread and not adjectives.

## Forbidden ways

Margins, font size, spacing between paragraphs and around displays. "Submissions not adhering to the specified format and length may be rejected immediately", says the joint call.

## Output

```text
[ESOP length] category <x> · submission <n>/<none or 15> · LNCS rehearsal <n>/<25 or 15>
[Excluded] bibliography, data statement
[After references] nothing / agreed with chair
[Full version] <where> · [Left] <items>
[Kept] overview, counterexample, hard case, assumptions, limits
[Spacing] untouched
```

## Reverify each cycle

- Limits per category and any mention of appendices.
