---
name: acsac-camera-ready
description: Use after ACSAC acceptance or an approved minor revision. Restores identities, keeps the LLM statement, adds badges, and prepares in-person presentation. Does not extend results.
---

# ACSAC camera-ready

Use this from acceptance. In 2026: notification 8 September, revisions until 8 October, artifact evaluation until 21 October, camera-ready 22 October. Instructions in the mail win.

Call: https://www.acsac.org/2026/submissions/papers/

## Changes

| From | To |
|---|---|
| Anonymous | Authors, affiliations, thanks, funders |
| Third person, anonymized references | First person, full references |
| Vulnerabilities without numbers | CVEs, advisories, credits |
| Anonymous repository | Permanent deposit with DOI |
| "a university SOC" | Its name, if it agreed in writing |
| Claims promised | Claims edited, with the edit list kept |
| `R+R:` prefix | Keep unless told otherwise |

## Keep

The LLM Usage Statement, current. Ethical Considerations, with disclosure finished or its state on the date of print. Limits as given in the mail: the call's 11 + 5 is for submissions.

## Artifact

The entire artifact as evaluated is expected to be public by the camera-ready deadline, unless stated and approved. Deposit before, so that the DOI is in the text. Put the badges where the instructions say. If something could not be released, the README and the paper say so in the same words.

## Vulnerable systems, again

Between May and December versions moved. Date every statement on affected versions. Recheck that fixes hold. If an embargo reaches beyond the proceedings date, tell the chairs now.

```bash
pdftotext final.pdf - | grep -nEi 'anonymous|withheld|under review|to appear|TBD' || echo "no leftovers"
pdftotext final.pdf - | grep -c 'LLM Usage Statement'
pdfinfo final.pdf | grep 'Page size'
pdftotext final.pdf - | grep -nE 'as of (20[0-9]{2}|[A-Z][a-z]+ 20[0-9]{2})' | head   # dated statements
```

## Publication and money

IEEE proceedings. The pages mention a publication surcharge for authors of accepted technical papers (poster authors do not pay it). Its amount was not on the pages read. Plan for it. Copyright and formatting by IEEE's instructions, with the checks they require.

## Presence

Authors present in person, with limited exceptions case by case. Register and arrange visas at acceptance: the conference is in December, and the time is short.

## Awards

The best papers are considered for distinguished paper awards, with one for those with badges. Nothing to do, except a clean deposit.

## Output

```text
[ACSAC camera-ready] due <date> · limit <from mail>
[Restored] names, CVEs, sites (permission), references
[LLM statement] kept, updated · [Ethics] disclosure state dated
[Artifact] DOI <x>, equals evaluated: yes / differences stated
[Affected versions] dated <n of n>
[Surcharge] <amount from instructions> · [Presenter] <name>, visa <state>
```

## Reverify each cycle

- Page limit, surcharge, IEEE steps, and presence exceptions.
