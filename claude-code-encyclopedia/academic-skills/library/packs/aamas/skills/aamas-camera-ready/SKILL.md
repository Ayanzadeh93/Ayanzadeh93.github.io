---
name: aamas-camera-ready
description: Use when finalising an accepted AAMAS Proceedings, Findings, demo or consortium paper by its deadline: de-anonymise, cite the public supplement, keep length, licence and registration. Does not upload.
---

# AAMAS camera-ready

## Deadlines in the 2027 cycle

| Track | Camera-ready |
|---|---|
| Main track, Proceedings and Findings | 25 January 2027 |
| Blue Sky Ideas | 11 February 2027, marked as hard |
| AAAI fast track | 11 February 2027 |
| Demonstrations | 11 February 2027 |
| Doctoral consortium | 11 February 2027 |

## What the pages state

- Publication is under CC-BY, in the Proceedings or in the Findings.
- The author list and order may not be altered after acceptance.
- The revised supplement should be openly available in archival form at publication and referenced from the paper.
- Findings and Proceedings papers share one length and format.

The pages read on 2026-12-07 do not state a camera-ready page allowance different from the submission limit, nor the rights form, the metadata system or the PDF checker. Wait for the publication chairs' message and follow it; until then plan for 8 pages plus references.

## Edit list in order

1. Switch the style out of anonymous mode; add names, affiliations and acknowledgments. Funding text usually adds lines, so check length at once.
2. Make the changes you promised in the rebuttal, one commit each.
3. Replace "supplementary material" references with the public identifier and the item name.
4. Restore first-person self-citations only where it reads better.
5. If AI tools shaped hypotheses or method, confirm the disclosure survived the edits.
6. Rerun table scripts and compare with the PDF.
7. Check every reference entry.

## CC-BY consequences

Anyone may reuse the text and figures with attribution. Before the deadline confirm that every figure, screenshot, map tile, robot photo and game asset in the paper is yours or is licensed compatibly. If a figure comes from another paper, redraw it and cite the source, or obtain permission.

## Registration and attendance

The home page lists a tentative early registration deadline of 17 March 2027. The Blue Sky call says at least one author of each accepted paper must register by the early deadline intending to present, in line with the track's shared policies with the main track. Demonstration authors must attend and present in person. Doctoral consortium students register as students by the early deadline for their short paper to appear. Check the registration page when it opens for the main-track wording.

Vietnam is the host country; start visa checks as soon as the decision arrives, using the site's visa page.

## Final check commands

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext missing"; exit 1; }
[ -r camera.pdf ] || { echo "STOP: camera.pdf unreadable"; exit 1; }
pdftotext camera.pdf - | grep -niE 'anonymous|submission (id|number)|supplementary material|TODO|\?\?'
```

Each hit needs a look: a leftover placeholder, an unresolved reference or a pointer to a file nobody can get.

## Output

```text
[Camera-ready] track <x>, due <date>
[Authors] same as submitted yes / no
[Promised edits] <done/total>
[Public supplement] <identifier>
[Rights] third-party items cleared yes / no
[Registration] who, by when
```

## Reverify each cycle

- Page allowance, rights process and registration terms from the publication chairs.
