---
name: eurosys-camera-ready
description: Use after a tentative EuroSys accept: shepherding, names restored, AI disclosure kept, artifact badges, ACM open access fees, ORCID. Does not extend the paper.
---

# EuroSys camera-ready

Use this from notification. For fall 2027 the final paper is due 5 March 2027, five weeks after notification.

Call: https://2027.eurosys.org/cfp.html

## Order of the five weeks

| Week | Paper | Artifact |
|---|---|---|
| 1 | Shepherd contact, list agreed | Register and submit by 8 February |
| 2 | Requested changes | Kick the tires ends 16 February |
| 3 | Marked copy to shepherd | Main evaluation, answer mail |
| 4 | Approval | Decisions 1 March, archive by 3 March |
| 5 | Rights, metadata, upload 5 March | DOI and badges in the paper |

The four fall artifact dates were marked to be confirmed.

## Shepherd

All acceptance decisions are tentative until the shepherd approves the revised version. Treat the list as a contract: item, where changed, result. If a requested change would make a claim false, say so early and change the claim.

## Restore

Authors, affiliations, funding, acknowledgements. Real system name in text, figures, listings, and the artifact, if a review name was used. Self-references may return to first person. Anonymous citation of concurrent work becomes a real one. Links lead to the archive.

```bash
REVIEW='ReviewName'
for t in pdfinfo pdftotext; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s final.pdf || { echo "STOP: final.pdf is missing or empty"; exit 1; }
grep -RnI "$REVIEW" --include='*.tex' --include='*.bib' --include='*.svg' --include='*.py' . || echo "review name gone"
pdftotext final.pdf - | grep -nEi 'anonymous|under review|submission #' || echo "clean"
pdfinfo final.pdf | grep -E '^(Title|Author|Pages)'
```

Then look inside each figure. Text in images is not found by `grep`.

## Keep

The disclosure of AI use, updated with what was used in the revision. Limitations, even those a shepherd did not mention. Numbers as reviewed: a rerun that changes a figure is reported to the shepherd before it enters the paper.

## Page limit

The call gives 12 pages for submissions and no number for the final version. Ask the shepherd or wait for the mail before using more.

## ACM

100% open access. If the corresponding author's institution takes part in ACM Open there is no charge. Otherwise for 2027 the subsidized charge is $500 for ACM or SIG members and $750 for others, and the subsidy is scheduled to end after 2027. Waivers are rare. The choice of corresponding author therefore has a price: decide before the rights form.

ORCID for every author. ACM's policies on publication and on human participants apply to the published text.

At least one **full** registration, member or non-member, for each accepted paper. A student registration may not fulfil it.

## Badges

Available, Functional, Reproduced, in the combinations of the artifact site. Upload the archived version after evaluators are satisfied, put the DOI in the paper, add the badge as instructed.

## Output

```text
[EuroSys final] shepherd items <n of n>, approved on <date>
[Restored] authors, funding, name, links, concurrent citation
[Kept] AI disclosure, limits, reviewed numbers
[Pages] <n>, limit confirmed by <x>
[Fee] ACM Open / $500 / $750 / waiver · corresponding author <x>
[ORCID] all · [Full registration] <who>
[Badges] <x>, DOI <x>
[Read by someone else] <who>, figures opened
```

## Reverify each cycle

- Fees after 2027, final page limit, and artifact dates.
