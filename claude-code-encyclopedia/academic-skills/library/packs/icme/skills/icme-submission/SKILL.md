---
name: icme-submission
description: Use when auditing an ICME PDF and CMT form before the deadline: 6 pages with references, US Letter, embedded fonts, anonymous author block, abstract match, supplement. Does not edit.
---

# ICME submission

Papers must be no longer than 6 pages including all text, figures and references.

Portal: https://cmt3.research.microsoft.com/IEEEICME2027 · Rules: https://2027.ieeeicme.org/authors/initial-author-instructions

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); [ -n "$n" ] || { echo "STOP: cannot read $F"; exit 1; }
[ "$n" -gt 6 ] && echo "OVER 6 PAGES: $n" || echo "pages $n/6"
pdfinfo "$F" | grep -E '^Page size' | grep -q '612 x 792' || echo "NOT US LETTER"
pdfinfo "$F" | grep -E '^Encrypted' | grep -q ' no' || echo "REMOVE security restrictions"
pdftotext -l 1 "$F" - | grep -qi 'Anonymous ICME Submission' || echo "MISSING: Anonymous ICME Submission"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'acknowledg|funded by|supported by|grant (no|number)|our (previous|prior|earlier) (work|paper)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE '[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|github\.(com|io)|gitlab\.' && echo "LOOK: emails and links"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

Look at pages 1 and 6 yourself. Check margins and column layout against the official template.

## Form

- Title and abstract, about 100 to 150 words, equal to the PDF.
- All authors, in order. Names go only in the system.
- Exactly one primary subject area. For a special session, that session.
- Conflict domains.
- Student, industry and double-blind questions.
- Supplement ZIP, 20 MB at most.
- Send the confirmation from the author console to all authors.

## Before pressing submit

Confirm that nothing with significant overlap is under review elsewhere, and that one author will register at a non-student rate and present in person if accepted.

## Common last-day failures

| Failure | Cause | Fix |
|---|---|---|
| Seventh page of references | Verbose bib entries | Shorten venue names consistently, drop URLs where a DOI is not needed |
| A4 paper | Default of the local TeX setup | Set letter in the class options |
| Type 3 fonts from plots | Plot library default | Set TrueType embedding and rebuild figures |
| Abstract differs from CMT | Late edit | Copy again after the final build |
| Supplement missing | Uploaded after the deadline closed | Upload with the first version |

Do not shrink the template's spacing or font to fit. Cut content.

## Test the stored file

Download the PDF from CMT after upload and run the sweep on that copy. It is the file reviewers receive.

## Output

```text
[ICME submission] ready / blocked by <items>
[Pages] <n>/6 · Letter · fonts embedded
[Anonymity] author line, text, metadata, links: clean
[Form] area <x>, abstract <n> words, conflicts done
[Supplement] <MB> or none
```

## Reverify each cycle

- Page limit, author line wording, portal, abstract length.
