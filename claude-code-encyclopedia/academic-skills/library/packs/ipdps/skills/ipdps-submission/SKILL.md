---
name: ipdps-submission
description: Use when doing the final IPDPS check on a manuscript and Linklings entry: ten pages, IEEE style, letter paper, no appendix, anonymity, complete references, tracks. Does not submit.
---

# IPDPS submission

Papers are up to 10 single-spaced double-column pages in 10 point on 8.5 by 11 inch paper, IEEE conference style, including all figures and tables. References have no page limit. No supplementary sections or appendices are allowed at submission.

These are the IPDPS 2027 rules. Its deadline (8 October 2026) has passed; for a later edition, read the new call before relying on any line here. Revised submissions in the 2027 cycle are due 18 January 2027.

Call: https://www.ipdps.org/ipdps2027/2027-call-for-papers.html

Templates: https://www.ieee.org/conferences/publishing/templates.html

## Sweep

```bash
F=${1:-paper.pdf}
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
meta=$(pdfinfo "$F" 2>/dev/null) || { echo "STOP: cannot read $F"; exit 1; }
total=$(echo "$meta" | awk '/^Pages:/{print $2}')
echo "$meta" | grep -qE '^Page size: +612 x 792' || echo "NOT US LETTER"
echo "$meta" | grep -E '^Author: +[^ ]' | grep -vi anonym && echo "NAME IN METADATA"
ref=""
for p in $(seq 1 "$total"); do
  if pdftotext -f "$p" -l "$p" "$F" - | grep -qE '^(R ?EFERENCES|References) *$'; then ref=$p; break; fi
done
if [ -z "$ref" ]; then echo "REFERENCES heading not found; check $total pages by hand"; [ "$total" -gt 10 ] && echo "LOOK: longer than 10 pages"
else
  echo "references open on page $ref, file has $total"
  [ "$ref" -ge 12 ] && echo "TOO LONG: body passes page 10"
  [ "$ref" -eq 11 ] && echo "LOOK: nothing but references may sit on page 11"
  pdftotext -f "$ref" "$F" - | grep -qE '^(APPENDIX|Appendix|A ?PPENDIX)' && echo "APPENDIX after references: not allowed"
  pdftotext -f "$ref" "$F" - | grep -n 'et al\.' && echo "FIX: references must list all authors"
fi
body=$(pdftotext "$F" -)
echo "$body" | grep -niE 'artifact (description|evaluation) appendix' && echo "LOOK: AD/AE belongs after acceptance"
echo "$body" | grep -niE 'this work (was|is) (partially )?(funded|supported)|grant (no\.?|number)|our (prior|previous) (work|system)' && echo "IDENTITY RISK"
echo "$body" | grep -niE 'github\.com/|arxiv\.org/abs' && echo "LOOK: link may reveal authors"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "font not embedded: "$1}'
```

IEEEtran sets the heading in small capitals, which text extraction may split as "R EFERENCES"; the pattern allows that. A cited work that is yours will also trip the arXiv line, so read hits instead of deleting them.

## Linklings entry

- Abstract of at most 500 words by the abstract date.
- Primary track, optional secondary.
- Agreement to the reproducibility terms.
- Conflicts as the form asks.
- No more than eight submissions per author.
- Not published or under consideration at any conference, workshop or journal.

Submission site: https://ssl.linklings.net/conferences/ipdps/

## Frequent causes of administrative rejection

| Cause | Fix |
|---|---|
| Eleventh page with a conclusion tail | Cut before shrinking anything |
| Appendix "for reviewers" | Delete |
| Smaller font in tables to fit text | Keep 10 point body, readable tables |
| A4 default from a European TeX setup | Set letterpaper |
| Author block left in | Anonymise and clear metadata |

## Output

```text
[IPDPS check] pass / blocked: <items>
[Pages] references open on p<n>
[Appendix] none
[References] complete: yes/no
[Entry] tracks set, abstract <words>/500
```

## Reverify each cycle

- Page and font rules, appendix rule, template, author cap.
