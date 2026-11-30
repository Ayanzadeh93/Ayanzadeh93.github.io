---
name: conext-submission
description: Use when auditing a CoNEXT PDF, bbl, and form before registration or upload. Checks length by type, acmsmall, anonymity, ethics, artifact summary, and opt-ins. Does not improve the science.
---

# CoNEXT submission

Run this on the built PDF and the bibliography file.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

Sites: https://conext27-winter.hotcrp.com for December, https://conext27-june.hotcrp.com for June. The June site was not open on 29 November 2026 (404). Instructions: https://conferences.sigcomm.org/co-next/2027/#!/submission

## What the call fixes

- Long: 16 pages, 4 appendix. Short: 10 pages, 2 appendix. References unlimited.
- Single column, 10pt, ACM small template.
- Double-anonymous: no names, affiliations, or thanks to people and organizations.
- Ethics statement in every paper.
- Artifact summary in the appendix if anything will be released.
- `.bbl` uploaded.

```latex
\documentclass[acmsmall,anonymous,review]{acmart}
```

That line is the one on the submission instructions page, which says the template is already 10pt by default: https://conferences.sigcomm.org/co-next/2027/#!/submission

## Sweep

```bash
F=paper.pdf; B=paper.bbl
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Pages|Page size|Author|Title):'
echo "pages where main parts start:"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}')
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -nE '^(References|REFERENCES|A$|A +[A-Z]|Ethic|ETHIC)' | sed "s/^/p$p: /"; done
pdftotext "$F" - | grep -niE 'ethic' || echo "NO ETHICS STATEMENT"
pdftotext "$F" - | grep -nEi 'acknowledg|funded by|grant no|github|gitlab|\.edu\b|AS ?[0-9]{2,6}\b|our (previous|prior|earlier)' || true
grep -nEi 'github|technical report|thesis|to appear|submitted|personal' "$B" || true
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"'
```

Save it as a file and run `bash sweep.sh`. AS numbers, prefixes, and host names identify a campus as surely as a name. So do a capture's MAC vendor, a map with one city, and a carrier described as "the largest in" somewhere.

## Read by eye

1. Figures: window titles, shell prompts, file paths.
2. Testbed description: could only one lab own it? Give properties, not brands of fame.
3. Dataset access statements, which often name the partner.
4. Appendix: summary and AI disclosure present if needed.
5. Approval mentioned without the board's name.

## On the form

Type, topics, conflicts, badge opt-in. Opt-in is before the deadline or never. Register first: registration is a week earlier than the paper in both rounds. Abstract and title on the form are anonymous too.

## Severity

| Found | Why it matters |
|---|---|
| No ethics statement | The call says the paper may be rejected |
| Over length, two-column, or smaller type | Violates the stated format |
| Names, thanks, or identifying repository | Breaks double-anonymous review |
| A reference that does not exist | The `.bbl` is collected to find it |
| Rejected here less than 12 months ago | Not eligible |
| Same work elsewhere, or in a revision here | Still under review |

## Output

```text
[CoNEXT submission] ready / blocked · round <Dec/Jun> · type <long/short>
[Pages] body <n>/<limit> · appendix <n>/<limit>
[Present] ethics, artifact summary, AI note, bbl: <yes/no each>
[Opt-in] badges <yes/no>
[Identity] <hits: file, place>
[Eligibility] 12 months <ok> · elsewhere <ok>
[Stored copy] compared <yes/no>
```

## Reverify each cycle

- Portal names, class line, limits, and the submission instructions page.
