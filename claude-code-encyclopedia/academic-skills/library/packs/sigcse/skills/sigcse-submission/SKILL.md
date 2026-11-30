---
name: sigcse-submission
description: Use when auditing a SIGCSE paper or poster for EasyChair: six plus one pages, placeholder author blocks without the anonymous option, abstract, frozen names, anonymity, references. Does not edit.
---

# SIGCSE submission

Use this twice: before the abstract, and before the PDF.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1 · Authorship: https://2027.sigcse-ts.acm.org/info/authorship-policies

## Step 1, abstract date

Track chosen. All metadata. Plain-text abstract up to 250 words, no subheadings or citations. **Names and order**: no change after this. Three to seven topics. Conflicts. ORCID for each author, with an allowance if EasyChair does not ask for co-authors'. A reviewing volunteer. Without the abstract, no paper. EasyChair does not save incomplete forms, so fill all fields in one sitting.

## Step 2, the file

```latex
\documentclass[sigconf]{acmart}          % NOT the anonymous option: it removes the author blocks
\author{Author 1}\affiliation{\institution{Affiliation 1}\city{City}\country{Country}}\email{anon1@university.edu}
\author{Author 2}\affiliation{\institution{Affiliation 2}\city{City}\country{Country}}\email{anon2@university.edu}
```

One block per author, four lines, three blocks in a row, directly under the title.

## Sweep

```bash
F=paper.pdf; KIND=paper; AUTHORS=3       # paper | poster ; number of authors in EasyChair
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $KIND in paper) L=7;; poster) L=2;; *) echo "STOP: unknown kind $KIND"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n of at most $L"; [ "$n" -gt "$L" ] && echo "OVER THE LIMIT"
pdfinfo "$F" | grep -qE '^Page size: +612 x 792' || echo "NOT US LETTER"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -viE 'author ?[0-9]|anon' && echo "AUTHOR IN METADATA"
b=$(pdftotext -l 1 "$F" - | grep -ciE '@(university|institution|example|anon)[a-z.]*|anon[0-9a-z]*@')
echo "placeholder addresses on page 1: $b, authors $AUTHORS"; [ "$b" -lt "$AUTHORS" ] && echo "LOOK: a block per author is required under the title"
for k in 'Abstract' 'CCS Concepts' 'Keywords' 'ACM Reference Format'; do
  [ "$KIND" = poster ] && case $k in 'CCS Concepts'|Keywords) continue;; esac
  pdftotext -l 1 "$F" - | grep -qi "$k" || echo "MISSING on page 1: $k"; done
if [ "$KIND" = paper ]; then
  r=""; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
  echo "references start on page ${r:-NOT FOUND}"
  [ "${r:-0}" -gt 7 ] && echo "OVER THE LIMIT"
  [ "$n" -ge 7 ] && echo "LOOK: page 7 may hold only references, no acknowledgements, no appendix"
  pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp   # running heads, not headings
  [ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | sed -n '/^\([0-9]* *\)\{0,1\}\(REFERENCES\|References\)$/,$p' | grep -vxFf heads.tmp | grep -nEi '^(APPENDIX|Appendix)|^acknowledge?ments?$' && echo "LOOK: appendix or acknowledgements after the references start"
  [ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: a lettered heading on the reference pages may be an appendix"
fi
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|study)|we (previously|earlier) (reported|found)' || echo "no identity phrase"
pdftotext "$F" - | grep -vEi 'anon[0-9a-z]*@' | grep -nEi 'github\.com|gitlab\.|sites\.google|\.edu\b' && echo "LOOK: sites and domains"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

"Trovato" on a page is the template's example name: harmless to reviewers as their FAQ says, and careless.

## Read for identity

Institution in text breaks anonymity. Project name that a search resolves to you: anonymize. Course numbers, building names, local nicknames, approval numbers of the board. Acknowledgements: reserved space, no names, universities, labs, agencies, grant numbers. Preprint: ACM permits. The symposium asks not to publish before the decision, or else to change title and abstract.

## Content gates

- Track criteria answered, each.
- Ethics sentence. "Exempt" if exempt. Not "no human participants" when there are students.
- AI in research described in methods. Permission for copyrighted inputs.
- All references verified by a person.
- Not in another track. Not elsewhere.
- Alternative text for figures, colour not alone, tables simple.

## Posters

Two pages with everything, including references. CCS concepts and keywords may be omitted. Reference format and copyright block are included. At most four posters per author.

## Output

```text
[SIGCSE submission] ready / blocked by <items> · track <x>
[Pages] <n>/7, page 7 only references · US letter
[Blocks] <n of n authors>, acknowledgement space <lines>, anonymous option off
[Abstract] <n>/250, identical · [Names and order] final
[Identity] institution, project, course, board number: clean
[Gates] ethics, AI, references <n of n>, accessibility
[Stored file] opened after upload
```

## Reverify each cycle

- Template advice, which depends on the year, and poster limits.
