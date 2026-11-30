---
name: issta-submission
description: Use when auditing an ISSTA PDF and HotCRP form: 18 pages, acmsmall, Data Availability before references, title marks, frozen metadata, double-anonymous, policy boxes, 7 per author. Does not edit.
---

# ISSTA submission

Use this on Saturday, as the deadline is Monday 11 January 2027.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers · Site: https://issta2027.hotcrp.com/

## Sweep

```bash
F=paper.pdf; TYPE=research      # research | experience | replicability
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $TYPE in research) M="";; experience) M="(Experience Paper)";; replicability) M="(Replicability Study)";; *) echo "STOP: unknown type $TYPE"; exit 1;; esac
[ -n "$M" ] && { pdftotext -l 1 "$F" - | tr '\n' ' ' | grep -qiF "$M" || echo "TITLE MARK MISSING: $M"; }
[ -z "$M" ] && pdftotext -l 1 "$F" - | grep -qiE '\((Experience Paper|Replicability Study)\)' && echo "LOOK: title mark but TYPE=research"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
pdfinfo "$F" | grep -E '^Page size' | grep -qE '486 x 720' || echo "LOOK: page size is not that of acmsmall (486 x 720)"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""; d=""
for p in $(seq 1 "$n"); do x=$(pdftotext -f $p -l $p "$F" -)
  [ -z "$d" ] && echo "$x" | grep -qiE '^([0-9]+ +)?data[ -]availability( statement)?$' && d=$p
  [ -z "$r" ] && echo "$x" | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && r=$p; done
echo "Data Availability on ${d:-NOT FOUND}, references start on ${r:-NOT FOUND}, pages $n"
[ -z "$d" ] && echo "DATA AVAILABILITY SECTION MISSING"
[ -n "$d" ] && [ -n "$r" ] && [ "$d" -gt "$r" ] && echo "MOVE: Data Availability goes before the references"
e=${d:-$r}; [ -n "$e" ] && [ "$e" -gt 19 ] && echo "OVER 18 PAGES"
[ "$e" = 19 ] && echo "LOOK: page 19 may hold only Data Availability and references"
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp
[ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^(APPENDIX|Appendix)|^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: an appendix after the references counts toward 18"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|tool|study)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|CVE-20[0-9]{2}-[0-9]{3,}|issues/[0-9]+' && echo "LOOK: links and ids can lead to you"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

## Bugs reveal authors

A table of confirmed bugs with ids lets a reviewer find the reporter in a minute. Use your own ids (B1 to B47), project names without links, states. Keep the mapping for later. CVE numbers are blinded too. The call forbids revealing identity in any way.

## Hidden text

Prohibited: prompt injection or hidden instructions. Make sure that nothing invisible is in the file, for example white text left from a template or adversarial inputs quoted in a listing. If your paper is *about* prompt injection, quote inside a figure and say so in the form.

## Form

- Abstract by 8 January. Title and authors are final.
- Type, primary and secondary area.
- Conflicts. TPMS profile if asked, as matching uses it.
- At most 7 per author.
- Artifact: link or reason.
- Compliance: double-anonymous, open science, plagiarism, human studies.
- Not under review elsewhere until the final decision.
- References verified by a person.
- AI use in research described in methods.

## Output

```text
[ISSTA submission] ready / blocked by <items> · type <x>, area <x>
[Pages] <n>/18, Data Availability p<n>, references p<n>
[Title] mark <x>, final, equals form · [Authors] final
[Identity] text, links, bug ids, CVEs, metadata: clean
[Hidden text] none
[Compliance] boxes <n of n> · [Per author] <n>/7
[Stored file] opened
```

## Reverify each cycle

- Page rule, marks, cap, boxes.
