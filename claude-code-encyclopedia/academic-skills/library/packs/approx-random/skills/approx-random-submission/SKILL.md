---
name: approx-random-submission
description: Use when auditing an APPROX or RANDOM PDF before upload: title page, ten-page front, letter paper, 11-point type, 1-inch margins, page numbers, anonymity and the correct EasyChair server. Runs checks. Does not edit.
---

# APPROX/RANDOM submission

## Format, from the 2026 call

Submissions have no page limit, but only the title page and the following 10 pages are certain to be read. Requirements:

- PDF, starting with a title page with the title and a 1 to 2 paragraph abstract.
- Single-spaced, single-column pages on letter-size paper.
- Page numbers.
- Margins of at least 1 inch all around.
- At least 11-point font.
- No author names, affiliations or e-mail addresses at the beginning or in the body; own work cited in the third person.

This is not the LIPIcs layout; LIPIcs is for accepted papers. These rules are from 2026; read the next call before using them.

Call: https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf · Servers in 2026: https://easychair.org/conferences/?conf=random2026 (RANDOM), the approx2026 EasyChair site (APPROX)

## Sweep

```bash
F=paper.pdf; A='Surname1|Surname2|University of X'
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F. Nothing was checked."; exit 1; }
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n (no limit; sheets 2-11 are the sure-read part)"
pdfinfo "$F" | grep -qE '^Page size: +612 x 792' || echo "FIX: not letter paper"
pdftotext -f 1 -l 1 "$F" - | grep -qi 'abstract' || echo "LOOK: no abstract on page 1"
pdftotext -f 1 -l 1 -layout "$F" - | grep -qE '^ *1 +Introduction' && echo "FIX: title page should hold only title and abstract"
pdftotext -f 2 -l 11 "$F" - | grep -qiE 'related work|prior work|previous work|previously' || echo "LOOK: no comparison with related work seen in sheets 2-11"
bb=$(mktemp); pdftotext -bbox "$F" "$bb"
awk -F'"' '/<page /{p++} /<word /{ if ($2<70 || $6>542 || $4<70 || $8>756) bad[p]++ } END{for(i in bad) print "LOOK: page " i " has " bad[i] " word(s) inside the 1 inch margin"}' "$bb"
for p in 2 3 "$n"; do pdftotext -f "$p" -l "$p" -layout "$F" - | tr -d '\f' | grep -v '^ *$' | tail -1 | grep -qE '^ *[0-9]+ *$' || echo "LOOK: no page number seen at foot of page $p"; done
pdftotext "$F" - | grep -niE "$A" && echo "LOOK: identifying string"
pdftotext "$F" - | grep -niE '[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}|our (previous|prior|earlier) (work|paper)|supported by|grant (no|number)' && echo "LOOK: identity clue"
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "LOOK: author in metadata"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

The page number itself sits in the bottom margin in many layouts, so a single margin hit per page near the foot is normal; look at hits at the sides and top. Font size cannot be read reliably from the PDF: check that `\documentclass` has `11pt` or `12pt` and that the body is not wrapped in `\small`.

## Source lines worth searching

`10pt`, `a4paper`, `twocolumn`, `\small`, `\footnotesize` around prose, `\linespread` below 1, `\vspace{-`, `\thanks`, `\author`, `acks`.

## Before pressing submit

- Correct server: APPROX and RANDOM are separate.
- Not published, not due to be published before the conference ends, not under review at another conference with proceedings.
- Deadline in AoE (6 May in 2026).
- Download the stored file and open it.

## Output

```text
[Submission] APPROX / RANDOM: ready / blocked by <items>
[Format] letter, font, margins, numbers: ok or <fix>
[Front] ideas and comparison within sheets 2-11: yes/no
[Anonymity] clean / <hits>
[Stored file] opened
```

## Reverify each cycle

- Format sentence, anonymity rule, server addresses, date.
