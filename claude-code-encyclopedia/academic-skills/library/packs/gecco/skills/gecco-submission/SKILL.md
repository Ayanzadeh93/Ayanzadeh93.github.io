---
name: gecco-submission
description: Use when auditing a GECCO PDF and the submission form: abstract first, 8 pages before references or 4 in total, acmart sigconf anonymous review, supplement and code. Does not edit.
---

# GECCO submission

Full papers are at most 8 pages excluding references. Poster-only papers are at most 4 pages including references. Papers over the limit are rejected without review.

Call: https://gecco-2027.sigevo.org/Call-for-Papers

## Header

The call gives the LaTeX options: `acmart` with `format=sigconf`, `anonymous=true`, `review=true`, and `dvipsnames`.

## Sweep

```bash
F=paper.pdf; KIND=full   # full | poster
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); [ -n "$n" ] || { echo "STOP: cannot read $F"; exit 1; }
r=""; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
case $KIND in
 full) echo "references start on page ${r:-NOT FOUND} of $n"; [ -n "$r" ] && [ "$r" -gt 9 ] && echo "OVER 8 PAGES"; [ "$r" = 9 ] && echo "LOOK: page 9 may hold only references";;
 poster) [ "$n" -gt 4 ] && echo "OVER 4 PAGES: $n";;
 *) echo "STOP: unknown kind"; exit 1;;
esac
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'funded by|supported by|grant (no|number)|our (previous|prior|earlier) (work|paper|algorithm)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.(com|io)|gitlab\.' && echo "LOOK: links can identify you"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

## Form

- Abstract of at most 200 words by 18 January for full papers. Poster-only needs none.
- Track chosen with care.
- Supplement anonymized. Code if central.
- Not under review elsewhere. arXiv is allowed.
- No hidden instructions in the file: prompt injection means desk rejection.

## Duties if accepted

Register by 10 May 2027, attend and present in person.

## Common failures

| Failure | Fix |
|---|---|
| Appendix inside the PDF after page 8 | Move it to supplementary material |
| `anonymous=true` set but names in acknowledgments macro or PDF metadata | Search the built PDF, not the source |
| Wrong track | Read track descriptions again before the abstract |
| 200-word abstract too long | Count in the form |
| Identifying repository link | Upload code instead |

## Confirm the upload

Download what the system stored and run the sweep on it. Check the supplement and code archives open.

## Output

```text
[GECCO submission] ready / blocked by <items> · <full|poster>, track <x>
[Pages] <n> before references
[Anonymity] clean · [Supplement/code] <state>
```

## Reverify each cycle

- Limits, header options, abstract date.
