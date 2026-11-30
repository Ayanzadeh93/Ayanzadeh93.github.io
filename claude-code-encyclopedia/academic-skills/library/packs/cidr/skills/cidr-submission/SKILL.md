---
name: cidr-submission
description: Use when auditing a CIDR PDF or demo video before upload. Checks names present, six pages with references and appendix, sigconf, and one submission per person. Does not refine the argument.
---

# CIDR submission

Run this on 3 August, or the day before whatever the deadline is, in Pacific Time.

Call: https://www.cidrdb.org/cidr2027/cfp.html · Site in 2027: https://cmt3.research.microsoft.com/CIDR2027

## Rules

- PDF, double-column ACM `sigconf`.
- At most 6 pages, with all references and appendix.
- **Single-blind: names and affiliations on the first page.**
- Each person on at most one submission of any kind.
- Demo: a video (HTML or MPEG) or a description of at most six pages.

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n of 6, references and appendix included"; [ "$n" -gt 6 ] && echo "OVER THE LIMIT"
echo "--- page 1 head: names and affiliations must be here"; pdftotext -l 1 "$F" - | head -16
pdftotext -l 1 "$F" - | grep -nEi 'anonymous author|paper id|submission id' && echo "REMOVE: names are required"
pdftotext "$F" - | grep -qE '^(REFERENCES|References)$' || echo "NO REFERENCES HEADING: references must be inside the 6 pages, not left out"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass' --include='*.tex' . | grep -E 'anonymous|manuscript|acmsmall|onecolumn' && echo "WRONG CLASS OPTION"
grep -RnE 'enlargethispage|vspace\*?\{-|\\(footnotesize|scriptsize)\b.*bibliography' --include='*.tex' . || true
```

Text copied from a double-blind venue is the usual trap: third-person self-citations, "removed for review", and the `anonymous` option. Undo all.

## One submission per person

Ask each author, in writing, today: "Is your name on any other CIDR submission, paper or demo?" Count demos. Count the student paper the advisor forgot. The rule is per person, and one slip can affect two groups.

## The presenter

The committee may select which co-author presents as a condition of acceptance, typically a senior one. Make sure that everyone on the list could do it and may come in January.

## Last reading

1. Headings alone tell the argument.
2. The repeatable sentence is on page 1.
3. The best objection is there.
4. Measured, computed, believed are distinguishable.
5. Who tried before is named.
6. Opponents would recognize their own view.
7. Nobody is insulted.

## Output

```text
[CIDR submission] ready / blocked · paper / demo
[Pages] <n> of 6 all included · [Names] on page 1
[One per person] confirmed in writing <n of n>
[Class] sigconf two columns, not anonymous
[Any co-author could present in January] yes / <who cannot>
[Argument checks] <n of 7>
[Uploaded] <time PT>
```

## Reverify each cycle

- Single-blind status, page rule, and the per-person limit.
