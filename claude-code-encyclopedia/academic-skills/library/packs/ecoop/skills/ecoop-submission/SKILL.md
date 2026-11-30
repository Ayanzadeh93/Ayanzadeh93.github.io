---
name: ecoop-submission
description: Use when auditing an ECOOP submission on HotCRP: category, permitted layout, double anonymity, supplement, conflicts, reserve reviewer, AI policy. Does not edit content.
---

# ECOOP submission

Use this on the final file.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers · Site: https://ecoop27.hotcrp.com/

## Layout

LIPIcs of Dagstuhl is the proceedings format. PACMPL and TOPLAS formatted papers can be submitted as such, with the understanding that they will be reformatted and reduced if accepted. No page limit at submission.

```latex
\documentclass[a4paper,UKenglish,cleveref,autoref,anonymous]{lipics-v2021}
% or, when resubmitting:
\documentclass[acmsmall,anonymous,review]{acmart}
```

Take the current class from Dagstuhl. `anonymous` hides author blocks and not your text.

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Title|Pages|Page size)'
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi 'anonymous' && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References|Bibliography)$' && { r=$p; break; }; done
echo "pages $n, references start on ${r:-NOT FOUND}"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|tool|system)|we (previously|earlier) (showed|introduced|presented)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|bitbucket\.org|drive\.google|dropbox' && echo "LOOK: external links are discouraged and must be fully anonymous"
pdftotext -l 1 "$F" - | grep -v 'permissions@acm.org' | grep -nE '[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|orcid\.org' && echo "LOOK: address or ORCID on page 1"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

The length is information and not a check. If the pages before references exceed what fits into 25 LIPIcs pages, you have work later.

## Read for identity

Third person for own work. No acknowledgements that give you away. No institution. Copyright statements in code, headers of listings, names in test data, URLs in screenshots. System names are **not** changed. Nothing is weakened for the sake of anonymity. If the paper cannot be anonymized without weakening it, write to the chairs.

## Form

- Category: exactly one of research, replication, experience, pearl / brave new idea.
- Intention to submit an artifact after acceptance, asked at submission.
- Supplement attached, anonymous, opened by somebody else.
- Reserve reviewer policy: agreed by all authors.
- Conflicts declared.
- Confidential comment to the chairs for unpublished workshop talks and delicate situations.
- Related simultaneous submissions told to all relevant chairs.
- If rejected in the previous round: sufficiently different. State how in the confidential field.
- If a revision: says so, with the list of changes.
- AI conditions from the call checked by every author.

## Last

Title and abstract in the form equal those in the PDF. Download and open the stored files, paper and supplement, on another machine.

## Output

```text
[ECOOP submission] ready / blocked by <items> · round <n>, category <x>
[Layout] LIPIcs / PACMPL / TOPLAS · pages before references <n>, estimate in LIPIcs <n>
[Identity] metadata, text, links, page 1: clean
[Supplement] attached, anonymous, opened by <who>
[Policies] reserve reviewer, AI, republication: agreed
[Confidential] workshop talk / sibling / previous round: <told>
[Stored files] opened elsewhere
```

## Reverify each cycle

- Layouts, form questions, and policies that authors accept.
