---
name: ease-camera-ready
description: Use after EASE acceptance: names, package with DOI, ethics statement, conference line, ICPS open access charges, and an invitation to EMSE. Does not reanalyze.
---

# EASE camera-ready

Use this from notification. No camera-ready date for research papers was on the dates page: the mail decides. Short papers 19 April 2027, posters and vision 5 May.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## Order

1. Register one author. Presentation is required.
2. Copyright form and charge. ICPS is open access: institutions in ACM Open are covered, some countries have waivers, others pay an APC. The amount is not on the page. Ask your library in the same week.
3. Public package with DOI. Cite it like a paper and in an availability statement.
4. Names, ORCID, funding, participants thanked as a group, organizations only with permission.
5. Ethics: board and number now, consent, data handling.
6. Comments of reviewers.
7. `anonymous` and `review` options off, rights commands in.

```bash
F=final.pdf; TRACK=research      # research | short | vision | poster
for t in pdfinfo pdftotext; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
case $TRACK in research) X=12;; short|vision) X=6;; poster) X=2;; *) echo "STOP: unknown track"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n, submission limit was $X"; [ "$n" -gt "$X" ] && echo "LOOK: names and rights text may have pushed it over"
pdftotext "$F" - | grep -nEi 'anonymous|under review|double-anonymous|XXXX|TODO' || echo "no placeholder"
pdftotext "$F" - | grep -nE '10\.[0-9]{4,9}/(zenodo|m9\.figshare|osf)[^ ]*' | head -2 || echo "LOOK: no archive DOI found"
pdftotext -l 1 "$F" - | tr '\n' ' ' | grep -qE 'EASE.{0,40}(2027|27)' && echo "conference line ok" || echo "LOOK: conference line"
```

## Numbers

The package recomputes all tables. Run once more in a clean environment and compare with the PDF. If a difference appears, tell the chairs before choosing a number.

## Participants

Last look at quotes. A name in the author list changes identifiability: readers now know the country and perhaps the company. Remove what was safe only under anonymity.

## Deviations

Keep the table. Keep nonsignificant results. Keep the sentence on what would have changed your mind.

## Space

Author block, ORCID, rights block, thanks, ethics numbers: half a column to a whole. Prepared reserve is better than smaller figures.

## EMSE special issue

A selection of best papers of the research track. If invited: what is new? More data, further analysis, replication, theory. Ask the guest editors about the percentage.

## Output

```text
[EASE final] due <mail> · pages <n>
[Package] DOI <x>, tables recomputed, differences <none / told>
[Ethics] board, number, consent
[Quotes rechecked after naming authors] removed <n>
[APC] covered / waiver / paid · [Registered] <who>
[EMSE] invited / no, new material <x>
```

## Reverify each cycle

- Dates, APC, page limits for final versions.
