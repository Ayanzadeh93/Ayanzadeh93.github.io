---
name: ics-camera-ready
description: Use after ICS acceptance to finalize the ACM paper. Restores names, adds promised measurements, and watches the fixed author list, publication date, and presence rule. Does not expand scope.
---

# ICS camera-ready

Use this from the decision. Contact authors receive instructions, which win over this page.

Rules, 2026: https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html

In 2026 camera-ready was 24 March for cycle 1 and 6 May for cycle 2, four weeks after each decision. The page does not say how many pages the final version may have, or whether appendices become possible. Assume 11 and none until told.

## Names back

- Authors exactly as declared. No addition or removal after acceptance, to keep conflict handling honest.
- The real system name, everywhere: text, plots, listings, artifact. Search for the alias.
- Center, allocation, and funder wording required by the center.
- First person where it was third, if it reads better. References stay complete.

```bash
ALIAS='YourAnonymousName'   # edit
grep -RnI "$ALIAS" . --include='*.tex' --include='*.bib' --include='*.py' --include='*.csv' --include='*.svg' || echo "alias gone from sources"
pdftotext final.pdf - | grep -n "$ALIAS" || echo "alias gone from PDF (vector text only, check bitmap figures)"
```

## Promises

Each rebuttal promise with its place. If a rerun with a newer library reduced your mean, the abstract, introduction, figures, and conclusion all carry the new number. Check with a search for the old one.

## Dates with legal weight

The official publication date is when the proceedings appear in the ACM library, possibly up to two weeks before the first day of the conference. The page warns that this may affect patent deadlines. If anyone has filing intentions, tell them the week you are accepted.

## ACM

Open access. In 2026: covered for ACM Open institutions, otherwise $250 for ACM or SIG members and $350 for others. That subsidy was for 2026. Other ACM pages for 2027 list higher rates, so read the new page. Rights form. ORCID is asked for by ACM. CCS concepts. Figure descriptions: for roof plots and scaling curves describe the crossing points.

## Presence

Authors are required to present in a scheduled session, and papers not presented in person may be removed from the library. If a visa is late or refused, proof of the pending or rejected application is required. Apply as early as submission: the page suggests it.

## Output

```text
[ICS camera-ready] due <date> · pages <n of limit in mail>
[Authors] as declared: yes
[Alias] gone from sources, PDF, bitmaps
[Promises] <n of n> · old number left in text: <none or places>
[Patent note] raised <date> / none
[Fee] ACM Open / $<x> · [Visa] <state, proof kept>
[Presenter] <name>
```

## Reverify each cycle

- Final page limit, fee, publication date, and presence rule.
