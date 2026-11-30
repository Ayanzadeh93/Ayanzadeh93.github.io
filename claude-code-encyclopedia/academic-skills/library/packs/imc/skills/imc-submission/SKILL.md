---
name: imc-submission
description: Use when auditing an IMC PDF and HotCRP entry: counted pages, type size, three mandatory appendices, double-blind with platform exception, reference file, conflicts, eligibility. Does not edit.
---

# IMC submission

Use this on the final file.

Limits: a full paper has at most 13 pages of technical content and a short paper at most 6 pages. References and appendices do not count.

Instructions: https://conferences.sigcomm.org/imc/2027/submission-instructions/ · Sites, not open when read: `imc2027-cycle2.hotcrp.com`, and `imc2027-repro.hotcrp.com` for expressions of interest

## Sweep

```bash
F=paper.pdf; KIND=full      # full | short
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $KIND in full) L=13;; short) L=6;; *) echo "STOP: unknown kind $KIND"; exit 1;; esac
pdfinfo "$F" | grep -qE '^Page size: +612 x 792' || echo "NOT US LETTER"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
s=$(wc -c < "$F"); [ "$s" -gt 15000000 ] && echo "OVER 15 MB"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { r=$p; break; }; done
echo "references start on page ${r:-NOT FOUND}, limit of technical pages $L"
[ -n "$r" ] && [ "$r" -gt $((L+1)) ] && echo "OVER THE LIMIT"
[ "$KIND" = full ] && [ -n "$r" ] && [ "$r" -le 6 ] && echo "LOOK: short enough for a short paper"
for k in 'Ethics' 'Open Science' 'Generative AI'; do
  w=""; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qiE "^([A-Z0-9.]+ +)?$k( [A-Za-z]+){0,2}\$" && w=$p; done
  [ -n "$w" ] && echo "$k: last on page $w" || echo "MISSING SECTION: $k"
  [ -n "$w" ] && [ -n "$r" ] && [ "$w" -lt "$r" ] && echo "LOOK: $k should be an appendix section"; done
pdftotext "$F" - | grep -nEi '\bgrants? (no|number|agreement)|funded by|supported by the|our (previous|prior|earlier) (work|paper|study|scan)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|\.edu/|arxiv\.org/abs' && echo "LOOK: links"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
test -s paper.bbl && echo "bbl ready" || echo "LOOK: upload the .bbl (or plain-text references)"
```

Type size, 55 lines, and 9-point figure text need eyes. Open at 100%.

## Anonymity with a measurement exception

General rule: no names, affiliations, grant numbers, own work in third person. Public data and platforms (RouteViews, RIPE Atlas) are named freely. Generic labels for vantage points: "a medium size European University". Do not hide technical facts of a unique vantage, such as the size of a telescope. Exception: a capability that is publicly known, not available to others, and cannot be blinded without significantly degrading the paper may be named. It is expected to be rare. Frivolous use may be held against you. First use of a new tool can be anonymized.

Publicity: technical report or arXiv are fine. No large lists, no social media where members easily see it, no press.

## Form

- Title, abstract, authors, topics, track.
- Conflicts: same institution now, within 12 months, or soon; advisor or advisee ever; collaboration within 2 years. Unjustified ones are removed and may lead to rejection.
- Artifact declaration: full, partial, none.
- Ethics: people involved? Approved or exempt? Upload the form used for the determination.
- Earlier submissions: declared, with summary of issues.
- Community award eligibility.
- Not rejected at IMC within the waiting period. Format-based desk rejections from 2026 Cycle 2 are exempt.

## Output

```text
[IMC submission] ready / blocked by <items> · cycle <n>, <kind>
[Technical] <n>/<L> · [Type] 10 pt text, 9 pt figures, <=55 lines
[Sections] Ethics p<n>, Open Science p<n>, Generative AI p<n>
[Anonymity] rule / exception used for <capability, why>
[Form] conflicts, declaration, ethics form, earlier reviews, award
[.bbl] uploaded · [Eligible] yes
```

## Reverify each cycle

- Sections, site addresses, waiting rule.
