---
name: interspeech-camera-ready
description: Use when producing the accepted Interspeech version by 9 June 2027: de-anonymising, acknowledgements, reviewer-duty name, registration coverage, licence and preprint updates. Does not register anyone.
---

# Interspeech camera-ready

## One week

Notification is 2 June and the camera-ready is due 9 June 2027. Prepare the non-anonymous block, acknowledgement text and funder wording in advance, in a file outside the submission source so it cannot leak into review.

## Changes allowed and required

- Add authors' names and affiliations to the PDF. Affiliations are those at the time of camera-ready submission.
- The author list in the system cannot change from the submitted one.
- Add acknowledgements; they belong in the extra pages with references and the disclosure.
- Keep the Generative AI Use Disclosure, updated if tools were used in revision.
- State which co-author fulfilled the reviewing requirement.
- Replace "anonymous" links with public ones that work.
- Remove any pointer to supplementary material, which is not published.
- Stay within the same page limits.

The pages read do not describe a separate camera-ready checklist, a copyright form or a PDF checker; follow the instructions in the acceptance message.

## De-anonymising causes overflow

Names, affiliations and acknowledgements take lines. A paper that ended exactly at the foot of page 4 can now spill. Reserve space during review by leaving a few lines free, then run the submission sweep again and ignore only its two anonymity messages.

## Licence terms to read before pressing submit

For papers submitted on or after 24 November 2026, the ISCA Archiving Policy applies: authors keep copyright and grant ISCA an exclusive licence to publish; ISCA publishes under CC BY-NC 4.0. Authors may post their camera-ready manuscript in a repository, apply CC BY 4.0 to it if a funder requires, without the ISCA logo or Archive formatting, and citing the Archive version with its DOI. Check that your reproduced figures are cleared, including your own earlier ones now owned by another publisher.

Source: https://isca-speech.org/ISCA-Archive-licence

## Registration coverage

Each accepted paper needs a full registration by at least one co-author; the light rate qualifies, but student and retired rates do not cover a paper. One full registration covers at most 4 papers. A lab with six accepted papers needs at least two covering registrations.

## Preprint update

After publication, change the repository record to "Proceedings of Interspeech" with the DOI. Cite the Archive version from then on.

## Diff before upload

```bash
pdftotext submitted.pdf a.txt && pdftotext camera.pdf b.txt && diff a.txt b.txt | head -80
```

Every difference should be a name, an acknowledgement, a link or a change you promised in the rebuttal.

## Output

```text
[Camera-ready] authors identical to system: yes
[Added] names, affiliations, acknowledgements, links
[Reviewer of record] <name>
[Promises] <n of n> done
[Pages] <n>/<6 or 10>
[Registration] covering author <name>
```

## Reverify each cycle

- Deadline, coverage rule, archiving policy version.
