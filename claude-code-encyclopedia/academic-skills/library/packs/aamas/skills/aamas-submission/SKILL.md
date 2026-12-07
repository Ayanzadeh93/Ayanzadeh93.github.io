---
name: aamas-submission
description: Use when running the last audit of an AAMAS main-track PDF, zip and OpenReview form: 8 pages plus references, double-blind, unmodified style, reciprocal reviewer, frozen metadata. Reports problems. Does not edit files.
---

# AAMAS submission

## State of this cycle

The 2027 main-track deadline was 8 October 2026, end of day AoE, and the Q&A bars every change after it. On 7 December 2026 use this skill to prepare the next edition, then re-read the new call before trusting any number here.

Call: https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/
Instructions: https://warwick.ac.uk/fac/sci/dcs/aamas2027/guidelines-and-policies/instructions/

## The format rules

Main-track papers are up to 8 pages, with any number of additional pages containing bibliographic references. Papers are in English, PDF, prepared for double-blind review, in the conference's LaTeX style; LaTeX is mandatory, and style files and layout parameters must not be changed. Squeezing tricks are ruled out. The same length and format apply to Proceedings and Findings.

One disagreement between official pages: the reviewer guidelines describe the desk-reject test as more than 8 pages "excluding references and appendices", while the instructions allow only references beyond 8 and the Q&A says an in-paper appendix counts. Follow the stricter reading: nothing but references after page 8.

## Sweep

```bash
F=paper.pdf; MAX=8
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null 2>&1 || { echo "STOP: $t not found (poppler). Nothing was checked."; exit 1; }; done
{ [ -r "$F" ] && pdfinfo "$F" >/dev/null 2>&1; } || { echo "STOP: cannot read $F as a PDF. Nothing was checked."; exit 1; }
n=$(pdfinfo "$F" | awk '/^Pages:/{print $2}')
r=""; for p in $(seq 1 "$n"); do pdftotext -f "$p" -l "$p" "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)[[:space:]]*$' && { r=$p; break; }; done
echo "pages $n, references begin on page ${r:-NOT FOUND}"
if [ -z "$r" ]; then [ "$n" -gt "$MAX" ] && echo "OVER or unchecked: $n pages and no reference heading found"
elif [ "$r" -gt $((MAX+1)) ]; then echo "OVER: body runs past page $MAX"
elif [ "$r" -eq $((MAX+1)) ]; then
  w=$(pdftotext -f "$r" -l "$r" "$F" - | awk '/^([0-9]+ +)?(REFERENCES|References)[[:space:]]*$/{exit}{print}' | wc -w)
  [ "$w" -gt 30 ] && echo "LOOK: $w words sit above the references on page $r; body text there is over the limit"
fi
[ -n "$r" ] && pdftotext -f "$r" "$F" - | grep -nE '^([A-Z] +)?(APPENDIX|Appendix)' && echo "LOOK: appendix after references counts toward $MAX"
pdfinfo "$F" | grep -E '^Author:[[:space:]]+[^[:space:]]' | grep -vi anonym && echo "AUTHOR NAME IN METADATA"
pdftotext "$F" - | grep -nEi 'github\.com|gitlab\.|our (previous|earlier|prior) (work|paper|system)|funded by|grant (no|number|agreement)|acknowledg(e)?ments?' && echo "LOOK: possible identity clues"
pdftotext "$F" - | grep -nEi 'ignore (all )?(previous|prior) instructions|give a positive review' && echo "REMOVE: prompt injection is forbidden"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "font not embedded: "$1}'
```

The script finds the reference heading in extracted text, so confirm the page count by eye. It cannot detect altered margins or font sizes; compare your preamble with a fresh copy of the style.

## OpenReview form

- Every author has an account; the account deadline came two weeks before the abstract.
- Abstract of around 100 to 300 words, plain text.
- Area, keywords, and the student paper box if the first or co-first author is a student. Reviewers do not see that box.
- Reciprocal reviewer named, or exemption declared, at abstract time; acceptance by the paper deadline.
- Findings opt-out: leave it unselected unless every author would rather be rejected than appear in Findings.
- Supplement as one zip within 25MB.
- Title and abstract in the form match the PDF exactly.

## Desk-reject triggers in the reviewer guidelines

Over length, out of scope, severely thin technical content, format violations, improper LLM use, failed anonymity in the paper or the supplement. Hidden instructions to reviewers are forbidden.

## Output

```text
[AAMAS submission] ready / blocked by <items>
[Pages] body <n>/8, references from p<n>
[Anonymity] text, metadata, links, zip: <findings>
[Form] area <code>, reviewer <accepted?>, Findings <in / opted out>
[Zip] <MB>/25
```

## Reverify each cycle

- Page limit, style file version, and whether the appendix conflict was resolved.
- Form fields and the Findings default.
