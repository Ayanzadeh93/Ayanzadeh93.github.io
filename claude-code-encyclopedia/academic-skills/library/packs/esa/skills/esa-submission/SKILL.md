---
name: esa-submission
description: Use when auditing an ESA PDF and EasyChair entry before the deadline: 500-line limit, socg-lipics-v2021 class, authors on title page, marked appendix, one track, conflicts. Runs checks. Does not edit.
---

# ESA submission

## The limit

Submissions to ESA may not exceed 500 lines of text. Front matter (title, authors, affiliations), references and a clearly marked appendix are excluded. Everything else counts, including abstract, algorithms, tables and captions. This is the 2026 rule; confirm it in the next call.

Class: `socg-lipics-v2021.cls` (version 0.9 in the call) over `lipics-v2021` (version 3.1.3). The call links an Overleaf starting project. Guidelines are described as strict, with significant deviation risking rejection without reading.

Call: https://algo-conference.org/2026/esa/ · Class: https://computational-geometry.org/guidelines/socg-lipics-v2021.cls · EasyChair (esa2026 for 2026)

## How lines are counted

The class numbers lines and is accurate in most cases. Uncounted constructs are your responsibility: reduce the total to compensate. Text inside graphics can be counted by the committee's judgment.

## Sweep

It reads the highest margin line number before the references or appendix, which works when line numbers appear in the text layer. Treat the result as a floor and look at the page.

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F. Nothing was checked."; exit 1; }
txt=$(mktemp); pdftotext -layout "$F" "$txt"
cut=$(grep -nE '^[ 0-9]*(References|Appendix) *$|^[ 0-9]* A +(Appendix|Omitted|Proofs|Full)' "$txt" | head -1 | cut -d: -f1)
[ -z "$cut" ] && echo "LOOK: no References or appendix heading found; counting the whole file"
max=$(head -n "${cut:-999999}" "$txt" | grep -oE '^ {0,6}[0-9]{1,4}( {2,}|$)' | awk '$1+0>m{m=$1+0} END{print m+0}')
if [ "$max" -lt 50 ]; then echo "STOP: no line numbers found. Is this the socg-lipics class with numbering on?"; exit 1; fi
echo "highest counted line number before references: $max"
[ "$max" -gt 500 ] && echo "OVER 500 LINES"
[ "$max" -gt 480 ] && [ "$max" -le 500 ] && echo "LOOK: near the limit; add up uncounted constructs by hand"
head -40 "$txt" | grep -qi 'anonymous' && echo "FIX: ESA is not anonymous; put names on the title page"
grep -nE '\?\?|\[\?\]' "$txt" && echo "FIX: unresolved reference"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

## Source checks

- `grep -nE 'vspace\{-|geometry|linespread|nolinenumbers' *.tex` and justify or remove each hit.
- Large `tikz` or `verbatim` blocks, side-by-side minipages and tables are the usual uncounted text.

## Form and policy

- One track only: A, E or S.
- Title page: title, authors' names and affiliations, concise abstract. Single-blind.
- Conflicts with PC members, limited to these categories: family or close friend; PhD advisor or advisee (no limit), or postdoc or undergraduate mentor or mentee within 5 years; same affiliation; alleged harassment incident; reviewer owes author a favour; frequent or recent collaborator who cannot be objective.
- No prior or parallel publication, no second ESA track.
- Best Student Paper consideration needs all authors to be students, PhD candidates included, at submission.
- A presenter who can register and attend on site.
- Abstract entered by the abstract deadline (21 April in 2026, paper 23 April, AoE).

## Output

```text
[ESA submission] ready / blocked by <items>
[Track] <A/E/S> [Lines] <n>/500 (+<m> uncounted)
[Names on title page] yes [Appendix] marked
[Conflicts] entered [Student award] eligible yes/no
[Stored PDF] checked
```

## Reverify each cycle

- Line limit, class versions, anonymity mode, conflict list.
