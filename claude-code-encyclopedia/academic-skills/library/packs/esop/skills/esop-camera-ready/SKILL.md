---
name: esop-camera-ready
description: Use after ESOP acceptance to bring a paper into LNCS at 25 or 15 pages, complete the data availability statement, and meet open access and attendance terms. Does not prove more.
---

# ESOP camera-ready

Use this from notification. Final version 25 January 2027 for both rounds.

Call: https://etaps.org/2027/conferences/esop/ · Joint call: https://etaps.org/2027/cfp/

## Conversion

Springer LNCS, `llncs.cls`, 25 pages for research and 15 for the others, bibliography and data availability statement excluded. From `acmart` these things break: `\citet` and author-year phrases ("[Smith 2004] show" becomes "[14] show"), CCS concepts (remove), theorem environments (predefined in LNCS), floats placed with `[t]` in a one-column ACM page, and listings wider than the LNCS text.

Sentences with author-year citations need rewriting by hand: "as shown by [14]" is poor, "as shown by Smith and Lee [14]" is good, and names may return now.

## Sequence

| Day | Do |
|---|---|
| 1 | Convert, count, list what exceeds |
| 2 to 4 | Cut by the list in the supplementary skill. Full version archived |
| 5 | Requests of reviewers checked off. For round 1 revisions: the change list again |
| 6 | Names, ORCID, funding, thanks. Corresponding author |
| 7 | Data statement with DOI |
| 8 | Read by someone who has not seen it in LNCS |
| 9 | Sources compile in an empty directory |
| 10 | Upload |

In the 2027 calendar these ten days compete with the artifact of 11 January. Convert before Christmas if you can.

## Data availability statement

Mandatory, just before the references, not counted. Now with a DOI. If the Available badge is sought, the DOI has to be referenced there.

```text
Data Availability Statement. The Coq development and the benchmark data that support the
findings of this study are available in Zenodo with the identifier
doi:10.5281/zenodo.XXXXXXX.
```

Replace the X. Check that the link opens the version you mean.

```bash
for t in pdfinfo pdftotext; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s final.pdf || { echo "STOP: final.pdf is missing or empty"; exit 1; }
pdfinfo final.pdf | grep Pages
pdftotext final.pdf - | grep -nEi 'anonymous|double-blind|under review|zenodo\.X|XXXX|TODO' || echo "clean"
pdftotext final.pdf - | grep -nEi 'data availability' || echo "DATA STATEMENT MISSING"
W=$(mktemp -d) && cp -R src/. "$W" && cd "$W" && pdflatex -interaction=nonstopmode main >/dev/null; grep -E '^!|undefined' main.log | head
grep -nE '\\vspace\{-|\\enlargethispage|\\baselinestretch|\\setlength\{\\(text|parskip|abovedisplay)' *.tex && echo "LOOK: spacing changed"
```

## Rights

Gold open access, CC-BY, in the ARCoSS subline of LNCS. The copyright stays with the authors, and there is no article processing charge for the authors specifically. Everyone can download from the date of online publication.

## Attendance

One author attends and presents. It was a condition of submission. On site in Copenhagen, 12 to 15 April 2027.

## Afterwards

Journal-after: a call for expanded versions at TOPLAS was announced for January after notification. Keep the long version in a layout you can extend. Distinguished papers are marked, and from them the ETAPS best paper awards are chosen.

## Output

```text
[ESOP final] llncs, <n>/<25 or 15> pages, due 25 January
[Citations] author-year phrases rewritten <n>
[Requests] <n of n> · [Full version] <DOI/arXiv>
[Data statement] DOI <x> opens the right version
[Sources] compile from empty directory, spacing untouched
[Rights] CC-BY, authors keep copyright · [Attending] <who>
[TOPLAS] journal-after: yes / no
```

## Reverify each cycle

- Limits, licence, the statement, and the journal-after call.
