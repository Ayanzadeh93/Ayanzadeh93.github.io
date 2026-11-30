---
name: sigspatial-submission
description: Use when auditing a SIGSPATIAL PDF and EasyChair entry. Checks that names are present, the suffix, 10 pages and appendix after references, the AI statement, and conflicts. Does not edit science.
---

# SIGSPATIAL submission

Run this on the PDF. Do not anonymize: the call requires names and affiliations.

Call, 2026: https://sigspatial2026.sigspatial.org/research-submission.html · Site: https://easychair.org/conferences/?conf=acmsigspatial2026

## Desk rejection grounds in the call

1. Page limits not followed.
2. Template altered, especially to gain space.
3. AI use not marked appropriately.
4. Conflicts not marked appropriately.

Also required: names with affiliations, two-column ACM proceedings template, author list and order final at the deadline, and `[Experiment]` at the end of the title for that kind (`[Applications]` in that track).

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Pages|Page size)'
echo "--- page 1 head: names and affiliations must be here"; pdftotext -l 1 "$F" - | head -20
pdftotext -l 1 "$F" - | grep -nEi 'anonymous author|anon\. submission|paper id' && echo "REMOVE: names are required"
pdftotext -l 1 "$F" - | head -4 | grep -nE '\[(Experiment|Applications)\]' || echo "no type suffix: correct only for a regular research paper"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""; a=""
for p in $(seq 1 "$n"); do t=$(pdftotext -f $p -l $p "$F" -)
  [ -z "$r" ] && echo "$t" | grep -qE '^(REFERENCES|References)$' && r=$p
  # "A Proofs" counts only after the references: before them it may be a sentence or a title.
  pat='^(APPENDIX|Appendix|APPENDICES|Appendices)'; [ -n "$r" ] && pat="$pat|^A\$|^A +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}\$"
  [ -z "$a" ] && [ "$p" -gt 1 ] && echo "$t" | grep -qE "$pat" && a=$p; done
echo "references on page ${r:-NOT FOUND} (body limit 10), appendix on page ${a:-none}, total $n"
[ -n "$r" ] && [ "$r" -gt 11 ] && echo "OVER 10 PAGES BEFORE THE REFERENCES"
[ -n "$a" ] && [ -n "$r" ] && [ "$a" -lt "$r" ] && echo "APPENDIX IS BEFORE REFERENCES: it counts as body"
[ -n "$a" ] && [ $((n-a+1)) -gt 3 ] && echo "APPENDIX MAY EXCEED 2 PAGES"
pdftotext "$F" - | grep -nEi 'chatgpt|language model|generative|copilot|claude|gemini' || echo "no AI statement: correct only if no tool created content"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass|onecolumn|manuscript|acmsmall|enlargethispage|vspace\*?\{-' --include='*.tex' . || true
```

`anonymous` in the class options hides the names: remove it. `manuscript` gives one column.

## By eye

Maps have scale, source, licence, and no home or sensitive site. Attribution text required by the data owner is present. Figures read in grey.

## Conflicts

For every author: PhD advisors and advisees always; co-workers now or in 24 months, even without working together; co-authors in 24 months, arXiv included; collaborators without a paper in 24 months; friends and relatives. Short internships do not conflict you with the whole institution, but with the mentor and collaborators. Very large community papers do not count by themselves. Unsure: mark and explain.

EasyChair cannot record "no conflicts". If there are none, the form is not needed.

## Time

Pacific Time. Upload the day before.

## Output

```text
[SIGSPATIAL submission] ready / blocked · track <x>, suffix <ok>
[Names] on page 1 · order final, agreed
[Body] <n> of 10 · appendix <n> of 2, after references
[Template] two columns, unaltered
[AI statement] present / not needed
[Conflicts] <n authors done>, unsure explained
[Maps] licence, scale, privacy: ok
[Deadline] <local time of 11:59 PM Pacific>
```

## Reverify each cycle

- Single-blind status, suffixes, limits, and the AI sentence.
