---
name: icwsm-submission
description: Use when checking an ICWSM PDF and PCS entry: page limit with references, checklist in place, AAAI two-column US Letter, anonymity by type, AI disclosure and history documents. Does not edit the paper.
---

# ICWSM submission

## Which round

The open deadline on 7 December 2026 is 15 January 2027, 23:59 AoE.

Call: https://www.icwsm.org/2027/submit/

## Limits

Full papers are up to 11 pages on initial submission, with 8 recommended, and references count. R&R and camera-ready versions may reach 12. The checklist and optional appendices are not counted. Poster papers are up to 5 pages with the fifth holding only references, demos up to 3, datasets 2 to 10, each excluding the checklist.

Use the AAAI two-column style for US Letter (8.5 by 11 inches), submit a high-resolution PDF in English. The copyright slug may be left out and no copyright form is needed until acceptance.

## Sweep for full papers

```bash
F=paper.pdf; LIMIT=11      # 12 for an R&R resubmission
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null 2>&1 || { echo "STOP: cannot run without $t (part of poppler)."; exit 1; }; done
info=$(pdfinfo "$F" 2>/dev/null) || { echo "STOP: $F is missing or not a readable PDF."; exit 1; }
N=$(echo "$info" | awk '/^Pages:/{print $2}')
echo "$info" | grep -qE '^Page size: +612 x 792' || echo "PROBLEM: page size is not US Letter"
c=""; for p in $(seq 1 "$N"); do pdftotext -f "$p" -l "$p" "$F" - | grep -qiE '^([A-Za-z]+ +)?(Paper +|Ethics +)?Checklist( to be included.*)?[[:space:]]*$' && { c=$p; break; }; done
if [ -z "$c" ]; then echo "BLOCKER: no checklist heading found (desk reject if truly absent)"
  [ "$N" -gt "$LIMIT" ] && echo "UNCHECKED: $N pages; count body plus references by hand"
else
  echo "checklist starts on page $c of $N"
  [ "$c" -gt $((LIMIT+1)) ] && echo "BLOCKER: body and references exceed $LIMIT pages"
  [ "$c" -eq $((LIMIT+1)) ] && echo "LOOK: page $c must open with the checklist; text or references above it are over"
fi
echo "$info" | grep -E '^Author: +[^ ]' && echo "LOOK: author field in metadata"
pdftotext "$F" - | grep -niE 'our (previous|prior|earlier) (work|study|paper)|this (work|research) (was|is) (funded|supported)|github\.com/|osf\.io/|IRB (protocol|#)' && echo "LOOK: possible identity clues"
pdftotext "$F" - | grep -niE 'chatgpt|claude|gemini|copilot|generative AI' | head -5
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "font not embedded: "$1}'
```

The last-but-one line lists mentions of tools so that you can compare them with the Acknowledgements disclosure. Demo and dataset papers are single-blind, so ignore the identity lines for them.

## Anonymity for full and poster papers

No names or affiliations at the top, no funding or other acknowledgments, self-citations without claiming them.

## Form and attachments

- PCS: AAAI, ICWSM 2027, correct track.
- R&R: previous reviews plus response statement.
- Earlier rejection anywhere peer reviewed: change summary and original reviews.
- Not under review or published elsewhere.
- Checklist unaltered.

## Output

```text
[ICWSM] ready / blocked by <items>
[Type and limit] <type> <pages>/<limit>
[Checklist] page <n>, complete
[Anonymity] <by type>
[Attachments] <list>
```

## Reverify each cycle

- Limits per type, checklist rule and anonymity exemptions.
