---
name: iccad-submission
description: Use when auditing an ICCAD PDF and HotCRP entry against the 2026 rules: 8 pages plus 1 of references, 9 or 10 point, double-blind, embedded fonts, abstract stage. Does not submit.
---

# ICCAD submission

Regular papers are up to 8 pages including abstract, figures and tables, double column, in 9 or 10 point, plus one page of references that does not count toward the 8. They must be PDF with selectable text and all fonts embedded, including fonts inside graphics.

These are last cycle's (ICCAD 2026) rules. Its deadline was 14 April 2026. The pages read on 2026-12-07 show no 2027 call, so confirm every line, and the new HotCRP address, before submitting.

Call: https://iccad.com/2026/authors/call-for-papers

The full limits are in the PDF call linked from that page: https://confcats-siteplex.s3.amazonaws.com/iccad/files/iccad26-cfp_web-17.pdf It asks for the IEEE/ACM templates from the ICCAD site; the final author instructions point to the ACM proceedings template: https://www.acm.org/publications/proceedings-template

## Sweep

```bash
F=${1:-paper.pdf}
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
I=$(pdfinfo "$F" 2>/dev/null) || { echo "STOP: cannot read $F"; exit 1; }
N=$(printf '%s\n' "$I" | awk '/^Pages:/{print $2}')
words=$(pdftotext "$F" - | wc -w | tr -d ' ')
[ "$words" -lt 500 ] && echo "TEXT NOT SELECTABLE? only $words words extracted"
[ "$N" -gt 9 ] && echo "TOO LONG: $N pages, 8 plus 1 of references is the most"
R=""; for p in $(seq 1 "$N"); do
  pdftotext -f "$p" -l "$p" "$F" - | grep -qE '^[0-9 ]*(R ?EFERENCES|References) *$' && { R=$p; break; }
done
echo "pages: $N, references start: ${R:-not found}"
[ -n "$R" ] && [ "$N" -eq 9 ] && [ "$R" -lt 9 ] && echo "LOOK: check that page 9 is references only and references fit one page"
[ "$R" = 9 ] && echo "LOOK: references start on page 9; the 8-page body must not run onto it"
[ -z "$R" ] && [ "$N" -eq 9 ] && echo "LOOK: nine pages and no references heading detected"
printf '%s\n' "$I" | grep -E '^(Author|Subject|Keywords): +[^ ]' && echo "LOOK: metadata may identify you"
T=$(pdftotext "$F" -)
printf '%s\n' "$T" | grep -nE '(github|gitlab)\.com/|bitbucket\.org/' && echo "FIX: direct code link"
printf '%s\n' "$T" | grep -niE 'our (previous|prior|earlier) (work|paper|tool|chip)|acknowledg|supported (in part )?by' && echo "LOOK: identity or funding text"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "NOT EMBEDDED: "$1}'
```

The script cannot measure font size or tell whether a figure contains your logo. Zoom into die photos and screenshots.

## HotCRP, two stages

1. Abstract stage: title, abstract, all co-authors. Nothing accepted after the deadline.
2. Paper stage: PDF; the abstract may still be edited.

Declare conflicts of interest. Designate exactly one corresponding author.

## Grounds for summary rejection

The 2026 call lists breaking these rules, prior publication, and simultaneous submission to another conference or journal.

## Output

```text
[ICCAD check] pass / blocked: <items> (rules year: <yyyy>)
[Pages] body <n>/8, references <n>/1
[Blind] metadata, text, figures, links
[Fonts] embedded: yes/no
[HotCRP] abstract done, COIs declared, corresponding author <name>
```

## Reverify each cycle

- Everything above; especially limits, template and submission site.
