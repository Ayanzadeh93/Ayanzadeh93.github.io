---
name: icpc-submission
description: Use when auditing an ICPC 2027 PDF and HotCRP entry by track: page limits, IEEEtran options, appendices, anonymity or the lack of it, AI disclosure and reference checks. Does not edit the paper.
---

# ICPC submission

Research papers are up to 10 pages of main text, with all figures, tables and appendices inside, and 2 more pages that hold only references.

Call: https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track

## Limits and sites

| Type | Main + references | Anonymous | Submission site |
|---|---|---|---|
| research | 10 + 2 | yes | https://icpc2027-technical.hotcrp.com |
| era | 4 + 1 | yes | https://icpc27-era.hotcrp.com/ |
| rene-full | 10 + 2 | no | https://icpc2027-rene.hotcrp.com |
| rene-short | 4 + 1 | no | https://icpc2027-rene.hotcrp.com |
| tool | 4 + 1 | no | https://icpc2027-td.hotcrp.com |

All use the IEEE conference template: title in 24pt, text in 10pt, `\documentclass[10pt,conference]{IEEEtran}` without `compsoc` or `compsocconf`. The calls warn that changes to spacing or font size can mean desk rejection.

## Sweep

Set `F` and `TYPE`, then run in bash.

```bash
F=${F:-paper.pdf}; TYPE=${TYPE:-rene-full}   # research | era | rene-full | rene-short | tool
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null 2>&1 || { echo "STOP: $t not found (install poppler). Nothing was checked."; exit 1; }; done
[ -r "$F" ] && pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F as a PDF. Nothing was checked."; exit 1; }
case $TYPE in research) M=10; R=2; A=1;; era) M=4; R=1; A=1;; rene-full) M=10; R=2; A=0;; rene-short) M=4; R=1; A=0;; tool) M=4; R=1; A=0;; *) echo "STOP: unknown TYPE $TYPE"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages:/{print $2}'); ref=""
for p in $(seq 1 "$n"); do pdftotext -f "$p" -l "$p" "$F" - | grep -qE '^ *(R ?EFERENCES|References) *$' && { ref=$p; break; }; done
echo "pages $n, reference heading on page ${ref:-NOT FOUND}; limit $M + $R"
[ "$n" -gt $((M+R)) ] && echo "OVER: $n pages, at most $((M+R))"
if [ -z "$ref" ]; then echo "LOOK: find the reference heading by eye"
elif [ "$ref" -gt $((M+1)) ]; then echo "OVER: main text runs past page $M"
elif [ "$ref" -eq $((M+1)) ]; then echo "LOOK: page $ref must start with the references, with no text, table or figure above"; fi
[ -n "$ref" ] && pdftotext -f "$ref" "$F" - | grep -nE '^ *(A ?PPENDIX|Appendix)' && echo "OVER: appendix after the references; appendices count in main text"
pdfinfo "$F" | grep -qE '^Page size: +612 x 792' || echo "LOOK: not US letter; compare with the IEEE template you used"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "font not embedded: "$1}'
if [ "$A" = 1 ]; then
  pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
  pdftotext "$F" - | grep -niE 'our (previous|prior|earlier) |funded by|supported by|grant (no|number)|github\.com|gitlab\.' && echo "LOOK: possible identity clue"
  pdftotext "$F" - | grep -niE '[a-z0-9._-]+@[a-z0-9-]+\.[a-z]{2,}' && echo "LOOK: e-mail address"
else
  pdftotext -l 1 "$F" - | grep -niE 'anonymous|author\(s\)|withheld' && echo "LOOK: this track is not double-anonymous; put names back"
fi
pdftotext "$F" - | grep -nE '\?\?|\[\?\]' && echo "BROKEN REFERENCE OR CITATION"
echo "identifiers to verify by hand:"; pdftotext "$F" - | grep -oE '10\.[0-9]{4,9}/[^ ]+|arXiv:[0-9.]+' | sort -u
```

The heading search expects the IEEEtran small-capitals heading as text; if it prints NOT FOUND, the page checks did not run.

## Generative AI

The research page quotes ACM and IEEE rules: tools are not authors; AI use in doing the research is documented; IEEE wants AI-generated content disclosed in the acknowledgements with the tool, sections and extent; pure grammar editing generally needs no disclosure, though IEEE recommends it. The ERA and RENE pages quote an older ACM wording that permits generative content if fully disclosed. Disclose in the acknowledgements and, for research use, in the method section. Keep the acknowledgement free of names in anonymous tracks.

## Research and ERA anonymity

- No author names.
- Own work cited in third person.
- A preprint may exist, but under a different title and with no mention of ICPC.
- Contact the chairs, never committee members.

## Desk rejection list from the research call

Placeholder abstract; large change between registered abstract and paper; over length; format violations; anonymity violations; hallucinated, fabricated or unverifiable references, data or results; clearly out of scope.

## Eligibility and form

- Not published and not under review elsewhere.
- No submissions in any track from the General Chair, Program Chairs, their current students or current postdocs (stated on the research and tool pages).
- ORCID for every author.
- Human participant compliance declared.
- Conflicts entered early; the PDF can follow.

## Output

```text
[ICPC submission] ready / blocked by <items> · type <x>
[Pages] <n> total, references from p<n>
[Format] IEEEtran 10pt conference, fonts embedded
[Anonymity] clean / not anonymous by rule
[AI disclosure] <where> / none used
[References verified] <n of n>
```

## Reverify each cycle

- Limits per track, anonymity per track, site links, AI wording.
