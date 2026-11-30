---
name: ics-submission
description: Use when auditing an ICS PDF and HotCRP form. Checks sigconf without any change, 11 pages with no appendix, full self-citations, metadata, and four-year conflicts. Does not improve the argument.
---

# ICS submission

Run this on the file, then on the form.

Rules, 2026: https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html · One HotCRP site per cycle, linked there.

## Rules that end a submission

| Rule | Consequence stated |
|---|---|
| Template modified in any way | Desk rejection |
| Contacting committee members about the paper | Immediate rejection |
| Overlap published or under review elsewhere | Rejection |
| Undeclared conflict that causes a problem, or false ones | May be rejected |

Also: `\documentclass[sigconf]{acmart}`, at most 11 pages, unlimited references, no appendix, printable PDF, anonymous paper and anonymous abstract.

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Title|Author|Subject|Keywords|Creator|Producer|Pages):'
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { r=$p; break; }; done
echo "references start on page ${r:-NOT FOUND}, limit 11, total $n"
[ -n "$r" ] && [ "$r" -gt 12 ] && echo "OVER 11 PAGES"
pdftotext "$F" - | tr '\f' '\n' | grep -nE '^(APPENDIX|Appendix)' && echo "APPENDIX: not allowed"
# Lines that already occur before the references are running heads, not appendix headings.
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp
[ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: a lettered heading after the references. Appendices are not allowed"
pdftotext "$F" - | grep -nEi 'removed for (blind|double)|anonymi[sz]ed for|\[?(citation|reference) (omitted|removed)|blinded (citation|reference)' && echo "ICS FORBIDS OMITTED OR ANONYMIZED REFERENCES"
pdftotext "$F" - | grep -nEi 'acknowledg|\bgrants?\b|our (previous|prior|earlier)|we (previously|earlier)|github\.com|gitlab' || echo "no identity phrase"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass|geometry|enlargethispage|setlength|vspace\*?\{-|titlespacing|\\(tiny|scriptsize)|baselinestretch' --include='*.tex' --include='*.sty' . || true
```

The letter check looks after the references, where acmart prints appendix headings such as "A Proofs". An appendix placed before them shows up only to your eyes. Read each hit of the last line. `geometry` and `setlength` are template changes. A negative `vspace` is one too, under a rule that says "in any way".

## Read yourself

1. System name is new, in text, listings, plots, and file names.
2. The abstract in HotCRP is anonymous.
3. Every reference to your work is complete and in the third person.
4. Non-archival and arXiv versions are declared on the form, if the text ignores them.
5. Machine and center nicknames are gone.

## Conflicts

Anyone who may review, and not only the committee:

- advisors, advisees, and family: always
- collaboration in four years: project, paper, or proposal pending or awarded
- same institution in four years, or active employment discussions
- direct funding relationship
- leadership or PIs under the same umbrella award, under the conditions on the page
- anyone who could not be objective

Not conflicts by themselves: committees, tutorials, service reports, working on similar topics. Prospective students conflict with places they are talking with. Be reasonable: you may be asked to justify.

## Output

```text
[ICS submission] ready / blocked · cycle <x>, not in the other
[Pages] <n> of 11, appendix none · [Template] untouched
[References] none omitted · third person
[Metadata] clean · [Names] new, everywhere
[Form] abstract anonymous, prior versions declared, topics set
[Conflicts] four years, all possible reviewers: <n of n>
[Stored file] compared
```

## Reverify each cycle

- Every rule in the first table, and the site for your cycle.
