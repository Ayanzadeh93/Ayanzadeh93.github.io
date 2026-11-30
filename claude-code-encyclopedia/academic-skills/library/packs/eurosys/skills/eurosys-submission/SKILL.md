---
name: eurosys-submission
description: Use when auditing a EuroSys PDF and HotCRP entry: 12 pages, block size, 10-point type, anonymity, preprint name, AI disclosure, per-author limit. Does not edit the paper.
---

# EuroSys submission

Use this on the file that will be uploaded.

Call: https://2027.eurosys.org/cfp.html · Sites for 2027: https://eurosys27-spring.hotcrp.com/ and https://eurosys27-fall.hotcrp.com/

## Template

The SIGPLAN LaTeX or Word template is encouraged. One safe beginning, with 10-point text:

```latex
\documentclass[sigplan,10pt,anonymous,review]{acmart}
\settopmatter{printfolios=true,printacmref=false}
\renewcommand\footnotetextcopyrightpermission[1]{}
```

Numbers are required on all pages, and `printfolios` prints them. Compare the leading and the text block with the rule, because templates change.

## Sweep

```bash
F=paper.pdf; OLDNAME='PublicSystemName'     # name in preprint or repository; empty if none
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Pages|Page size)'
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { r=$p; break; }; done
echo "references start on page ${r:-NOT FOUND}"
[ -n "$r" ] && [ "$r" -gt 13 ] && echo "OVER 12 TECHNICAL PAGES"
[ "$r" = 13 ] && echo "LOOK: references start on 13. Nothing but references may be on that page"
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp   # running heads, not headings
[ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^(APPENDIX|Appendix)|^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: appendix after the references"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|system)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|bitbucket\.org|zenodo\.org|arxiv\.org/abs' && echo "LOOK: each link must not lead to you"
[ -n "$OLDNAME" ] && pdftotext "$F" - | grep -nF "$OLDNAME" && echo "PUBLIC NAME PRESENT"
pdftotext "$F" - | grep -nEi 'generative|language model|ChatGPT|Copilot|Claude|Gemini' | head -3 || true
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

Type size and text block are not visible to these tools. Open the file at 100%, hold a ruler: 178 mm wide, 229 mm high, 8 mm between columns. Then look at the smallest figure label.

A line that names a model may be your subject. It is there so you can see whether a disclosure exists at all.

## Anonymity by reading

Names, institution, funding, thanks, cluster names, trace owners, city in a figure, usernames in a listing, logo in a screenshot. Repository links: open logged out and read the commit history too. The contents must hold no clue, so a link to a clean page that links to the lab is a fault.

## Preprint exists?

Then the title must be substantially different and the system name too. Search PDF, supplementary file, figures, code, bibliography.

## Form

- Title and abstract a week earlier.
- All authors, and for each: count of submissions in this cycle, at most three.
- Conflicts under ACM's policy.
- Workshop version and explanation of new material, if any.
- Anonymous citation and emailed copy for related work under review.
- Human participants: ACM's policy applies. State approval without naming the board.
- No nondisclosure agreement. Papers with one are returned.
- Supplementary file, optional and anonymous.
- ORCID for everyone.

## Last

Not under review elsewhere, not published. If rejected at EuroSys in the cycle just before, not eligible. Download the stored file, compare checksums, and read page 1 of it.

## Output

```text
[EuroSys submission] ready / blocked by <items> · cycle <x>
[Technical pages] <n>/12 · [Block] <mm> · [Smallest type] <pt, where>
[Identity] metadata, phrases, links, history, figures: clean
[Preprint] different title and name confirmed / no preprint
[AI disclosure] present at <place> / no use
[Per author] max <n>/3 · [Previous EuroSys cycle] not rejected there
[Form] conflicts, workshop, concurrent, supplement
[Stored file] downloaded and identical
```

## Reverify each cycle

- Site addresses, limits, and the preprint wording.
