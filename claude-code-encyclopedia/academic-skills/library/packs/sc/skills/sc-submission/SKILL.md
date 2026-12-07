---
name: sc-submission
description: Use when auditing the SC27 paper PDF and online form before 1 April 2027: ten pages, ACM sigconf, anonymity, areas, conflicts, AI disclosure and the later AD form. Does not upload.
---

# SC submission

Papers are up to 10 two-column pages on U.S. letter, excluding the bibliography, in the ACM proceedings template. LaTeX users use `sigconf`; the `review` option is recommended but not required. Word users take the Interim Layout. The call warns that papers ignoring the guidelines are subject to immediate rejection without review. The example sentence that follows that warning is garbled on the page as read, so do not infer a list from it.

Call: https://sc27.supercomputing.org/program/papers/

## Sweep

```bash
F=${1:-paper.pdf}
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
info=$(pdfinfo "$F" 2>/dev/null) || { echo "STOP: cannot read $F"; exit 1; }
n=$(echo "$info" | awk '/^Pages:/{print $2}')
echo "$info" | grep -qE '^Page size: +612 x 792' || echo "PAGE SIZE is not US letter (612 x 792)"
echo "$info" | grep -E '^Author: +[^ ]' | grep -viE 'anonym' && echo "AUTHOR IN PDF METADATA"
r=""; for p in $(seq 1 "$n"); do
  pdftotext -f "$p" -l "$p" "$F" - | grep -qE '^[0-9 ]*(REFERENCES|References) *$' && { r=$p; break; }; done
if [ -z "$r" ]; then echo "NO REFERENCES HEADING FOUND: count pages by hand ($n pages)"
else echo "references begin on page $r of $n"
  [ "$r" -gt 11 ] && echo "OVER 10 PAGES"
  [ "$r" -eq 11 ] && echo "LOOK: page 11 must hold nothing but bibliography"
fi
[ -z "$r" ] && [ "$n" -gt 10 ] && echo "LOOK: more than 10 pages in all"
all=$(pdftotext "$F" -)
echo "$all" | grep -nEi 'funded by|supported by|grant (no|number)|award (no|number)|contract (no|number)|DE-AC[0-9]' && echo "LOOK: funding or contract text"
echo "$all" | grep -nEi 'github\.com|gitlab\.|our (previous|prior|earlier) (work|paper)|our (center|centre|laboratory)' && echo "LOOK: may identify authors"
echo "$all" | grep -qi 'acknowledg' && echo "LOOK: acknowledgments allowed only for anonymous AI disclosure"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

The sweep finds the bibliography heading, not the end of your text. When it points to page 11, open that page: the right column must not carry the end of the conclusion. Machine names are not flagged on purpose, since the guidance encourages them.

## The form

- Abstract and metadata by 25 March, paper by 1 April, no extensions.
- Primary area, and a secondary one.
- Conflicts: advisors and advisees, family, collaborators of the past five years (co-authors, co-PIs, funders and funded), close friends, and people at your primary institution in the past five years or being hired there. The system also checks prior publications.
- Identity-revealing explanations, such as what an anonymous reference is, go only in the separate chair-visible field.
- AD form afterwards, by 28 April.

The system named on the page is Linklings, and a sample form can be viewed before signing in. Read it in February.

## Programme committee authors

There is no limit on submissions by committee members under double anonymity, but at most four accepted papers per member. Track co-chairs have submission limits.

## Common blockers

| Blocker | Fix |
|---|---|
| Title block still carries real authors | Use the template's anonymous option and clear PDF metadata |
| Class set to `acmsmall` or `manuscript` | Switch to `sigconf` and repaginate |
| Spacing squeezed with negative skips | Cut content; a template violation risks rejection |
| Contract number in acknowledgments | Remove until the final version |

## Output

```text
[SC submission] ready / blocked by <items>
[Pages] bibliography starts p<n>
[Areas] <primary> / <secondary>
[Anonymity] metadata, text, links
[AI text] disclosed or none
[AD owner] <name>, due 28 Apr
```

## Reverify each cycle

- Limit, class option, form fields, committee caps.
