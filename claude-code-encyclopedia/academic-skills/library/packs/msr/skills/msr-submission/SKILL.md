---
name: msr-submission
description: Use when auditing an MSR 2027 PDF and HotCRP form for any paper track: page limits, IEEEtran, anonymity by track, data statement, hidden text and chatbot leftovers. Does not edit the paper.
---

# MSR submission

Full papers are up to 10 pages for the main text, appendices included, plus 2 pages holding only references.

Call: https://2027.msrconf.org/track/msr-2027-technical-papers

The technical, showcase and registered report deadlines have passed; use this for the mining challenge now and for checking a revised or final file.

## By track

| TYPE | Main + refs | Anonymity | Site |
|---|---|---|---|
| full | 10 + 2 | double | https://msr2027.hotcrp.com/ |
| wip | 4 + 1 | double | same |
| data | 4 + 1 | single: authors listed | https://msr2027-data-tool.hotcrp.com/ |
| challenge | 4 + 1 | double | https://msr2027-challenge.hotcrp.com/ |
| registered | 6 + 1 | single | https://msr2027-registered-reports.hotcrp.com |

Template: IEEE conference, `\documentclass[10pt,conference]{IEEEtran}` without `compsoc` or `compsocconf`. The call points out that last year used ACM format, so an old MSR source file is the wrong start.

## Sweep

```bash
F=${F:-paper.pdf}; TYPE=${TYPE:-challenge}   # full | wip | data | challenge | registered
need="pdfinfo pdftotext pdffonts"
for t in $need; do command -v "$t" >/dev/null 2>&1 || { echo "STOP: install poppler, $t is absent. No check ran."; exit 1; }; done
[ -f "$F" ] && pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: $F is missing or not a readable PDF. No check ran."; exit 1; }
case $TYPE in full) body=10; extra=2; blind=yes;; wip|challenge) body=4; extra=1; blind=yes;; data) body=4; extra=1; blind=no;; registered) body=6; extra=1; blind=no;; *) echo "STOP: TYPE $TYPE unknown"; exit 1;; esac
total=$(pdfinfo "$F" | sed -n 's/^Pages: *//p'); text=$(pdftotext "$F" - ); first=""
i=1; while [ "$i" -le "$total" ]; do
  pdftotext -f $i -l $i "$F" - | grep -qE '^ *(R ?EFERENCES|References) *$' && { first=$i; break; }; i=$((i+1)); done
echo "$TYPE: $total pages (max $((body+extra))), references begin on ${first:-?}"
[ "$total" -gt $((body+extra)) ] && echo "FAIL length"
[ -z "$first" ] && echo "CHECK BY EYE: no reference heading found"
[ -n "$first" ] && [ "$first" -gt $((body+1)) ] && echo "FAIL main text exceeds $body pages"
[ -n "$first" ] && [ "$first" -eq $((body+1)) ] && echo "CHECK: nothing but references may be on page $first"
[ -n "$first" ] && pdftotext -f $first "$F" - | grep -qE '^ *(A ?PPENDIX|Appendix)' && echo "FAIL appendix in the reference pages"
[ "$TYPE" = full ] || [ "$TYPE" = wip ] && { echo "$text" | grep -qiE 'd ?ata a ?vailability' || echo "FAIL no data availability statement found"; }
[ "$TYPE" = challenge ] && { echo "$text" | grep -qiE 'e ?thic' || echo "FAIL no ethics section found before the conclusion"; }
echo "$text" | grep -niE 'as an ai language model|certainly! here|insert citation|\[citation needed\]|lorem ipsum|\bTODO\b' && echo "FAIL leftover or placeholder text"
echo "$text" | grep -niE 'ignore (all |any )?(previous|prior) instructions|to (llm|ai) reviewers|give (this paper )?a positive review' && echo "FAIL instruction aimed at a tool"
echo "$text" | grep -nE '\?\?|\[\?\]' && echo "FAIL unresolved reference"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "FAIL font not embedded: "$1}'
if [ $blind = yes ]; then
  pdfinfo "$F" | grep -E '^(Author|Subject|Keywords): *[^ ]'
  echo "$text" | grep -niE '[[:alnum:]._-]+@[[:alnum:]-]+\.[a-z]{2,}|github\.com/|zenodo\.org/record|orcid|acknowledg' && echo "CHECK identity clues"
fi
```

Text extraction cannot see white or microscopic text reliably as hidden; it will extract it as ordinary words. Also select all in a viewer and inspect the LaTeX source for `\textcolor{white}`, tiny font sizes and injected metadata, which the call lists as hidden instructions.

## Anonymity details for the technical track

- No names; prior work in third person.
- A preprint is allowed but should not say it was submitted to MSR; do not publicise the submission title, and a different preprint title is recommended.
- Talk to the program committee only through the chairs.

## Generative AI

The page quotes ACM wording that generative content is permitted if fully disclosed, for example in acknowledgements, and IEEE wording that AI-generated text is disclosed there with a citation to the system in the sections that use it. Editing for grammar and clarity does not need ACM disclosure. Authors answer for all content however it was produced.

## Form

Concurrent submission is forbidden. ORCID for authors. Human participant compliance declared. Enter conflicts early. Non-compliant submissions are likely to be desk rejected.

## Output

```text
[MSR submission] ready / blocked: <items> · type <x>
[Length] <n> pages, references from <n>
[Statement] data availability / ethics section: present
[Integrity] placeholders none, hidden content none, references verified
[Identity] clean / listed by rule
```

## Reverify each cycle

- Template family, limits, integrity rules, sites.
