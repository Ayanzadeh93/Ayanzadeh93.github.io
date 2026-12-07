---
name: interspeech-submission
description: Use when auditing the final Interspeech PDF, bib file and CMT entry: page limits, disclosure section, anonymity, paper kit and author list. Does not edit the paper for you.
---

# Interspeech submission

## Limits

Regular papers are up to 4 pages in two-column format plus 2 pages for references and acknowledgments, so 6 in all. Long papers are up to 8 pages plus 2, so 10 in all. The preparation page adds that pages 5 and 6 (9 and 10 for long) may contain only acknowledgements, the disclosure of AI tools and references. The same page says acknowledgements may appear only in the camera-ready of accepted papers, so the review version has none.

Call: https://interspeech2027.org/calls/call_for_papers/ · Requirements: https://interspeech2027.org/for_authors/prepare-a-submission/

## Desk rejection triggers

- Not using the Interspeech 2027 LaTeX paper kit. The Word template is gone.
- No section titled "Generative AI Use Disclosure" before the references. It is mandatory whether or not you used any tool.
- References that do not exist, or a paper entirely developed or written by AI.
- More than two first-author submissions by one person.
- The same work sent as both regular and long.

## Sweep

```bash
F=paper.pdf; TYPE=regular; BIB=refs.bib      # regular | long
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
[ -r "$F" ] && pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F. Nothing was checked."; exit 1; }
case $TYPE in regular) B=4;; long) B=8;; *) echo "STOP: unknown type $TYPE"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n, body limit $B, total limit $((B+2))"
[ "$n" -gt $((B+2)) ] && echo "OVER total page limit"
H='^ *([0-9]+\.? +)?(generative ai use disclosure|references|acknowledge?ments?) *$'
a=""; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qiE "$H" && { a=$p; break; }; done
[ -z "$a" ] && echo "LOOK: no References or disclosure heading found"
[ -n "$a" ] && [ "$a" -gt $((B+1)) ] && echo "OVER: body runs to page $((a-1)) or later"
if [ "$a" = $((B+1)) ]; then w=$(pdftotext -f $a -l $a "$F" - | awk -v h="$H" 'tolower($0)~h{exit}{n+=NF}END{print n+0}')
  [ "$w" -gt 15 ] && echo "LOOK: $w words on page $a come before the first back-matter heading"; fi
T=$(pdftotext "$F" -)
d=$(echo "$T" | grep -niE '^ *([0-9]+\.? +)?generative ai use disclosure *$' | head -1 | cut -d: -f1)
r=$(echo "$T" | grep -niE '^ *([0-9]+\.? +)?references *$' | head -1 | cut -d: -f1)
[ -z "$d" ] && echo "DESK REJECT RISK: no 'Generative AI Use Disclosure' section"
[ -n "$d" ] && [ -n "$r" ] && [ "$d" -gt "$r" ] && echo "MOVE: disclosure must come before the references"
echo "$T" | grep -qiE '^ *([0-9]+\.? +)?acknowledge?ments? *$' && echo "REMOVE: acknowledgements are camera-ready only"
pdfinfo "$F" | grep -E '^(Author|Title|Subject|Keywords): +[^ ]'
echo "$T" | grep -niE '\bour (previous|prior|earlier)\b|funded by|supported by|grant (no|number)|github\.com|huggingface\.co' || echo "no identity phrase matched"
[ -s "$BIB" ] || echo "MISSING OR EMPTY: $BIB must be uploaded with the paper"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "LOOK: font not embedded: "$1}'
```

Metadata lines that print are for you to read; a name there breaks anonymity. The page checks work from headings, so also look at pages 5 and 6 yourself: a spilled table or paragraph in the second column can pass the script. The font line is a precaution; the pages read state no font embedding rule.

## Common spill failures

| Symptom | Fix |
|---|---|
| Last conclusion lines on page 5 | Cut words, do not shrink the kit's fonts or margins |
| A table floats to page 5 | Move it earlier or merge it |

## CMT entry

- All co-authors entered; the list cannot change after the deadline, even at camera-ready.
- Domain conflicts in each account and on the paper for all authors.
- Area chosen; special session only for a regular paper.
- .bib uploaded; supplement anonymised if used.
- Reviewer-eligible co-author identified.

The form itself was not yet published when read, so follow what CMT shows.

## Preprints

There is no anonymity period. If you post a preprint, blog or press release, note that it was submitted to Interspeech. After rejection remove that reference; after publication point to the ISCA Archive version with its DOI.

## Output

```text
[Interspeech submission] ready / blocked by <items> · <regular|long>
[Pages] total <n>, body ends p<n>
[Disclosure] present, before references
[Anonymity] text, links, metadata, supplement
[Bib] attached, verified
[Authors] final <n>, first-author counts ok
```

## Reverify each cycle

- Limits, mandatory sections, kit year, form fields, preprint rule.
