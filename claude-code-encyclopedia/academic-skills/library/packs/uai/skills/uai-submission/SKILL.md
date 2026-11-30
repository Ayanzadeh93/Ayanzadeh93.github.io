---
name: uai-submission
description: Use when auditing a UAI PDF, ZIP, and OpenReview form. Checks 8 pages, style file, appendix on a new page, sizes, anonymity including links, and final author order. Does not change content.
---

# UAI submission

Run this on the final files.

Instructions, 2026: https://www.auai.org/uai2026/submission_instructions

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { r=$p; break; }; done
echo "pages $n, references start on page ${r:-NOT FOUND}, main limit 8"
[ -n "$r" ] && [ "$r" -gt 9 ] && echo "MAIN PART OVER 8 PAGES"
s=$(wc -c < "$F"); [ "$s" -gt 15000000 ] && echo "PDF OVER 15 MB"
[ -f supplement.zip ] && { z=$(wc -c < supplement.zip); echo "zip $z bytes of 50000000"; [ "$z" -gt 50000000 ] && echo "ZIP OVER 50 MB"; unzip -l supplement.zip | grep -E '\.git/|\.DS_Store|__MACOSX' && echo "REMOVE FROM ZIP"; }
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'acknowledg|funded|\bgrants?\b|our (previous|prior|earlier)|in \[[0-9]+\],? we' || echo "no identity phrase"
pdftotext "$F" - | grep -oE 'https?://[^ )]+' | grep -vE 'doi\.org|proceedings\.mlr|arxiv\.org/abs|openreview' | sort -u | sed 's/^/LOOK, external link: /'
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass' --include='*.tex' . | grep -vE 'uai20[0-9]{2}' && echo "CLASS IS NOT THE UAI ONE"
grep -RnE 'documentclass\[[^]]*accepted' --include='*.tex' . && echo "REMOVE 'accepted': it prints the authors"
grep -RnE 'vspace|\\small\b|\\footnotesize\b|pagebreak|geometry|fullpage|savetrees|titlesec' --include='*.tex' . | head
```

If references begin partway down page 9, the main part ended there and exceeds eight. Look at the page: references may share page 8 or start on 9.

## Read

| Check | Why |
|---|---|
| Appendices start on a new page, in the same file | Instructions |
| Claims table complete | What they judge |
| Each assumption numbered, used | What they look for |
| No link to your site, repository, or institutional storage | Forbidden |
| Grant numbers, names in thanks | Forbidden |
| Third person everywhere, supplement too | |
| LaTeX template of the **right year** | Class names contain the year |
| Ethics considered if people are concerned | Judged |

## Form

Authors and order final at the deadline. One author willing to review. Profiles complete for conflicts. Subject areas chosen for reviewers. Abstract equal to the PDF's. Two submissions by you are substantially different.

Upload the paper first: the supplement is added from the author console after it. Everything can be replaced until the deadline, so upload a full version two days early.

## Output

```text
[UAI submission] ready / blocked
[Main] <n> of 8 · references page <n> · appendix new page
[Sizes] PDF <MB>, ZIP <MB>
[Class] uai<year>, not accepted, no tricks
[Anonymous] text, links, ZIP, metadata
[Authors + order] final · [Reviewer] <name> · [Profiles] <n of n>
[Uploaded] early version <date>, final <date>, downloaded and compared
```

## Reverify each cycle

- Limits, class name, and account dates.
