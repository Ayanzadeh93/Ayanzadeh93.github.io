---
name: pets-submission
description: Use when auditing a PoPETs PDF and form against desk review: template, 12 pages, three sections, double-blind traces, prior reviews, four per author, first-page statement. Does not edit.
---

# PETS submission

Use this on the last day but one. Appeals to desk rejections are not considered.

Authors: https://petsymposium.org/authors-2027.php · Server: https://submit.petsymposium.org/

## Sweep

```bash
F=main.pdf; T=main.tex
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); first=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qiE '^([0-9A-Z.]+ +)?(ethical considerations|open science|(generative )?ai[ -]use.*|use of (generative )?ai.*|references)$' && { first=$p; break; }; done
echo "pages $n, body ends on page ${first:-NOT FOUND} or before (limit 12)"
[ -n "$first" ] && [ "$first" -gt 13 ] && echo "OVER THE LIMIT"
[ "$first" = 13 ] && echo "LOOK: page 13 may not hold any main body"
all=$(pdftotext "$F" - | tr '\n' ' ')
echo "$all" | grep -qi 'ethical considerations' || echo "MISSING: ethical considerations"
echo "$all" | grep -qi 'open science' || echo "MISSING: open science"
echo "$all" | grep -qiE 'ai[ -]use|use of (generative )?ai|generative ai' || echo "MISSING: AI use"
pdftotext -l 1 "$F" - | grep -nEi 'privacy' | head -3; echo "^ read page 1: does it say how the work is relevant to real-world privacy applications?"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|study|system)|we thank' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|bitbucket\.org|qualtrics|\.edu/' && echo "LOOK: links, also inside survey material"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
if test -s "$T"; then grep -q 'usepackage.*{popets}' "$T" || echo "LOOK: popets package not loaded in $T"
grep -nE '\\vspace\{-|\\(begin|end)\{small\}|\\fontsize|\\setlength\{\\(text|column)|\\linespread|usepackage\{times\}|\\settopmatter\{printcopyright=false' "$T" && echo "LOOK: layout changed"; else echo "LOOK: $T not found, source not checked"; fi
```

## Anonymity, as desk review lists it

Names and affiliations, funding, references to author or institution in code, repositories, **surveys**, websites. Own work omitted or not in the third person. Interview guides with a university logo are the classic. Consent forms name the board: blank it.

## Form

- Issue and deadline: firm. No mail submissions.
- At most four per author in the issue, otherwise **all** are rejected.
- SoK: title and box.
- Conflicts: same institution, advisor or advisee ever, co-author in two years, current collaborator. Others need a rationale to the chairs, or are removed.
- Release of code and data: yes, or a reason.
- Prior reviews from any venue attached. For PoPETs resubmissions also a PDF summary of changes.
- If rejected here: one full issue skipped (early reject and reject).
- Not published, not under review elsewhere. Under review here until a decision or an approved withdrawal.
- Claims about populations validated or stated as a limitation.
- Every reference opened. No tool listed as an author.

## Editorial state

Broken references, egregious spelling, missing figures: severe editorial problems are a ground for desk rejection. Search for `??` and look at each page.

## Output

```text
[PETS submission] ready / blocked by <items> · issue <n>
[Template] 2027, unmodified · [Body] <n>/12
[Sections] ethics, open science, AI: present
[Page 1] states relevance: "<sentence>"
[Identity] text, links, surveys, code, metadata: clean
[Prior reviews] attached / none · [Per author] <n>/4
[Stored file] opened, no "??"
```

## Reverify each cycle

- Template year, limit per author, desk review list.
