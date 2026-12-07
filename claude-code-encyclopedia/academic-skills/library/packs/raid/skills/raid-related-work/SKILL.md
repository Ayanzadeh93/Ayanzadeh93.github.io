---
name: raid-related-work
description: Use when positioning a RAID paper among attack, detection and measurement research, vulnerability databases and industry reports, while keeping a double-blind text. Builds comparisons. Does not fabricate sources.
---

# RAID related work

## Where prior work hides

- Past RAID proceedings, published by Springer in LNCS. The 2026 edition appears in several volumes linked from the symposium home page.
- The four large security conferences and ACSAC, DIMVA, AsiaCCS, EuroS&P.
- Measurement venues for Internet-scale methods.
- CVE and advisory records, vendor threat reports, conference talks from industry, public repositories.

An attack already described in an industry talk is not new, even with no paper. Search there before claiming first.

Sources: https://raid2026.org/ · https://raid2026.org/call.html

## Build the comparison on the threat

Group by what the attacker can do and what the defender observes, not by algorithm family.

| Work | Attacker | Vantage point | Labels needed | Evasion tested | Public code |
|---|---|---|---|---|---|
| A | remote, unauthenticated | network edge | yes | no | yes |
| B | local user | kernel audit | no | partial | no |
| Ours | <fill> | <fill> | <fill> | <fill> | <fill> |

## Third person for yourself

The call requires references to your own earlier work in the third person, anonymised bibliographies as appropriate, and titles that do not match public technical reports. So if your tech report is online, give the submission a different title and system name.

| Risky | Safer |
|---|---|
| "We previously showed [7]" | "Prior work showed [7]" |
| Same tool name as your repository | A placeholder name used only in the submission |
| "Extending our dataset [3]" | "Using the dataset of [3]" |

Do not remove a needed citation to hide; cite it neutrally.

## Originality limits

Submissions must not substantially duplicate published work or be under parallel submission to venues with proceedings. A workshop paper with proceedings counts as published work: explain the delta and, where in doubt, write to the chairs.

## Verify what you cite

- Open each source and check the claim you attribute to it.
- For vendor reports, record the date and archived copy.
- For CVEs, quote the record, not a news article.
- Never compare against a baseline's reported number without noting different data.

## When a baseline cannot run

Say what you tried: code absent, dependencies dead, data private. Reimplement if the method is clear, state your choices, and report the reimplementation as yours.

## Short and sharp

References do not count toward the 20 pages. The related work prose does: two pages is generous, and the table can replace much of it.

## Output

```text
[Nearest 5] <work: difference in attacker or evidence>
[Non-academic sources checked] advisories / talks / reports
[Self-reference risks] <title, name, citation lines>
[Unverified claims about others] <list>
```

## Reverify each cycle

- Anonymisation details, originality wording.
