---
name: ecoop-camera-ready
description: Use after ECOOP acceptance to produce the LIPIcs version within 25 pages excluding references, restore identity, connect the artifact, and plan TOPLAS. Does not add results.
---

# ECOOP camera-ready

Use this on the day of acceptance. The pages read gave no camera-ready date: take it from the mail.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers · Dagstuhl: https://submission.dagstuhl.de/documentation/authors

## Two conversions

**Layout.** LIPIcs, open access by Dagstuhl. From PACMPL or TOPLAS expect: other page area, `\Crefname` conflicts, figures made for another width, theorem environments, bibliography style, and code listings that overflow. Convert first, cut second. A cut made in the wrong layout is made twice.

**Length.** At most 25 pages, references not included. Every earlier page count is irrelevant.

## Cutting plan

| Pass | Remove | Typical gain |
|---|---|---|
| 1 | Cases of proofs, to the long version | 3 to 6 pages |
| 2 | Rules identical to known systems, with citation | 1 to 2 |
| 3 | Per-program tables, to the artifact | 1 to 2 |
| 4 | Second running example, if it crept in | 1 |
| 5 | Related work without separating program | 1 |
| 6 | Words | 1 |

The gains are guesses for planning. Stop as soon as it fits. Reviewers accepted an argument: list its steps and check at the end that each is still there. Do not cut what a reviewer asked to be added.

## Metadata

LIPIcs wants more than names: ORCID, affiliation, funding per author, copyright holder line, subject classification, keywords, and fields for related versions and supplementary material. Links to the DARTS artifact and to the long version have a place. Fill them now.

```bash
L=main.tex; test -f "$L" || { echo "STOP: $L not found"; exit 1; }
for k in '\\author\{' '\\authorrunning' '\\Copyright' '\\ccsdesc' '\\keywords' '\\funding|\\author.*\{\}$' '\\relatedversion' '\\supplement'; do
  grep -qE "$k" "$L" && echo "has $k" || echo "missing $k"; done
grep -nE 'anonymous|TODO|XXX|\\vspace\{-|\\small\b|\\enlargethispage|\\baselinestretch' "$L" && echo "LOOK"
command -v pdftotext >/dev/null && test -s main.pdf || { echo "STOP: pdftotext or main.pdf is missing"; exit 1; }
pdftotext main.pdf - | grep -nEi 'anonymous|anonymi[sz]ed|under review' || echo "clean"
```

Changing spacing to fit is not cutting. Dagstuhl's office checks the sources.

## Restore

Authors, thanks, funding, links. First person for own work where it reads better. The workshop talk mentioned in confidence can now be acknowledged.

## Artifact

Round 1: submit by 5 February, answer by 24 February 2027. Round 2: 15 April and 29 April 2027. Only DARTS artifacts get Available. Coordinate: if the artifact run shows a different number, tell the chairs before changing the paper.

## Long version and TOPLAS

Put the long version on arXiv under the same title with "full version". For TOPLAS at least 30% new material, which may be new contributions or significantly improved exposition. Review by the TOPLAS board, with reviewer information communicated by the chairs.

## Output

```text
[ECOOP final] due <mail> · LIPIcs pages <n>/25 without references
[Argument steps] <n>, all still present
[Requested additions] present <n of n>
[Metadata] ORCID, copyright, ccsdesc, keywords, funding, related version, supplement
[Spacing tricks] none
[Artifact] DARTS link / none · numbers equal
[Long version] <x> · [TOPLAS] planned / no
```

## Reverify each cycle

- The 25 pages, the Dagstuhl class version, date.
