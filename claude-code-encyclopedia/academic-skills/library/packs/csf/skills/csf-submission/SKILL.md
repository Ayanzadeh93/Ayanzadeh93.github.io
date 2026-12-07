---
name: csf-submission
description: Use when auditing a CSF 2027 PDF before upload: 12 pages or a 16 page revision, IEEEtran with line numbers, anonymity, ethics, AI acknowledgment, reserve reviewer and resubmission papers. Does not edit.
---

# CSF submission

Regular submissions are up to 12 pages, not counting an AI-use acknowledgment, the bibliography and well-marked appendices. Major revisions are up to 16 pages with everything inside.

Call: https://csf2027.ieee-security.org/cfp.html · Server: https://hotcrp.csf2027.ieee-security.org/

## Required preamble

```latex
\documentclass[conference]{IEEEtran}
\usepackage[switch,mathlines]{lineno}  % review line numbers
\linenumbers
```

The call says papers failing any submission instruction are rejected without consideration of merit.

## Sweep

```bash
F=${F:-paper.pdf}; KIND=${KIND:-regular}   # regular | revision
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null 2>&1 || { echo "STOP: $t unavailable; poppler is needed. Nothing verified."; exit 2; }; done
{ [ -r "$F" ] && pdfinfo "$F" >/dev/null 2>&1; } || { echo "STOP: $F cannot be opened as a PDF. Nothing verified."; exit 2; }
pages=$(pdfinfo "$F" | awk '$1=="Pages:"{print $2}')
if [ "$KIND" = revision ]; then
  [ "$pages" -le 16 ] && echo "length ok: $pages/16 in total" || echo "OVER: revision has $pages pages, limit 16 with everything"
else
  stop=""
  for p in $(seq 1 "$pages"); do
    pdftotext -f $p -l $p "$F" - | grep -qE '^([IVX]+\. )? *(R ?EFERENCES|References|A ?PPENDI(X|CES)|Appendix|A ?CKNOWLEDG)' && { stop=$p; break; }
  done
  if [ -z "$stop" ]; then echo "UNKNOWN: no references, appendix or acknowledgment heading found; count by eye"
  elif [ "$stop" -le 12 ]; then echo "length ok: uncounted matter starts on page $stop"
  elif [ "$stop" -eq 13 ]; then echo "LOOK: page 13 must open with uncounted matter, no body text above it"
  else echo "OVER: body reaches page $((stop-1)) or later, limit 12"; fi
fi
layout=$(pdftotext -layout -f 1 -l 1 "$F" -)
nums=$(printf '%s\n' "$layout" | grep -cE '(^ *[0-9]{1,3} {2,}|[ ]{2,}[0-9]{1,3} *$)')
[ "$nums" -ge 20 ] && echo "line numbers: present" || echo "LOOK: line numbers seem absent ($nums numbered rows on page 1)"
pdfinfo "$F" | grep -E '^Author: *[^ ]' && echo "LOOK: author field set in PDF metadata"
body=$(pdftotext "$F" -)
printf '%s' "$body" | grep -niE 'our (earlier|previous|prior) (work|paper|tool)|we (previously|earlier) (showed|proposed|presented)' && echo "LOOK: first-person self-citation"
printf '%s' "$body" | grep -niE '[a-z0-9._%-]+@[a-z0-9.-]+\.[a-z]{2,}|supported by|grant agreement|github\.com' && echo "LOOK: identity clue"
printf '%s' "$body" | grep -qiE 'e ?thic|responsible disclosure|disclosed to' || echo "LOOK: no ethics wording; needed if any harm is possible"
printf '%s' "$body" | grep -nE '\?\?|\[\?\]' && echo "unresolved reference"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "unembedded font: "$1}'
```

The line number test is a heuristic on page 1; look at the page too.

## Things the script cannot judge

- Foundational content, which the call makes a desk rejection matter.
- Whether the ethics discussion is adequate.
- Whether references and results are genuine.

## Form checklist

- No names or institutions; own work in third person.
- SoK: "SoK:" title prefix and checkbox.
- Reserve reviewer named, TPMS profile current, DBLP and Scholar links, or exemption.
- Conflicts: co-authors and collaborators of the last 2 years, advisors, advisees, family, financial stakes, your institutions.
- Major revision: submit as a new paper, mark it, give the previous cycle and number, attach the writeup.
- Rejected within 11 months: attach reviews and the explanation, or it is desk rejected.
- AI-generated content disclosed in acknowledgments with system, sections and level of use; language editing need not be disclosed though it is recommended.
- No substantial overlap with published or concurrently submitted work.

## Output

```text
[CSF submission] ready / blocked by <items> · <regular|revision|resubmission>
[Length] counted <n>/12 or total <n>/16
[Line numbers] on · [Anonymity] clean
[Ethics] section <x> · [AI acknowledgment] <x>
[Reserve reviewer] <name / exempt>
```

## Reverify each cycle

- Page rule, preamble, form fields, cycle number.
