---
name: icdar-camera-ready
description: Use when preparing the accepted ICDAR paper for the 1 to 5 June window: full registration, Springer Meteor upload folder, licence signature, unchanged authors. Does not upload.
---

# ICDAR camera-ready

## Two hard gates

1. **Registration before 1 June.** At least one author must hold a full regular registration, not a student one. Papers without a validated registration by then are withdrawn.
2. **Upload between 1 and 5 June** of the camera-ready and the signed copyright form.

The instruction page also says registration must be at full rate by the early registration deadline. Treat the earlier of the two dates as binding and confirm with the registration chairs.

Source: https://icdar2027.org/camera-ready-paper-submission

## What may change

- Changes the reviewers asked for. Substantial modifications are not permitted unless they answer specific feedback and improve the paper.
- Names, affiliations and acknowledgements, which were absent in review.
- Nothing in the title or author list that differs from CMT. Adding or removing authors is strictly prohibited.

Length remains 17 pages including figures and references, so adding the author block and acknowledgements may force cuts.

## The Meteor folder

The publisher's system is Springer Meteor. The corresponding author gets an invitation by email and is the only one allowed to upload.

- Name the folder with the Springer Meteor ID, not the CMT paper number.
- LaTeX: all sources, figures, tables, images, .bib files and the exactly matching PDF.
- Word: the source document and the PDF.
- No supplementary files.

## Build check

```bash
D=meteor_1234   # use your Meteor ID in the name
[ -d "$D" ] || { echo "STOP: no folder $D"; exit 1; }
command -v latexmk >/dev/null || { echo "STOP: latexmk missing"; exit 1; }
T=$(mktemp -d); cp -R "$D"/. "$T"; cd "$T" && latexmk -pdf -interaction=nonstopmode main.tex >/dev/null 2>&1 || echo "BUILD FAILS from the folder alone"
ls *.bib >/dev/null 2>&1 || echo "NO .bib in folder"
grep -n 'Reference.*undefined\|Citation.*undefined' main.log | head
```

Then compare the page count and text with the PDF you will upload.

## Licence to publish

After submitting in Meteor you are sent to an electronic signature for the License-to-Publish Agreement. The signer must be the corresponding author named in the paper's header, with authority from all co-authors. United States government employees and contractors often need an alternative agreement; settle that with your legal office well before June.

## Details to fix now

Corresponding author marked in the header; consistent affiliations; ORCID if you use it; funder statement; public links replacing anonymous ones; accessible captions.

## Presentation duty

Papers need to be presented in person to be included in the published proceedings. Proceedings appear in Springer LNCS.

## Output

```text
[Registration] full, paid <date>
[Changes] each tied to a review point
[Authors/title] identical to CMT
[Pages] <n>/17
[Meteor] folder <ID>, builds yes/no, signed yes/no
```

## Reverify each cycle

- Window, registration category, publisher system.
