---
name: icfp-submission
description: Use when auditing an ICFP PDF and HotCRP entry: category mark, 25 or 12 pages, acmsmall with numeric citations, AI Use, scripts, reserve reviewer, double-blind. Does not edit.
---

# ICFP submission

Use this two days before 25 February 2027.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers · Site: https://icfp27.hotcrp.com

## Header

```latex
\documentclass[acmsmall,screen,anonymous,review]{acmart}
\citestyle{acmnumeric}        % numeric citations are required
```

Latest ACM style. US Letter printable, black and white readable.

## Sweep

```bash
F=paper.pdf; CAT=paper      # paper | pearl | report
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $CAT in paper|pearl) L=25;; report) L=12;; *) echo "STOP: unknown category $CAT"; exit 1;; esac
P1=$(pdftotext -l 1 "$F" - | tr '\n' ' ')
[ $CAT = pearl ] && { echo "$P1" | grep -qi 'functional pearl' || echo "TITLE MARK MISSING: Functional Pearl"; }
[ $CAT = report ] && { echo "$P1" | grep -qF '(Experience Report)' || echo "TITLE MARK MISSING: (Experience Report) at the end of the title"; }
[ $CAT = paper ] && echo "$P1" | grep -qiE 'functional pearl|\(experience report\)' && echo "LOOK: a category mark on page 1 but CAT=paper"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""; a=""
for p in $(seq 1 "$n"); do x=$(pdftotext -f $p -l $p "$F" -)
  [ -z "$r" ] && echo "$x" | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && r=$p
  [ -z "$a" ] && echo "$x" | grep -qE '^(APPENDIX|Appendix)' && a=$p; done
e=$r; [ -n "$a" ] && [ -n "$r" ] && [ "$a" -lt "$r" ] && e=$a
echo "references on ${r:-NOT FOUND}, marked appendix on ${a:-none}, pages $n, limit $L"
[ -n "$e" ] && [ "$e" -gt $((L+1)) ] && echo "OVER THE LIMIT"
[ "$e" = $((L+1)) ] && echo "LOOK: page $e may hold only references or the marked appendix"
pdftotext "$F" - | grep -qiE '^([0-9]+ +)?AI Use' && echo "AI Use section present" || echo "LOOK: no AI Use section. Required if tools made code, proofs, data, tests or other artifacts"
pdftotext "$F" - | grep -nEi 'axiom|postulat' | head -3 || true
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|language|library)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|zenodo\.org|arxiv\.org/abs' && echo "LOOK: external links to supplement are not permitted"
pdftotext "$F" - | grep -cE '\[[A-Z][A-Za-z]+( et al\.?| and [A-Z][a-z]+)? [0-9]{4}' | grep -qvx 0 && echo "LOOK: author-year citations, numeric style is required"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

## Read for identity

Names, places, acknowledgements, package names, a language everyone knows as yours described as "ours". Third person. Supplement with the same care.

## Form

- Category marked on the web page too.
- Reserve reviewer: senior author, or the exemption that applies: no senior author; a senior one is on the committee; or each senior author is new to SIGPLAN (fewer than three papers at PLDI, POPL, OOPSLA, ICFP), chairs a major SIGPLAN conference in 2027-2028, or has a circumstance cleared by the chair three days before.
- TPMS profile: same e-mail as HotCRP, five to ten papers.
- Supplement uploaded, with scripts if proofs are a main contribution.
- Four per author at most. Chairs do not submit.
- Conflicts. SIGPLAN republication policy. ORCID.

## Output

```text
[ICFP submission] ready / blocked by <items> · category <x>, marked in title and form
[Pages] <n>/<L>, appendix marked <yes/none>
[AI Use] present / not applicable because <x> · [Axioms] stated
[Supplement] uploaded, anonymous, scripts <complete / n.a.>
[Reserve reviewer] <who>, TPMS done / exempt <which>
[Citations] numeric · [Identity] clean · [Links] none
```

## Reverify each cycle

- Every rule marked new, and exemptions.
