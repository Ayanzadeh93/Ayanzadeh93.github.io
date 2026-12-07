---
name: re-camera-ready
description: Use when preparing an accepted RE'27 paper for the 14 June camera-ready: restore identity, apply editing requests, data statement, DOI, AI disclosure. Does not decide copyright questions.
---

# RE camera-ready

## Date and destination

Research camera-ready is 14 June 2027. Accepted papers appear in the IEEE Digital Library. The call notes they may require editing for clarity before publication and presentation. Detailed production instructions, copyright steps, any page change and the author registration rule were not on the pages read on 2026-12-07.

## Restore what was removed

- Names and affiliations in the space you reserved on the title page.
- Acknowledgments: funders, industry partner if they agree, participants without naming them.
- The thesis citation you withheld, which the Q&A asks you to add now.
- Ethics approval number and institution.
- Real repository and DOI in place of the anonymised link.

## Update the Data Availability Statement

It stays directly before acknowledgments and references. Replace the review link with the DOI, and recheck every item: anything promised "upon acceptance" is now due. If a partner has since refused release, change the statement to say so with the reason.

## Keep the AI disclosure

It belongs in the acknowledgments under the IEEE rule RE adopts. Update it if you used AI tools for the revision.

## Space

Assume 10 plus 2 until told otherwise. Names, acknowledgments and a longer data statement cost real lines. Cut in this order: repetition between introduction and discussion, a second example, background a RE reader knows.

## Reviewer changes

Keep a table of each request and the page where it is handled. Do not add new results that reviewers have not seen unless instructions permit.

## Verify the file

```bash
F=camera.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t not found"; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot open $F"; exit 1; }
pdftotext "$F" - | grep -niE 'anonymi[sz]ed|blinded for review|anonymous\.4open|to be added' && echo "review leftovers above"
pdftotext "$F" - | grep -qiE 'data availability' || echo "data statement missing"
pdffonts "$F" | awk 'NR>2 && ($(NF-4)!="yes" || /Type 3/){print "font problem: " $0}'
```

"Anonymized data" may be a legitimate phrase in your paper; read each hit.

## Output

```text
[Camera-ready] due 14 June
[Identity] restored, thesis cited
[DAS] final link <>
[Requests] <done>/<n>
[Instructions received] yes: <differences> / not yet
```

## Reverify each cycle

- Production instructions, registration and copyright terms.
