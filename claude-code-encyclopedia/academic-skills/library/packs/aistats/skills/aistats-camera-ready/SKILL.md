---
name: aistats-camera-ready
description: Use when preparing an accepted AISTATS paper for PMLR: 9 main pages, author-year citations, fixed author set, AI statement, checklist and promised changes. Does not submit files.
---

# AISTATS camera-ready

## Known now

Decisions arrive on 20 January 2027. The camera-ready deadline is listed as to be announced. What the pages do state:

- Main text may be 9 pages, one more than at submission.
- Citations must be author-year.
- No author can be added or removed, even now. Order may change after acceptance.
- Papers go to the Conference Proceedings in the PMLR series; talk and poster papers are treated the same there.
- A checklist that was not supplied earlier can come with this version.

The pages read on 2026-12-07 do not state the publication agreement, the file upload route or supplement handling for PMLR. Wait for the publication chair's instructions.

## Using the ninth page

Spend it on what reviews asked for, in this order: corrected or clarified statements, the comparison they wanted, a limitations paragraph, then explanation. Do not pour in new results nobody reviewed.

## Converting citations

```text
numeric:      "as shown in [4], the rate is tight [7, 9]."
author-year:  "as shown by <Author> (<year>), the rate is tight (<A>, <year>; <B>, <year>)."
```

Search the source for sentences that treat a bracket as a noun and rewrite them. Check that the bibliography is sorted as the style expects.

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext missing"; exit 1; }
pdftotext final.pdf - >/dev/null 2>&1 || { echo "STOP: cannot read final.pdf"; exit 1; }
pdftotext final.pdf - | grep -nE '\[[0-9]+([,-] ?[0-9]+)*\]' | head
pdftotext final.pdf - | grep -niE 'anonymous|removed for (anonymous|review)|\?\?'
```

Bracketed numbers may be intervals in your mathematics; read each hit.

## Restoring identity

Add authors, affiliations, acknowledgments and funding. Put back self-citations that were hidden. Replace the anonymous code location with the public one.

## The statement and the checklist

Update the AI Use Statement if tools helped with the revision, including new proofs, experiments or editing. It describes the paper as published.

## Final reading

- Theorem numbers in body and appendix still match.
- Every figure regenerated after the last code change.
- Promises in the rebuttal ticked off one by one.
- Reference entries use published versions where they exist.

## Registration

At least one author of each accepted paper should register and present in person; exceptions may be granted for travel emergencies or visa problems. Apply for a Canadian visa or travel authorisation early if you need one.

## Output

```text
[Camera-ready] due <date or TBA>
[Main text] <n>/9
[Citations] author-year yes / no
[Authors] unchanged set yes / no
[Rebuttal promises] <done/total>
[Checklist and AI statement] current yes / no
```

## Reverify each cycle

- Deadline, page allowance and PMLR instructions.
