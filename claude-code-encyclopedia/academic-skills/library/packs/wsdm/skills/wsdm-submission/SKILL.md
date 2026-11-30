---
name: wsdm-submission
description: Use when auditing a WSDM PDF and the CMT entry. Checks nine counted pages, anonymity with permitted company names, the ethics section, caps, and conflicts. Does not judge novelty.
---

# WSDM submission

Use this on the compiled file and the form.

Call: https://www.wsdm-conference.org/2027/cffp.html · Portal: Microsoft CMT, linked there

## Requirements

- `\documentclass[sigconf,anonymous,review]{acmart}`, English, PDF.
- 9 pages with diagrams, tables, appendices. References and ethical considerations beyond.
- Ethical considerations before the references.
- No author information, no citation or discussion that makes authorship apparent.
- Non-standard fonts embedded.
- Full author list in CMT. No changes after the abstract deadline.
- No author on more than 10 full papers. Later ones are rejected without review.
- Topic inside the theme, or desk rejection.

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Author|Title|Pages):'
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); eth=""; ref=""
for p in $(seq 1 "$n"); do t=$(pdftotext -f $p -l $p "$F" -)
  [ -z "$eth" ] && echo "$t" | grep -qiE '^([0-9]+ +)?ethical considerations?$' && eth=$p
  [ -z "$ref" ] && echo "$t" | grep -qiE '^references$' && ref=$p; done
echo "ethics starts on page ${eth:-MISSING}; references on page ${ref:-MISSING}"
[ -n "$eth" ] && [ -n "$ref" ] && [ "$eth" -gt "$ref" ] && echo "ETHICS IS AFTER REFERENCES"
pdftotext "$F" - | grep -nEi 'acknowledg|our (company|platform|team|lab|previous|prior|earlier)|we (previously|recently) (proposed|published)|github\.com|huggingface\.co' || echo "no identity phrase"
# Lines that already occur before the references are running heads, not appendix headings.
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp
[ -n "$ref" ] && pdftotext -f "$ref" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^(APPENDIX|Appendix)|^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: a heading after the references. Appendices count toward the nine pages"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass' --include='*.tex' . | grep -v 'sigconf,anonymous,review' || true
```

"Our platform" fails. "The platform" or the platform's name passes. If the ethics section shares page 9 or 10 with body text, look at where the body ends.

## The stored copy

The call asks you to verify what is stored on the site. Download from CMT, open on another machine, check fonts, figures, page count, and that it is the right version. A file that does not print properly may be rejected.

## Conflicts in CMT

Domain conflicts: every institution of employment now or in the last 12 months, for each author. Personal ones: co-authors and co-investigators in the last 24 months, active projects, job candidacy, honoraria, stipends or grants in the last 12 months (except modest ones), family and close friends, advisor and advisee without time limit, and deep animosity. Failing to disclose can bring penalties beyond rejection. Associate Chairs see the authors and check.

## Before you press submit

1. Author list and order are those of the abstract.
2. Each author knows their count and confirms not to exceed ten.
3. Nothing overlapping is under review, and none will be during review.
4. ORCID for all.
5. Subject areas chosen by where the right reviewers are.
6. The abstract on the form is anonymous and equals the PDF's.

## Output

```text
[WSDM submission] ready / blocked
[Body ends] page <n> of 9 · ethics page <n> before references page <n>
[Identity] <hits> · company mentions neutral: yes/no
[Fonts] embedded · [Class] correct
[Caps] highest author count <n> of 10
[Conflicts] domain + personal by author <n of n>
[CMT copy] downloaded, opened elsewhere: yes/no
```

## Reverify each cycle

- Class line, limit, ethics rule, caps, conflict windows.
