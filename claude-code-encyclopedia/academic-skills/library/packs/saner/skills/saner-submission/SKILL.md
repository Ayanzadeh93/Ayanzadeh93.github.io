---
name: saner-submission
description: Use when auditing a SANER PDF against the 2027 rules: 10 plus 2 pages, IEEEtran 10pt conference, double-anonymous, Data Availability section. Useful as a template for the next edition. Does not edit.
---

# SANER submission

The 2027 research deadline (25 September 2026) has passed. Use this to audit work for a later SANER after re-reading that year's call, or for a still-open track.

Call: https://conf.researchr.org/track/saner-2027/saner-2027-papers

## Rules

- Research papers are up to 10 pages, plus 2 additional pages for references only (the call words it as "should not exceed").
- Full papers only; PDF; English.
- `\documentclass[10pt,conference]{IEEEtran}` without compsoc options; 24pt title, 10pt text.
- EasyChair, research portal.
- Double-anonymous; violations of length, format or anonymity are desk-rejected without review.
- Not previously accepted nor concurrently under review.
- IEEE and ACM authorship and generative AI policies.

## Sweep

```bash
F=paper.pdf; KIND=research   # research | agentic | rene | rene5 | era | short | tool | poster
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t unavailable, so nothing was verified (install poppler)."; exit 1; }; done
case $KIND in research|agentic|rene) B=10; T=12;; era) B=5; T=6;; short) B=6; T=6;; rene5|tool) B=5; T=5;; poster) B=2; T=2;; *) echo "STOP: no rule for KIND=$KIND"; exit 1;; esac
N=$(pdfinfo "$F" 2>/dev/null | sed -n 's/^Pages: *//p'); [ -n "$N" ] || { echo "STOP: could not read $F, so nothing was verified."; exit 1; }
BODY=$(pdftotext "$F" - 2>/dev/null); [ "$(printf %s "$BODY" | wc -w)" -gt 20 ] || { echo "STOP: $F yields no text, so nothing was verified."; exit 1; }
find_page() { local p; for p in $(seq 1 "$N"); do pdftotext -f $p -l $p "$F" - | grep -qiE "$1" && { echo $p; return; }; done; }
REF=$(find_page '^ *(R ?EFERENCES|References) *$')
DA=$(find_page '^ *([IVX]+\. *)?D ?ATA A ?VAILABILITY *$')
echo "pages=$N allowed=$T references=${REF:-unknown} data_availability=${DA:-unknown}"
[ "$N" -gt "$T" ] && echo "TOO LONG overall"
if [ -n "$REF" ] && [ "$T" -gt "$B" ]; then
  [ "$REF" -gt $((B+1)) ] && echo "TOO LONG: text beyond page $B"
  [ "$REF" -eq $((B+1)) ] && echo "VERIFY: page $REF starts with the references"
fi
[ -z "$REF" ] && echo "VERIFY: references heading not detected"
case $KIND in research) [ -z "$DA" ] && echo "ADD or verify the Data Availability section";; esac
pdfinfo "$F" | grep -q '^Page size: *612 x 792' || echo "VERIFY: paper size differs from US Letter"
if [ $KIND != tool ]; then
  pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonym && echo "UNBLINDED metadata"
  printf '%s\n' "$BODY" | grep -nEi 'we (previously|have previously)|our (prior|previous|earlier) |supported (in part )?by|grant (no\.|number)' && echo "VERIFY the lines above"
  printf '%s\n' "$BODY" | grep -nE 'github\.(com|io)|gitlab\.com|bitbucket\.org' && echo "VERIFY: repository addresses"
fi
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "unembedded font " $1}'
```

The US Letter test is a convention of the IEEE conference template; the pages read do not name a paper size.

## Anonymity checklist beyond the script

Third-person self-reference; no identifying acknowledgments; identifying project names replaced; students, companies and institutions described generically; anonymised links with a warning; additional material tested.

## AI disclosure

SANER's guideline page repeats the IEEE rule: AI-generated text, figures, images and code are declared in the acknowledgments with the system, the sections and the level of use. Disclosure for editing and grammar help is recommended, not required. In a blind paper, keep that paragraph free of names.

## Title and authors are sticky

After acceptance the author list cannot change at all, and the title only if reviewers recommend it and the program co-chairs approve. Settle both before upload.

## Output

```text
[SANER check] pass / fail: <>
[Kind] <>, pages <>/<>
[Blind] <clean / issues>
[Data Availability] present
[AI statement] present / not needed
[Author list] final and agreed
```

## Reverify each cycle

- Everything above for the new edition's call.
