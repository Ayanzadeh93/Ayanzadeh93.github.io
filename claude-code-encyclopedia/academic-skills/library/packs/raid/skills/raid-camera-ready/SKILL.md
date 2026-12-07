---
name: raid-camera-ready
description: Use when preparing the final RAID version after acceptance: LNCS total page limit, deanonymisation, registration, presentation duty and disclosure updates. Checks readiness. Does not transfer rights.
---

# RAID camera-ready

## 2026 obligations

| Item | Requirement |
|---|---|
| Camera-ready date | 13 August 2026 |
| Publisher | Springer, LNCS |
| Length | A total page limit applies (number not on the pages read) |
| Presentation | At least one author presents |
| Registration | One full author registration per accepted paper, even with shared authors |
| Rate | Student rate not allowed for the covering registration; due by 25 August |
| No-show | Paper reported to the publisher and removed from the proceedings |
| Conduct | Authors adhere to Springer's code of conduct |

Sources: https://raid2026.org/call.html · https://raid2026.org/registration.html

The acceptance letter should give the page total, copyright form and upload route. The pages read do not state them.

## The registration trap

A sole registering author must use the regular author rate even if a student. In 2026 that was 700 USD early. Two accepted papers meant two registrations. Budget this when you submit, not when you are accepted, and check the 2027 table.

## Shrinking the appendix

Move material to an extended version on a preprint server, cite it, and confirm that every body reference still resolves.

## Restore identity

- Names, affiliations, emails, identifiers.
- Acknowledgments and funding.
- Real system name and repository link.
- First-person voice for prior work where it helps.

## Update the ethics text

Add what happened during review: vendor replies, fix versions, assigned CVE numbers, remaining exposure. Remove details a fix has not reached.

## Final check

```bash
F=final.pdf
command -v pdftotext >/dev/null && command -v pdffonts >/dev/null || { echo "STOP: poppler tools missing"; exit 1; }
t=$(pdftotext "$F" - 2>/dev/null) || { echo "STOP: cannot read $F"; exit 1; }
printf '%s\n' "$t" | grep -nE '\?\?|\[\?\]|anonymous|Anonymized|anonymi[sz]ed link|XXX|TODO' || echo "no leftovers"
pdffonts "$F" | awk 'NR>2 && $(NF-4)=="no"{print "embed: "$1}'
```

"Anonymous" may be a legitimate word in a paper about anonymity; read each hit.

## Sources and licences

Springer usually wants compilable sources. Check every figure's licence, especially screenshots of products and attacker forums, and blur personal data.

## Output

```text
[Camera-ready] pages <n> vs limit <from letter>
[Registration] paid by <who>, rate ok
[Presenter] <name>, visa needed y/n
[Disclosure text] updated
[Leftovers] none
```

## Reverify each cycle

- Dates, page total, registration rates and conditions.
