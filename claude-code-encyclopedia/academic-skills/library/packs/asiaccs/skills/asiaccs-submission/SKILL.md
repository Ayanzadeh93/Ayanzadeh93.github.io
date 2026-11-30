---
name: asiaccs-submission
description: Use when auditing an AsiaCCS PDF and HotCRP entry. Checks 12 plus 10 pages, kept ACM block, Open Science appendix, anonymity, ORCIDs, track, and two-year conflicts. Does not edit text.
---

# AsiaCCS submission

Run this on the final PDF.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/ · Round 2: https://asiaccs27cycle2.hotcrp.com/

## Desk rejection, from the call

Fabricated content such as invented references. No Open Science appendix. Abuse of conflict declarations. Failure to anonymize. Attempts to disrupt review, such as prompt injection or malware in the PDF or artifacts. Format violations risk rejection unread.

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}')
find_page() { for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qiE "$1" && { echo $p; return; }; done; }
r=$(find_page '^references$'); o=$(find_page '^([A-Z] +)?open science$'); e=$(find_page '^([A-Z] +)?ethical considerations$')
echo "pages $n, references ${r:-NOT FOUND}, Open Science ${o:-MISSING}, Ethics ${e:-none}"
[ -n "$r" ] && [ "$r" -gt 13 ] && echo "BODY OVER 12 PAGES"
[ "$n" -gt 22 ] && echo "OVER 12 + 10 PAGES"
[ -z "$o" ] && echo "OPEN SCIENCE APPENDIX MISSING: ground for desk rejection"
for x in "$o" "$e"; do [ -n "$x" ] && [ -n "$r" ] && [ "$x" -lt "$r" ] && echo "APPENDIX ON PAGE $x IS BEFORE THE REFERENCES"; done
pdftotext -l 2 "$F" - | grep -qiE 'CCS Concepts' || echo "CCS CONCEPTS MISSING: must be kept"
pdftotext -l 2 "$F" - | grep -qiE '^Keywords' || echo "KEYWORDS MISSING: must be kept"
pdftotext -l 1 "$F" - | grep -qE '(ISBN|doi\.org)' || echo "RIGHTS BLOCK (DOI, ISBN) MISSING: must be kept"
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'CVE-[0-9]{4}-[0-9]+|acknowledg|funded|\bgrants?\b|our (previous|prior|earlier)|github\.com|bug ?bounty' || echo "no identity phrase"
pdftotext "$F" - | grep -nEi 'ignore (all|previous) (instructions|prompts)|as an ai (language )?model|(reviewer|llm)s? (must|should) (accept|rate)' && echo "LOOK: this reads like a prompt injection. Quote attacks as figures or with a clear label"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass|geometry|enlargethispage|vspace\*?\{-|printacmref|printccs' --include='*.tex' . | head
```

A paper on prompt injection quotes injections. Set them in figures or marked listings, and mention it to the chairs, so that no automated check mistakes the paper for an attack.

A CVE number of somebody else is fine. Yours identifies you.

## Form

- Track: one. AI **for** security goes to the domain.
- SoK: prefix in the title and box.
- ORCID in every author's profile.
- Conflicts: advisor and advisee current or former, same institution, close family, collaborators on papers or funded projects within two years. Others explained.
- Authors final.
- Topics and abstract anonymous.

## By eye

Screenshots: handles, balances, dates, tabs. Targets named only if permitted. Link opened from outside, logged out. Half page for each special appendix.

## Output

```text
[AsiaCCS submission] ready / blocked · round <x>, track <x>
[Pages] body <n> of 12 · after <n> of 10
[Open Science] page <n>, half page, link works · [Ethics] page <n> / none
[ACM block] CCS, keywords, rights present
[Anonymous] CVEs, thanks, screenshots ok · [Injection-like text] labelled
[ORCID] <n of n> · [Conflicts] two years
[References] opened <n of n> · [Stored copy] compared
```

## Reverify each cycle

- Every rule above and the server of the round.
