---
name: icwsm-supplementary
description: Use when deciding what goes into ICWSM appendices after the checklist, keeping essential evidence in the counted pages, and anonymising extra material. Does not write the appendix text.
---

# ICWSM supplementary

## What the rules allow

- Appendices are optional.
- They follow the references and the checklist.
- They do not count toward the page limit.
- Reviewers are not required to evaluate them.
- Excessively long appendices may result in rejection.

The pages read on 2026-12-07 do not describe a separate supplementary file upload or a size limit; check the PCS form for what it accepts.

## Order of the PDF

```text
1. body
2. references          (counted)
3. paper checklist     (not counted)
4. appendices          (not counted)
```

## Sorting rule

Anything a reviewer needs to believe a claim stays in the counted pages. Anything that lets a curious reader redo or extend a step can move.

| Counted pages | Appendix |
|---|---|
| construct definitions | full codebook |
| validation numbers | confusion matrices per subgroup |
| main model specification | alternative specifications |
| one sentence per robustness result | the robustness tables |
| data window and size | full keyword and community lists |
| the prompt's key instruction | full prompt text |
| ethics decisions | consent form and recruitment text |

## Keep it short on purpose

Because length itself can count against you, include only items that the body points to. A good test: if no sentence in the body refers to an appendix table, delete it. Fifty pages of regression output is the thing the warning is about.

## Pointing correctly

Write "the codebook, with two boundary cases per label, is in Appendix A". After editing, search the PDF for unresolved references.

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext not installed"; exit 1; }
pdftotext paper.pdf - >/dev/null 2>&1 || { echo "STOP: paper.pdf unreadable"; exit 1; }
pdftotext paper.pdf - | grep -nE 'Appendix [A-Z]|\?\?'
```

## Sensitive material

Appendices are published with accepted papers if you leave them in, so treat them as public. Remove usernames, profile images, direct quotations that can be searched, and lists naming small or vulnerable communities where naming could send harm their way. Slur lexicons deserve a warning and a reason for inclusion.

## Anonymity

For full papers and posters the appendix must be as clean as the body: no repository under your name, no ethics approval number that identifies the university, no lab dataset name that a search ties to you.

## Output

```text
[Appendix pages] <n>, each referenced in body yes / no
[Essential evidence misplaced] <items>
[Sensitive content] <items to remove>
[Identity traces] <list>
```

## Reverify each cycle

- Appendix warnings and upload options.
