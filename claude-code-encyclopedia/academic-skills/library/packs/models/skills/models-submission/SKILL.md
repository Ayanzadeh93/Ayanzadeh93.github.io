---
name: models-submission
description: Use when checking a MODELS 2027 PDF before EasyChair upload: 10 plus 2 pages, IEEE US Letter, room left for authors, anonymity for Foundations only. Does not edit.
---

# MODELS submission

Abstract 12 March and paper 19 March 2027, 23:59 AoE, no extensions. Upload to https://easychair.org/conferences/?conf=models2027 in the track you chose.

Call: https://conf.researchr.org/track/models-2027/models-2027-research-papers

## Length

Foundations and Practice papers are up to 10 pages of main text, with all figures, tables and appendices, plus 2 pages holding only references. The limit is strict and extra pages cannot be bought at any stage. Papers that break the page or formatting rules are desk-rejected without review.

## The blank space rule

For Foundations, the call says the limit applies to the final, non-anonymous version, so a submission cannot use all the space unless it leaves blank room for the removed author information. An illustration: six authors in three institutions with ORCID links can need a third of a column on page 1, and acknowledgments need more. If your blind text ends at the last line of page 10, you are over in effect.

Practical method: keep a private build with the real author block and acknowledgments and make that one fit first.

## Format

IEEE conference two-column, 8.5 by 11 inches, LaTeX or the US Letter Word template. The call notes IEEE requires ORCIDs and gives the orcidlink commands for LaTeX; in the blind version leave them out with the names.

## Sweep

```bash
F=paper.pdf; TRACK=foundations   # foundations | practice | nier2026
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: cannot find $t; install poppler. Nothing checked."; exit 1; }; done
case $TRACK in foundations|practice) MAIN=10; TOTAL=12;; nier2026) MAIN=6; TOTAL=7;; *) echo "STOP: TRACK must be foundations, practice or nier2026"; exit 1;; esac
[ -r "$F" ] && pages=$(pdfinfo "$F" 2>/dev/null | awk '/^Pages:/{print $2}')
[ -n "$pages" ] || { echo "STOP: $F is missing or not a readable PDF. Nothing checked."; exit 1; }
[ "$(pdftotext "$F" - 2>/dev/null | wc -w)" -gt 20 ] || { echo "STOP: no usable text in $F. Nothing checked."; exit 1; }
start=""; p=1; while [ $p -le "$pages" ]; do pdftotext -f $p -l $p "$F" - | grep -qE '^ *(R ?EFERENCES|References) *$' && { start=$p; break; }; p=$((p+1)); done
echo "total $pages of $TOTAL; References heading on page ${start:-not found}"
[ "$pages" -le "$TOTAL" ] || echo "REJECT RISK: too many pages"
if [ -n "$start" ]; then
  [ "$start" -le $((MAIN+1)) ] || echo "REJECT RISK: main text goes past page $MAIN"
  [ "$start" -eq $((MAIN+1)) ] && echo "CHECK BY EYE: nothing but references on page $start"
  pdftotext -f "$start" "$F" - | grep -nE '^ *(A ?PPENDIX|APPENDIX|Appendix)' && echo "CHECK: appendices belong inside the $MAIN pages"
else echo "CHECK BY EYE: could not locate the references"; fi
pdfinfo "$F" | grep -E '^Page size' | grep -q '612 x 792' || echo "CHECK: expected US Letter"
if [ "$TRACK" != practice ]; then
  pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonym && echo "BLIND: author field set in PDF metadata"
  pdftotext "$F" - | grep -nEi 'orcid\.org|our (previous|earlier|prior) (work|paper|approach|tool)|acknowledg' && echo "BLIND: check the lines above"
  pdftotext "$F" - | grep -niE 'submitted to models' && echo "BLIND: do not mark the venue"
fi
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "font not embedded: " $1}'
```

The script cannot judge the blank space for authors, read text inside figures or open links.

## Blind list for Foundations

No author names; own work in third person; preprints allowed but not labelled as submitted to MODELS 2027; shared data and repositories must not identify you.

## Practice

Single-anonymous: names stay on the paper.

## Integrity

Not published and not under review elsewhere while MODELS considers it; the call cites the ACM plagiarism policy and IEEE plagiarism FAQ. Submissions are screened for hallucinated references and content. The pages read on 2026-12-07 do not set out a rule on disclosing AI assistance; check the IEEE author pages and the live call.

## Output

```text
[MODELS submission] ready / blocked: <>
[Track] Foundations / Practice
[Pages] main ends p<>, total <>, author space reserved: yes / n.a.
[Blind] clean / <hits> / not required
[References] verified by a person
```

## Reverify each cycle

- Limits, anonymity bullets, screening and AI rules.
