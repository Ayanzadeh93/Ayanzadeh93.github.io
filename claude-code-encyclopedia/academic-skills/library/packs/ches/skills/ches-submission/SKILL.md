---
name: ches-submission
description: Use when auditing a TCHES submission: class for the issue, 20 pages with appendices before the bibliography, anonymity in files and traces, title marks, approvals, conflicts, presence. Does not edit.
---

# CHES submission

Use this three days before 15 January or 15 April 2027.

Submission page: https://ches.iacr.org/2027/papersubmission.php

Limits: 20 pages including figures, tables, and appendices, without the bibliography. Long Papers have up to 40 pages with approval.

## Sweep

```bash
F=paper.pdf; T=paper.tex; KIND=regular; ISSUE=3      # regular | long | sok ; issue 1..4 of 2027
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
case $KIND in regular|sok) L=20;; long) L=40;; *) echo "STOP: unknown kind $KIND"; exit 1;; esac
P1=$(pdftotext -l 1 "$F" - | tr '\n' ' ')
[ $KIND = long ] && { echo "$P1" | grep -qF 'Long Paper:' || echo "TITLE MUST START WITH Long Paper:"; }
[ $KIND = sok ] && { echo "$P1" | grep -qF 'SoK:' || echo "TITLE MUST START WITH SoK:"; }
echo "$P1" | grep -qi 'keywords' || echo "MISSING keywords"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""; a=""
for p in $(seq 1 "$n"); do x=$(pdftotext -f $p -l $p "$F" -)
  [ -z "$r" ] && echo "$x" | grep -qE '^([0-9]+ +)?(REFERENCES|References|Bibliography)$' && r=$p
  echo "$x" | grep -qE '^(Appendix|APPENDIX|Appendices)\b|^[A-F] +[A-Z][a-z]+( [A-Za-z-]+){0,5}$' && a=$p; done
echo "bibliography starts on ${r:-NOT FOUND}, last appendix-like heading on ${a:-none}, pages $n, limit $L"
[ -n "$r" ] && [ "$r" -gt $((L+1)) ] && echo "OVER THE LIMIT"
[ "$r" = $((L+1)) ] && echo "LOOK: page $r may hold only the bibliography"
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp   # running heads, not headings
[ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | sed -nE '/^([0-9]+ +)?(REFERENCES|References|Bibliography)$/,$p' | grep -vxFf heads.tmp | grep -nE '^(Appendix|APPENDIX|Appendices)|^[A-F]$|^[A-F] +[A-Z][a-z]+( [A-Za-z-]+){0,5}$' && echo "LOOK: appendices go BEFORE the bibliography and count"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|acknowledge?ments?$|our (previous|prior|earlier) (work|paper|attack|implementation)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|eprint\.iacr\.org' && echo "LOOK: links, ePrint of this paper?"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
if test -s "$T"; then C=iacrj; [ "$ISSUE" -le 2 ] && C=iacrtrans; grep -qE "documentclass\[[^]]*submission[^]]*\]\{$C\}" "$T" || echo "CLASS: issue $ISSUE needs \\documentclass[submission]{$C}"
grep -nE '\\(tiny|scriptsize)|\\vspace\{-|\\resizebox|\\scalebox' "$T" | head -5 && echo "LOOK: readable at normal size?"; else echo "LOOK: $T not found, class not checked"; fi
test -d supplement && { grep -RInEi 'author|copyright|@[a-z0-9.-]+\.[a-z]{2,}|/home/[a-z]|/Users/' supplement | head -5; find supplement -name .git -o -name '.DS_Store' | head -2; } && echo "LOOK: supplement"
```

## Anonymity in this field

Deanonymizing supplement (file names, comments) is named as a reason for rejection without review. Also: board photographs with inventory labels, oscilloscope screenshots with a user name or date, paths in synthesis reports, header comments of VHDL templates, names of chips that only one group has, trace files with operator metadata.

## Form

- Issue's server. Author list final: no changes in principle, not even with a major revision.
- Conflicts: advisor or advisee at any time, same institution in 2 years, two or more joint papers in 3 years, immediate family, and others disclosed with reasons.
- Guarantee that an author will be physically present.
- Not elsewhere in parallel (irregular submission, instantly rejected). ePrint is fine.
- Long Paper: approval, box, title, justification file.
- Resubmission: approval id in the comments to the editors, document on differences.
- Major revision: bundle and original id.
- AI disclosure as the policy needs.
- Withdrawal later only in exceptional cases.

## Output

```text
[CHES submission] ready / blocked by <items> · issue 2027/<n>, <kind>
[Class] <x> · [Pages] <n>/<L>, appendices before bibliography
[Anonymity] PDF, photographs, screenshots, reports, traces, supplement
[Approvals] <none / id> · [Conflicts] declared · [Presence] guaranteed by <who>
[AI] disclosed <where> / not needed
[Stored files] downloaded and opened
```

## Reverify each cycle

- Class per issue, limits, conflict definition.
