---
name: icfp-camera-ready
description: Use after final ICFP acceptance: PACMPL version at 27 or 14 pages, names, AI Use kept, seals, axioms, open access, and SIGPLAN funding. Does not extend results.
---

# ICFP camera-ready

Use this between 11 June and 1 July 2027. Twenty days, with holidays.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Space

27 pages plus bibliography for papers and pearls, 14 for reports. The two pages are for reviewers' comments and mandatory revisions. Author names and rights text take some too. The call mentions the bibliography as excluded and is silent on the appendix for final versions: ask before relying on one, or publish the long version separately.

## Must remain

- All mandatory revisions as confirmed.
- **AI Use** section. Published as part of the paper, and counted.
- Axioms statement.
- Category: "(Experience Report)" at the end of the title, also in all citations. "Functional Pearl" in title or subtitle.
- ACM Small format.

## Restore

Names, ORCID, acknowledgements (the reviewer who found the counterexample: "an anonymous reviewer"), funding, first person, links: code, artifact DOI, long version. Names of packages and of the language's authors.

```bash
F=final.pdf; CAT=paper      # paper | pearl | report
for t in pdfinfo pdftotext; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
case $CAT in paper|pearl) L=27;; report) L=14;; *) echo "STOP: unknown category $CAT"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
echo "references on ${r:-NOT FOUND}, limit $L"; [ -n "$r" ] && [ "$r" -gt $((L+1)) ] && echo "OVER THE LIMIT"
[ $CAT = report ] && { pdftotext -l 1 "$F" - | tr '\n' ' ' | grep -qF '(Experience Report)' || echo "TITLE MUST END WITH (Experience Report)"; }
pdftotext "$F" - | grep -nEi 'anonymous author|under review|TODO|XXX|omitted for' || echo "no placeholder"
pdftotext "$F" - | grep -qiE '^([0-9]+ +)?AI Use' && echo "AI Use kept" || echo "LOOK: AI Use section was there at submission?"
grep -RnE '\\vspace\{-|\\enlargethispage|\\baselinestretch' --include='*.tex' . && echo "LOOK: spacing"
```

## Typography of programs

It is what readers of this proceedings notice. Same alignment in all listings, ligatures consistent, no line broken inside an expression, math and code fonts not mixed within a name. Print on paper in black and white and look at colours of keywords. Copy a listing from the PDF and paste it into an editor: does it survive?

## Consistency

Paper, artifact, supplement, package: same names. After the last change regenerate the MAP.

## ACM

100% open access. ACM Open covers many. Otherwise in 2027 $500 for ACM or SIG members and $750 for others. Waivers rare. Publication no earlier than 1 August, relevant for patents. PAC funding: http://www.sigplan.org/PAC/

## Output

```text
[ICFP final] <n>/<27 or 14> · category mark in title
[Mandatory] present <n of n> · [AI Use] kept · [Axioms] stated
[Listings] pasted back and run <n of n>, printed b/w
[Names equal] paper, artifact, package
[Seals] <x>, DOI <x> · [Fee] ACM Open / $500 / $750 / waiver
[PAC] asked / no need
```

## Reverify each cycle

- Page counts, appendix in the final version, fees.
