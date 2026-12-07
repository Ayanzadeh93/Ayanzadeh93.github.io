---
name: umap-submission
description: Use when auditing a UMAP long or short paper and its EasyChair entry: page limits with appendices counted, two-page reference cap, sigconf review anonymous, frozen authors, ethics statement. Does not fix the file.
---

# UMAP submission

## Deadlines

Abstract 22 January 2027, paper 29 January 2027, 11:59 pm AoE, in EasyChair, track "Full and Short Papers". The abstract entry needs title, abstract and the complete author list.

Call: https://um.org/umap2027/call-for-full-and-short-paper/

## Limits

Long papers are up to 8 pages of content and short papers up to 4 pages of content. Figures, tables, proofs, appendices and acknowledgments count. References are excluded and may take up to 2 more pages, so totals are at most 10 and 6.

Use the ACM two-column format: `\documentclass[sigconf,review,anonymous]{acmart}`. Do not use the manuscript option, which gives one column.

## Sweep

```bash
F=paper.pdf; BODY=8        # 4 for a short paper
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null 2>&1 || { echo "STOP: $t unavailable; install poppler. Sweep not run."; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: could not read $F. Sweep not run."; exit 1; }
N=$(pdfinfo "$F" | awk '/^Pages:/{print $2}')
R=""; for p in $(seq 1 "$N"); do pdftotext -f "$p" -l "$p" "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)[[:space:]]*$' && { R=$p; break; }; done
echo "pages=$N references_from=${R:-unknown}"
[ "$N" -gt $((BODY+2)) ] && echo "FAIL: more than $((BODY+2)) pages in total"
if [ -n "$R" ]; then
  [ "$R" -gt $((BODY+1)) ] && echo "FAIL: content continues past page $BODY"
  if [ "$R" -eq $((BODY+1)) ]; then
    w=$(pdftotext -f "$R" -l "$R" "$F" - | awk '/(REFERENCES|References)[[:space:]]*$/{exit} !/^[0-9 ]*$/' | wc -w)
    [ "$w" -gt 25 ] && echo "LOOK: $w words precede the reference heading on page $R"
  fi
  pdftotext -f "$R" "$F" - | grep -nE '^([A-Z] +)?(APPENDIX|Appendix|APPENDICES)' && echo "FAIL?: appendix after references still counts as content"
else
  echo "LOOK: no reference heading found; count by hand"
fi
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "FAIL: author in metadata"
pdftotext "$F" - | grep -niE 'github\.com/|gitlab\.com/|arxiv\.org/abs|our (previous|prior|earlier) (work|study|system)|grant (no|number)' && echo "LOOK: anonymity"
pdftotext "$F" - | grep -qiE 'ethic|institutional review|IRB|consent' || echo "LOOK: no ethics or approval wording found"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

Review mode prints line numbers, which can confuse text extraction; confirm the page boundaries visually.

## Form and policy

- Author list and order final from 22 January.
- No other venue is reviewing the work.
- Human-subjects or identifiable-data work names its review and approval, or says why none applied.
- AI use in the research is in the methods section.
- Every reference exists.
- Supplements are linked anonymously; no link to a named preprint.

## Other tracks

LBR and demo papers are up to 4 pages including references and are not anonymous; over-length or wrongly formatted ones are returned without review.

## Output

```text
[UMAP] ready / blocked: <items>
[Type] long / short · content <n>/<limit>, references <n>/2
[Authors] frozen and correct
[Ethics, AI use] present
[Anonymity] <findings>
```

## Reverify each cycle

- Limits, document class line and policy statements.
