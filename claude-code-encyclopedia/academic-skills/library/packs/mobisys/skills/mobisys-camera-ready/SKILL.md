---
name: mobisys-camera-ready
description: Use after conditional acceptance at MobiSys. Satisfies the shepherd, finishes ethics and rights, and prepares for the public review and registration. Does not introduce unreviewed claims.
---

# MobiSys camera-ready

Use this from 6 March 2027. Acceptance is conditional until the shepherd is satisfied. Final files are due 14 April 2027.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

## Order

1. Shepherd's list, with the hardest item first.
2. Rebuttal promises, whether or not the shepherd repeats them.
3. Marked copy for the shepherd, with a note per item.
4. ACM rights, ORCID, fee.
5. Registration and travel.

## Authors

The list closed at the paper deadline. People who joined for the shepherd's experiments are acknowledged, not added.

## Text to check because names were visible

Nothing needs to be un-hidden, but check that the links still work, the acknowledgements name the approval and the funders, and any identification of generated text is still correct after edits.

If the title starts with `[Emerging Ideas]`, ask whether the prefix stays in print. The call does not say.

## Photos and figures of people

A visible face, tattoo, or home needs consent for publication. Consent to take part is different. Screenshots show names, times, and notifications. Maps show where people sleep.

## Money and registration

At least one author is expected to register at a non-student rate and to present in person. MobiSys 2027 is in Ho Chi Minh City. Start visas at conditional acceptance.

Open access charge for 2027, if no author's institution takes part in ACM Open: $500 for ACM or SIG members and $750 for others. The call says the subsidy ends after 2027. For ACM Open the corresponding author must belong to a participating institution, so choose that person before the form.

## Still to be announced when this was read

Requirements for a pitch video, a papers preview session, and artifact evaluation. Watch the site, since each has a date of its own.

## Final pass

```bash
pdftotext final.pdf - | grep -nEi 'TODO|XXX|\?\?|anonymous|will be released|to appear' || true
grep -RnoE 'https?://[^} ]+' --include='*.tex' --include='*.bib' . | sed 's/.*:\(https\?\)/\1/' | sort -u > links.txt; wc -l links.txt
```

Open each link. Compare the PDF with the conditionally accepted version page by page. Every difference should be a shepherd item, a promise, or an error.

## Output

```text
[MobiSys camera-ready] shepherd items <met/total> · promises <met/total>
[Shepherd approved] date / pending
[Consent for images] <n of n>
[Approval statement printed] yes/no
[Fee] ACM Open via <author> / $<amount> · ORCID <n of n>
[Registered, non-student] <name> · visa <state>
[Announced since] pitch video / preview / artifact: <dates or none>
```

## Reverify each cycle

- Conditional acceptance rules, fee, registration type, and announced extras.
