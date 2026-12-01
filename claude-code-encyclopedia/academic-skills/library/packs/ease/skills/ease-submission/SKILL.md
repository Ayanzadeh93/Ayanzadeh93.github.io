---
name: ease-submission
description: Use when auditing an EASE paper for EasyChair: track, page counts, acmConference line, anonymity, open science, standards checklist, human participants. Does not edit.
---

# EASE submission

Use this on 20 January 2027 for the research track.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers · Site: https://easychair.org/conferences/?conf=ease2027

Limits: research papers have at most 10 pages of main text with appendices and 2 pages with references only. Short papers have 6 pages with everything.

## Head of the file

```latex
\documentclass[sigconf,review,anonymous]{acmart}
\acmConference[EASE 2027]{The 31st International Conference on Evaluation and Assessment in
  Software Engineering}{15--18 June, 2027}{Hanoi, Vietnam}
```

## Sweep

```bash
F=paper.pdf; TRACK=research      # research | short | vision | poster
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
case $TRACK in research) M=10; X=12;; short|vision) M=6; X=6;; poster) M=2; X=2;; *) echo "STOP: unknown track $TRACK"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
echo "pages $n of at most $X, references start on ${r:-NOT FOUND}"
[ "$n" -gt "$X" ] && echo "OVER THE LIMIT"
[ $TRACK = research ] && [ -n "$r" ] && [ "$r" -gt 11 ] && echo "OVER 10 PAGES OF MAIN TEXT"
[ $TRACK = research ] && [ "$r" = 11 ] && echo "LOOK: page 11 may hold only references"
[ $TRACK = research ] && [ "$n" -gt 10 ] && [ -n "$r" ] && [ "$r" -le 10 ] && echo "LOOK: pages 11 and 12 may hold only references"
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp
[ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^(APPENDIX|Appendix)|^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: an appendix counts in the main text"
pdftotext -l 1 "$F" - | tr '\n' ' ' | grep -qE 'EASE 2027' || echo "LOOK: the acmConference line for EASE 2027 is missing on page 1"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|study|survey)|(irb|ethics).{0,30}(no\.|number|#) ?[A-Z0-9-]+' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|zenodo\.org|osf\.io|figshare|drive\.google|dropbox' && echo "LOOK: is the package anonymous when opened logged out?"
for k in 'threats|limitations|trustworthiness' 'sampl' 'data availab|replication package|open science' 'consent|ethic|participants'; do pdftotext "$F" - | grep -qiE "$k" && echo "found: $k" || echo "LOOK: nothing about: $k"; done
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

## Standards checklist

Run the tool as a reviewer would, and print it. Each essential attribute: page or reason. If two methods are used, both standards.

## Anonymity

Third person. Company names and countries of participants if they point to you. Course numbers. Board approval numbers. Supplements anonymous. Titles of theses in the references.

## Form

- Abstract by 15 January. Track chosen.
- Not published, not under review elsewhere.
- Open science: link or reason.
- Human participants: ACM policy followed.
- AI: ACM policy. Uses in method described.
- Plagiarism policy accepted.
- One author registers and presents.
- APC understood.

## Output

```text
[EASE submission] ready / blocked by <items> · track <x>
[Pages] <n>/<M>, references <n>, appendix inside
[Standard] <x>: essential <n of n> located
[Package] anonymous, opened logged out by <who>
[Identity] text, participants' places, board numbers: clean
[Policies] open science, participants, AI
[Stored file] opened
```

## Reverify each cycle

- Conference line, pages, tracks.
