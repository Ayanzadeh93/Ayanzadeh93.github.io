---
name: re-submission
description: Use when auditing an RE'27 PDF and EasyChair entry: 10 plus 2 pages, IEEEtran letter, Data Availability Statement, 200 word abstract, double-blind. Does not edit the paper.
---

# RE submission

Research abstracts are due 22 February 2027 and papers 1 March 2027, Anywhere on Earth. Submission is by EasyChair; select the research track.

Call: https://conf.researchr.org/track/RE-2027/RE-2027-papers
Format: https://conf.researchr.org/attending/RE-2027/Formatting+Instructions

## Length

Research papers are up to 10 pages for the main body plus up to 2 additional pages for references. The call states that papers over length, wrongly formatted or not properly double-blinded are desk-rejected without review.

## Format list

- IEEEtran v1.8 with `\documentclass[conference]{IEEEtran}`, without the compsoc options; Word template otherwise.
- PDF, letter paper, no page numbers.
- All fonts embedded and scalable; no Type 3.
- Data Availability Statement directly before acknowledgments and references.
- Vector figures, or lossless bitmaps of at least 300 dpi, not JPG.

## Sweep

```bash
F=paper.pdf; TYPE=research   # research | next | indfull | indshort | poster
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t not found (poppler). No check was run."; exit 1; }; done
case $TYPE in research) BODY=10; ALL=12;; next) BODY=7; ALL=8;; indfull) BODY=10; ALL=11;; indshort) BODY=5; ALL=5;; poster) BODY=4; ALL=4;; *) echo "STOP: TYPE $TYPE is not known"; exit 1;; esac
info=$(pdfinfo "$F" 2>/dev/null) || { echo "STOP: $F cannot be opened as a PDF. No check was run."; exit 1; }
txt=$(pdftotext "$F" - 2>/dev/null); [ -n "$(printf %s "$txt" | tr -d '[:space:]')" ] || { echo "STOP: $F has no extractable text. No check was run."; exit 1; }
n=$(echo "$info" | awk '/^Pages/{print $2}')
ref=""; das=""; for p in $(seq 1 "$n"); do x=$(pdftotext -f $p -l $p "$F" -)
  [ -z "$das" ] && echo "$x" | grep -qiE '^ *([IVX]+\. *)?data availability( statement)? *$' && das=$p
  [ -z "$ref" ] && echo "$x" | grep -qE '^ *(R ?EFERENCES|References) *$' && ref=$p; done
echo "$n pages; statement p${das:-?}; references p${ref:-?}"
[ "$n" -gt "$ALL" ] && echo "FAIL: over $ALL pages in total"
[ -n "$ref" ] && [ "$ALL" -gt "$BODY" ] && [ "$ref" -gt $((BODY+1)) ] && echo "FAIL: main body passes page $BODY"
[ -n "$ref" ] && [ "$ALL" -gt "$BODY" ] && [ "$ref" = $((BODY+1)) ] && echo "LOOK: page $ref must begin with References"
[ "$TYPE" = next ] && [ -n "$ref" ] && [ "$ref" -lt 5 ] && echo "LOOK: RE@Next! asks for at least 5 pages of body"
[ -z "$das" ] && echo "FAIL: no Data Availability heading found"
echo "$info" | grep -q 'Page size: *612 x 792' || echo "FAIL: not letter size"
echo "$info" | grep -E '^(Author|Title|Subject|Keywords): +[^ ]' && echo "LOOK: metadata above must not identify you"
w=$(printf '%s\n' "$txt" | awk '!a && /Abstract|A ?BSTRACT/{a=1} a && (/Index Terms/ || /^ *([IVX]+\. *|1 +)?(I ?NTRODUCTION|Introduction) *$/){found=1; exit} a{c+=NF} END{if(found) print c}')
if [ -z "$w" ]; then echo "LOOK: abstract not isolated; count it in the source"; else echo "abstract about $w words"; [ "$w" -gt 205 ] && echo "LOOK: abstract may exceed 200 words"; fi
printf '%s\n' "$txt" | grep -nEi '\b(our|my) (earlier|previous|prior) (work|study|paper|tool)|this research (was|is) (funded|supported)' && echo "LOOK: possible identity clues"
pdffonts "$F" | awk 'NR>2 && ($(NF-4)!="yes" || /Type 3/){print "font problem: " $0}'
```

The abstract count is approximate in two-column text; count in the source as well. The script does not see page numbers, figure resolution or widows: look at every page.

## Blinding steps from the call

Omit names and affiliations and leave space for them; no identifying acknowledgments; own work in third person with tool names unchanged; supplementary material on a site that does not identify you; strip PDF metadata.

## Title and preprints

The Q&A says the submission title must differ from preprints on arXiv or similar, and must not be used publicly during review. Talks in small circles and posting on your own website are allowed under those conditions; broad advertising is not.

## AI disclosure

RE adopts the IEEE rule: content produced by AI, such as text, figures, images and code, is disclosed in the acknowledgments, naming the system and the sections, with a short account of how it was used. Editing and grammar help is generally outside the rule, with disclosure recommended. In a blind submission, an acknowledgments section holding only this disclosure is a sensible reading; that is advice, not a stated rule.

## Originality

Not published and not under review elsewhere while RE'27 considers it. IEEE policies govern plagiarism and double submission.

## Other tracks

| TYPE | Limit | Review |
|---|---|---|
| next | 5 to 7 pages plus 1 for references | double-blind |
| indfull | 10 plus 1 for references | single-blind |
| indshort | 5 including references | single-blind |
| poster | 2 page abstract plus 2 page annex, one PDF up to 150 MB | see call |

## Output

```text
[RE submission] ready / blocked by <>
[Category] solution / evaluation
[Pages] body ends p<>, total <>
[DAS] present, correct position
[Abstract] <>/200, filed 22 Feb: yes / no
[Blind] text, metadata, links: clean
```

## Reverify each cycle

- Limits per track, format list, policies.
