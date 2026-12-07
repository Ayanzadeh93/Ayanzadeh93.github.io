---
name: icdar-submission
description: Use when auditing the ICDAR 2027 PDF and CMT entry before 5 March: 17 pages all included, LNCS format, anonymity, fixed authors, dual submission. Does not edit the manuscript.
---

# ICDAR submission

## Limit

Papers are not more than 17 pages in Springer LNCS format, including figures and references. Manuscripts that break the page limit, the LNCS formatting or the anonymisation requirement are rejected without review.

Instructions: https://icdar2027.org/paper-submission-instruction

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
[ -r "$F" ] && pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F. Nothing was checked."; exit 1; }
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n of 17 (everything counts)"
[ "$n" -gt 17 ] && echo "OVER: will be rejected without review"
T=$(pdftotext "$F" - 2>/dev/null)
[ -n "$(echo "$T" | tr -d '[:space:]')" ] || { echo "STOP: no extractable text; text checks impossible"; exit 1; }
echo "$T" | grep -qE '^ *References *$' || echo "LOOK: no References heading found"
echo "$T" | grep -niE '^ *([0-9]+ +)?acknowledge?ments?' && echo "REMOVE: no acknowledgements in a blind submission"
pdftotext -l 1 "$F" - | grep -niE '@|universit|institut|laborator|orcid' && echo "LOOK: page 1 may name you or an affiliation"
echo "$T" | grep -niE '\b(in )?our (previous|prior|earlier) (work|paper|system|study)|we (previously|earlier) (proposed|presented|showed)' && echo "REWRITE in third person"
echo "$T" | grep -niE 'grant (no|number)|funded by|supported by (the )?[A-Z]'
pdfinfo "$F" | grep -E '^(Author|Title|Subject|Keywords): +[^ ]'
echo "$T" | grep -noE 'https?://[^ )]+' | head -20
pdfinfo "$F" | grep '^Page size'
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "LOOK: font not embedded: "$1}'
```

Any printed metadata or link needs your eye. The script does not prove the LNCS class was used: compare your first page with the template and make sure no spacing commands shrink it. Page size and font lines are information only; the pages read state no separate rule for them.

## LNCS pitfalls seen often

- `\vspace` with negative values around figures and sections.
- A smaller font for the references.
- `geometry` or `fullpage` packages changing margins.
- Author block filled in by habit. Use an anonymous placeholder.

## CMT entry

| Item | Check |
|---|---|
| Abstract | Registered by 26 February |
| Authors | Complete and in order; no changes later |
| Title | Matches the PDF; it must also match at camera-ready |
| Conflicts | As the form asks |
| PDF | Download it back and open it |

Submission link is on the instruction page, at the CMT site for ICDAR2027.

## Declarations you make by submitting

Substantially original, not published or accepted elsewhere in similar form, not under review elsewhere during ICDAR review, free of plagiarism, and to be presented in person by an author if accepted. A paper already submitted to the IJDAR journal track must not be submitted again here.

## Deadline

5 March 2027, 23:59 AoE, strict.

## Output

```text
[ICDAR submission] ready / blocked by <items>
[Pages] <n>/17
[Format] llncs unmodified yes/no
[Anonymity] text, page 1, metadata, links
[Authors] final yes/no
[CMT] uploaded and re-downloaded yes/no
```

## Reverify each cycle

- Page limit, rejection grounds, CMT fields, deadline.
